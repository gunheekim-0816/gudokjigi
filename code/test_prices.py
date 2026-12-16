import unittest
from datetime import date
from unittest.mock import patch

import fetch as disney
import spotify


LINK = '<a data-title="디즈니+ 신규 구독료 안내" href="/notice/test-update"></a>'
SOURCE = disney.ORIGIN + "/notice/test-update"
NOTICE = """
<p>2099년 1월 1일부터 적용</p>
<table><tr><td>디즈니+ 멤버십 유형</td><td>신규 구독료</td></tr>
<tr><td>디즈니+ 프리미엄 (연간)</td><td>165,000 원</td></tr>
<tr><td>디즈니+ 광고형 스탠다드 (월간)</td><td>7,000 원</td></tr>
<tr><td>디즈니+ 스탠다드 (연간)</td><td>115,000 원</td></tr>
<tr><td>디즈니+ 스탠다드 (월간)</td><td><span>11,500</span><span>원</span></td></tr>
<tr><td>디즈니+ 프리미엄 (월간)</td><td>16,500 원</td></tr>
<tr><td>디즈니+ 추가회원 (월간)</td><td>5,000 원</td></tr></table>
<p>기존 구독자 9,900원, 번들 월 18,000원</p>
"""
SEED = [{"id": "disney", "plans": [
    {"name": "스탠다드", "period": "month", "channel": "all", "price": 11500},
    {"name": "스탠다드 연간", "period": "year", "channel": "all", "price": 115000},
    {"name": "프리미엄", "period": "month", "channel": "all", "price": 16500},
    {"name": "프리미엄 연간", "period": "year", "channel": "all", "price": 165000},
]}]


class NoticeChecks(unittest.TestCase):
    def test_four_new_direct_prices_in_seed_order(self):
        amounts, effective = disney.read_notice(NOTICE)
        result = disney.compare(SEED, amounts, SOURCE, effective, date(2026, 12, 5))
        self.assertEqual(result["effective_on"], "2099-01-01")
        self.assertEqual(result["checked_on_kst"], "2026-12-05")
        self.assertTrue(result["scheduled"])
        self.assertEqual(result["source"], SOURCE)
        self.assertEqual([row["announced_krw"] for row in result["plans"]],
                         [11500, 115000, 16500, 165000])
        self.assertFalse(any(row["changed"] for row in result["plans"]))

    def test_expired_effective_date_is_not_scheduled(self):
        amounts, effective = disney.read_notice(NOTICE)
        self.assertFalse(disney.compare(SEED, amounts, SOURCE, effective, effective)["scheduled"])

    def test_incomplete_or_ambiguous_notice(self):
        for html in (NOTICE.replace("프리미엄 (연간)", "프리미엄 (추가회원)"),
                     NOTICE.replace("11,500", "11,50"),
                     NOTICE.replace("11,500", "11,500 또는 12,500"),
                     NOTICE.replace("</table>", "<tr><td>디즈니+ 스탠다드 (월간)</td><td>8원</td></tr></table>"),
                     NOTICE.replace("신규 구독료", "기존 구독료"), NOTICE + NOTICE,
                     NOTICE.replace("2099년", "내년"), NOTICE + "<p>2100년 2월 1일부터 적용</p>"):
            with self.subTest(html=html), self.assertRaises(ValueError):
                disney.read_notice(html)

    def test_no_fallback_for_newest_unreadable_or_foreign_link(self):
        older = '<a data-title="멤버십 정책 변경" href="/notice/older"></a>'
        self.assertEqual(disney.newest_notice(LINK + older), SOURCE)
        for url in ("https://example.com/notice/new", "/notice/../other", "/account"):
            with self.subTest(url=url), self.assertRaises(ValueError):
                disney.newest_notice(LINK.replace("/notice/test-update", url) + older)
        with self.assertRaises(ValueError):
            disney.newest_notice("<html>목록 없음</html>")

    def test_new_notice_with_visible_title_precedes_older_metadata(self):
        latest = '<a href="/notice/new-rates"><span>디즈니+ 이용료</span> 인상 안내</a>'
        self.assertEqual(disney.newest_notice(latest + LINK), disney.ORIGIN + "/notice/new-rates")

    def test_invalid_seed_prices(self):
        amounts, effective = disney.read_notice(NOTICE)
        for plans in (SEED[0]["plans"][:2], SEED[0]["plans"] * 2,
                      [dict(p, price=0) for p in SEED[0]["plans"]]):
            with self.subTest(plans=plans), self.assertRaises(ValueError):
                disney.compare([{"id": "disney", "plans": plans}], amounts, SOURCE, effective, effective)

    def test_robot_denial_stops_before_request_to_notice(self):
        with patch.object(disney, "download", return_value="User-agent: *\nDisallow: /") as download:
            with self.assertRaisesRegex(ValueError, "robots"):
                disney.collect(SEED, date.today())
            self.assertEqual(download.call_count, 1)


class SpotifyChecks(unittest.TestCase):
    def setUp(self):
        self.page = " ".join(["Premium 개인 3개월 이용 시 ₩0 체험 기간 종료 후 매월 ₩11,990(부가세 포함)",
                              "Premium 베이직 매월 ₩8,690(부가세 포함)",
                              "Premium 학생 매월 ₩6,600(부가세 포함)",
                              "Premium 듀오 매월 ₩17,985(부가세 포함)"])

    def test_regular_prices(self):
        self.assertEqual([p["announced_krw"] for p in spotify.parse(self.page)], [11990,17985,6600,8690])

    def test_rejects_duplicates(self):
        with self.assertRaises(ValueError):
            spotify.parse(self.page+" "+self.page)

    def test_rejects_missing(self):
        with self.assertRaises(ValueError):
            spotify.parse(self.page.replace("매월 ₩6,600","무료"))
