#!/usr/bin/env python3
"""ChatGPT / Gemini에 질문을 보내고 답을 받아오는 도구.
사용법: python3 ask.py gpt|gemini [--skill web-designer] "질문"  (또는 질문을 표준입력으로)
API 키는 클라우드 프록시가 자동으로 넣어줍니다."""
import sys, json, urllib.request

ENDPOINTS = {
    "gpt": ("https://api.openai.com/v1/chat/completions", "gpt-5.5"),
    "gemini": ("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", "gemini-3.5-flash"),
}

import os
SKILL_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "skills")

def ask(target, prompt, model=None, skill=None):
    url, default_model = ENDPOINTS[target]
    messages = []
    if skill:
        messages.append({"role": "system", "content": open(os.path.join(SKILL_DIR, skill + ".md"), encoding="utf-8").read()})
    messages.append({"role": "user", "content": prompt})
    body = json.dumps({"model": model or default_model, "messages": messages}).encode()
    req = urllib.request.Request(url, data=body, headers={
        "Content-Type": "application/json", "Authorization": "Bearer proxy-injected"})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            return json.load(r)["choices"][0]["message"]["content"]
    except urllib.error.HTTPError as e:
        return f"[오류 {e.code}] {e.read().decode()[:500]}"

if __name__ == "__main__":
    args = sys.argv[1:]
    skill = None
    if "--skill" in args:
        i = args.index("--skill"); skill = args[i+1]; del args[i:i+2]
    sys.argv = [sys.argv[0]] + args
    target = sys.argv[1]
    prompt = sys.argv[2] if len(sys.argv) > 2 else sys.stdin.read()
    model = sys.argv[3] if len(sys.argv) > 3 else None
    print(ask(target, prompt, model, skill))
