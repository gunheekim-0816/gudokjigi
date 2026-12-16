import html
import re
import sys
import json
import time
from urllib import request, robotparser
from datetime import datetime, timedelta, timezone

URL = "https://www.spotify.com/kr-ko/premium/"
AGENT = "GudokjigiCatalog"

class NoRedirect(request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise ValueError("redirect")

def download(url, mime):
    req = request.Request(url, headers={"User-Agent": AGENT})
    with request.build_opener(NoRedirect()).open(req, timeout=12) as r:
        body = r.read(2000001)
        if r.status != 200 or r.headers.get_content_type() != mime or len(body)>2000000:
            raise ValueError("response")
        return body.decode("utf-8-sig")

def parse(text):
    text = re.sub(r'<(script|style)\b.*?</\1>', '', text, flags=re.S|re.I)
    text = ' '.join(html.unescape(re.sub('<[^>]+>', ' ', text)).split())
    rows = []
    for name in ['개인', '듀오', '학생', '베이직']:
        matches = re.findall(r'Premium '+name+r' (?:\d+개월 이용 시 ₩0 체험 기간 종료 후 )?매월 ₩([1-9]\d{0,2},\d{3})\(부가세 포함\)',text)
        if len(matches)!=1:
            raise ValueError("regular_price_ambiguous")
        rows.append(dict(plan='Premium '+name if name!='베이직' else name, period='month', announced_krw=int(matches[0].replace(',',''))))
    return rows

if __name__ == '__main__':
    rules = robotparser.RobotFileParser()
    rules.parse(download('https://www.spotify.com/robots.txt','text/plain').splitlines())
    rate = rules.request_rate(AGENT)
    delay = max(2, rules.crawl_delay(AGENT) or 0, rate.seconds/rate.requests if rate else 0)
    if not rules.can_fetch(AGENT,URL) or delay>60:
        raise ValueError("robots")
    time.sleep(delay)
    rows = parse(download(URL,'text/html'))
    print(json.dumps(dict(plans=rows,source=URL,checked_on_kst=datetime.now(timezone(timedelta(hours=9))).date().isoformat())))
