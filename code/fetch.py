"""한국 디즈니 공식 신규 구독료 공지와 구독지기 시드를 대조해요."""

import json
import re
import sys
import time
from datetime import date, datetime, timedelta, timezone
from html.parser import HTMLParser
from http.client import HTTPException
from pathlib import Path
from urllib import parse, request, robotparser


ORIGIN = "https://www.disney.co.kr"
INDEX = ORIGIN + "/notice"
AGENT = "GudokjigiCatalog"
SEED = Path(__file__).with_name("scope.json")
KST = timezone(timedelta(hours=9))
PLANS = {
    ("스탠다드", "month"): "디즈니+스탠다드(월간)",
    ("스탠다드 연간", "year"): "디즈니+스탠다드(연간)",
    ("프리미엄", "month"): "디즈니+프리미엄(월간)",
    ("프리미엄 연간", "year"): "디즈니+프리미엄(연간)",
}


class NoticeIndex(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.href = None
        self.title_parts = []

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            attrs = dict(attrs)
            self.href = attrs.get("href") or ""
            self.title_parts = [attrs.get("data-title") or ""]

    def handle_data(self, data):
        if self.href is not None:
            self.title_parts.append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self.href is not None:
            if re.search("구독료|이용료|요금|가격|멤버십|금액|인상|인하", "".join(self.title_parts)):
                self.links.append(self.href)
            self.href = None


def newest_notice(html):
    index = NoticeIndex()
    index.feed(html)
    index.close()
    if not index.links:
        raise ValueError("공식 목록에서 구독료 또는 멤버십 공지를 찾을 수 없어요.")
    url = parse.urljoin(INDEX, index.links[0])
    if not re.fullmatch(re.escape(ORIGIN) + r"/notice/[A-Za-z0-9_-]+/?", url):
        raise ValueError("최근 공지의 주소가 디즈니 코리아의 공지 경로와 달라요.")
    return url


class NoticeTables(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tables = []
        self.table = self.row = self.cell = None
        self.prose = []
        self.ignored = False

    def handle_starttag(self, tag, attrs):
        if tag in ("style", "script"):
            self.ignored = True
        elif tag == "table":
            if self.table is not None:
                raise ValueError("중첩된 공지 표는 확인이 필요해요.")
            self.table = []
        elif tag == "tr" and self.table is not None:
            self.row = []
        elif tag in ("td", "th") and self.row is not None:
            self.cell = []

    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)
        elif self.table is None and not self.ignored:
            self.prose.append(data)

    def handle_endtag(self, tag):
        if tag in ("style", "script"):
            self.ignored = False
        elif tag in ("td", "th") and self.cell is not None:
            self.row.append(re.sub(r"\s+", "", "".join(self.cell)))
            self.cell = None
        elif tag == "tr" and self.row is not None:
            self.table.append(self.row)
            self.row = None
        elif tag == "table" and self.table is not None:
            self.tables.append(self.table)
            self.table = None


def read_notice(html):
    parser = NoticeTables()
    parser.feed(html)
    parser.close()
    tables = [t for t in parser.tables if t and t[0] == ["디즈니+멤버십유형", "신규구독료"]]
    if len(tables) != 1:
        raise ValueError("신규 구독료 표 하나를 확인할 수 없어요.")

    amounts = {}
    for row in tables[0][1:]:
        if not row or row[0] not in PLANS.values():
            continue
        if len(row) != 2 or not re.fullmatch(r"([1-9][0-9]*|[1-9][0-9]{0,2}(,[0-9]{3})+)원", row[1]):
            raise ValueError("신규 구독료가 하나의 원화 금액인지 확인해 주세요.")
        if row[0] in amounts:
            raise ValueError("공지에 같은 요금제가 두 번 나와요.")
        amounts[row[0]] = int(row[1][:-1].replace(",", ""))
    if len(amounts) != len(PLANS):
        raise ValueError("신규 직접 가입 요금 네 건을 모두 찾을 수 없어요.")

    prose = re.sub(r"\s+", "", "".join(parser.prose))
    dates = set(re.findall(r"([0-9]{4})년([0-9]{1,2})월([0-9]{1,2})일부터적용", prose))
    if len(dates) != 1:
        raise ValueError("신규 요금 공지의 시행일을 한 날짜로 확인할 수 없어요.")
    return amounts, date(*map(int, dates.pop()))


def compare(services, amounts, source, effective, checked):
    disney = [service for service in services if service["id"] == "disney"]
    if len(disney) != 1:
        raise ValueError("시드에서 디즈니+ 서비스를 하나로 확인할 수 없어요.")
    rows = []
    for (name, period), label in PLANS.items():
        prices = [p["price"] for p in disney[0]["plans"]
                  if (p["name"], p["period"], p["channel"]) == (name, period, "all")]
        if len(prices) != 1 or type(prices[0]) is not int or prices[0] <= 0:
            raise ValueError(f"시드에서 {name}의 원화 금액을 하나로 확인할 수 없어요.")
        rows.append({"plan": name, "period": period, "seed_krw": prices[0],
                     "announced_krw": amounts[label], "changed": amounts[label] != prices[0]})
    return {"scope": "한국 신규 직접 가입", "source": source, "checked_on_kst": checked.isoformat(),
            "effective_on": effective.isoformat(), "scheduled": effective > checked, "plans": rows}


class RejectRedirects(request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise ValueError("공식 주소가 이동했어요. 새 주소를 확인해 주세요.")


def download(url, content_type, limit):
    req = request.Request(url, headers={"User-Agent": AGENT, "Accept": content_type})
    with request.build_opener(RejectRedirects()).open(req, timeout=12) as response:
        if response.status != 200 or response.headers.get_content_type() != content_type:
            raise ValueError("공식 페이지 응답을 확인할 수 없어요.")
        body = response.read(limit + 1)
        if len(body) > limit:
            raise ValueError("공식 페이지가 예상 크기를 넘었어요.")
        return body.decode("utf-8-sig")


def collect(services, checked):
    rules = robotparser.RobotFileParser()
    rules.parse(download(ORIGIN + "/robots.txt", "text/plain", 128 * 1024).splitlines())
    delay = max(1, rules.crawl_delay(AGENT) or 0)
    rate = rules.request_rate(AGENT)
    if rate:
        delay = max(delay, rate.seconds / rate.requests)
    if delay > 60:
        raise ValueError("요청 간격이 1분을 넘어서 이번 수집을 중단했어요.")

    def fetch_page(url):
        if not rules.can_fetch(AGENT, url):
            raise ValueError("robots.txt가 이 페이지의 수집을 허용하지 않아요.")
        time.sleep(delay)
        return download(url, "text/html", 2 * 1024 * 1024)

    source = newest_notice(fetch_page(INDEX))
    amounts, effective = read_notice(fetch_page(source))
    return compare(services, amounts, source, effective, checked)


if __name__ == "__main__":
    result = collect(json.loads(SEED.read_text(encoding="utf8")), datetime.now(KST).date())
    print(json.dumps(result, ensure_ascii=False))
