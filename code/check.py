"""발표의 공개 접속 경로만 점검해요. 브라우저 세션과 인증 정보는 사용하지 않아요."""
import argparse
import json
from pathlib import Path
from urllib import request, error

ROOT = "https://start.example.invalid/"
SITE = "https://distribution.example.invalid/"


class NoRedirect(request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def require(condition, message):
    if not condition:
        raise ValueError(message)


def config():
    base = Path(__file__).parent
    rules = json.loads((base / "firebase.json").read_text(encoding="utf8"))["hosting"]
    require(rules["site"] == "presentation-example" and rules["redirects"] == [
        {"source": "/", "destination": SITE, "type": 302}], "발표 주소를 확인해 주세요.")
    cf = json.loads((base / "cloudfront.example.json").read_text(encoding="utf8"))
    behavior = cf["DefaultCacheBehavior"]
    origin, = cf["Origins"]["Items"]
    require(origin["Id"] == behavior["TargetOriginId"] and "VpcOriginConfig" in origin, "원본 연결")
    require(behavior["ViewerProtocolPolicy"] == "redirect-to-https", "HTTPS 전환")
    require(behavior["CachePolicyId"] == "4135ea2d-6df8-44a3-9df3-4b5a84be39ad", "공유 캐시 정책")
    print("configuration OK")


def live():
    client = request.build_opener(NoRedirect())
    try:
        with client.open(ROOT, timeout=15):
            raise ValueError("302 응답이 없어요.")
    except error.HTTPError as response:
        require(response.code == 302 and response.headers.get("Location") == SITE, "예상하지 못한 이동")
    print("redirect 302")
    with client.open(SITE, timeout=15) as response:
        html = response.read(2000000).decode("utf8")
        require(response.status == 200 and "구독지기" in html, "표지 확인 실패")
        print("landing 200")
    with client.open(SITE+"api/health", timeout=15) as response:
        data = json.loads(response.read(8192))
        require(response.status == 200 and data.get("ok") is True and data.get("service") == "gudokjigi",
                "발표 서비스 응답이 달라요.")
        print("health 200 gudokjigi")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", action="store_true")
    config()
    if parser.parse_args().live:
        live()
