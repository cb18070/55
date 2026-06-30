import urllib.request
import urllib.error
import re
from datetime import datetime
import os

DOMAIN = "http://hc114.co.kr"
PAGES_TO_CHECK = [
    "/",
    "/index.html",
    "/gyms.html",
    "/muscle.html",
    "/bulkup.html",
    "/diet.html"
]

EXAMINE_FILE = r"C:\homepage\examine.md"

def check_url(url):
    try:
        req = urllib.request.Request(
            url, 
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Antigravity-Auditor/1.0'}
        )
        with urllib.request.urlopen(req, timeout=10) as resp:
            return resp.status, "OK"
    except urllib.error.HTTPError as e:
        return e.code, f"HTTP Error: {e.reason}"
    except urllib.error.URLError as e:
        return 500, f"URL Error: {e.reason}"
    except Exception as e:
        return 500, str(e)

def run_audit():
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    results = []
    has_errors = False

    print(f"[{now_str}] Starting audit for {DOMAIN}...")

    for page in PAGES_TO_CHECK:
        full_url = DOMAIN.rstrip('/') + page
        status, msg = check_url(full_url)
        is_ok = (status == 200)
        if not is_ok:
            has_errors = True
        results.append({
            'page': page,
            'url': full_url,
            'status': status,
            'msg': msg,
            'is_ok': is_ok
        })
        print(f"  Checked {page}: Status {status} ({msg})")

    # Format result log for examine.md
    log_entry = f"\n\n### 🕒 자동 점검 수행 기록 ({now_str})\n"
    log_entry += f"- **점검 대상**: `{DOMAIN}`\n"
    log_entry += f"- **전반적 상태**: {'🟢 정상 (ALL OK)' if not has_errors else '🔴 오류 발견 (Attention Needed)'}\n\n"
    log_entry += "| 페이지 경로 | 점검 URL | HTTP 상태 코드 | 결과 |\n"
    log_entry += "| :--- | :--- | :---: | :--- |\n"
    for r in results:
        status_badge = "✅ 정상 (200 OK)" if r['is_ok'] else f"❌ 오류 ({r['status']})"
        log_entry += f"| `{r['page']}` | [{r['url']}]({r['url']}) | `{r['status']}` | {status_badge} |\n"

    if os.path.exists(EXAMINE_FILE):
        with open(EXAMINE_FILE, "a", encoding="utf-8") as f:
            f.write(log_entry)
        print(f"Updated {EXAMINE_FILE} successfully.")
    else:
        with open(EXAMINE_FILE, "w", encoding="utf-8") as f:
            f.write("# PULSE FITNESS 웹사이트 자동 점검 기록\n" + log_entry)
        print(f"Created {EXAMINE_FILE} and wrote audit log.")

if __name__ == "__main__":
    run_audit()
