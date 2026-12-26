# ai-bridge

ChatGPT와 Gemini에 질문을 보내고 답을 받아오는 작은 도구입니다. Python 3만 있으면 되고 따로 설치할 것은 없습니다.

## 사용법

```bash
python3 ask.py gemini "질문"
python3 ask.py gpt "질문"

# 웹디자이너 지침서를 함께 보내기
python3 ask.py gemini --skill web-designer "교회 홈페이지 첫 화면을 진단해줘"

# 모델 직접 고르기 (질문 뒤에 모델 이름)
python3 ask.py gemini "질문" gemini-flash-latest

# 긴 질문은 파일로
python3 ask.py gemini < question.txt
```

- 기본 모델: ChatGPT는 `gpt-5.5`, Gemini는 `gemini-3.5-flash`
- 지침서는 `skills/이름.md`로 추가하고 `--skill 이름`으로 씁니다.

## API 키

이 폴더에는 API 키가 없습니다. Claude 클라우드 환경의 프록시가 요청에 키를 자동으로 넣어 주므로, 그 환경 밖(내 컴퓨터 등)에서는 그대로 동작하지 않습니다. 키를 코드에 적거나 커밋하지 마세요.

## 오류가 날 때

- `429` + `credit_balance_exhausted` (ChatGPT): 크레딧이 없습니다. https://platform.openai.com/settings/organization/billing/ 에서 충전합니다.
- `429` + `free_tier` (Gemini): 무료 등급 한도입니다. https://aistudio.google.com 의 API keys에서 결제를 설정하면 풀립니다.
- `503` (Gemini): 일시적으로 붐비는 상태입니다. 잠시 뒤 다시 시도합니다.
