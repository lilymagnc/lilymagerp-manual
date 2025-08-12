# 🌸 Lilymag ERP 사용자 매뉴얼

아름답고 현대적인 Lilymag ERP 사용자 매뉴얼 웹사이트입니다.

## ✨ 주요 기능

- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화
- 🌙 **다크모드 지원**: 사용자 선호도에 따른 테마 전환
- 🔍 **실시간 검색**: 매뉴얼 내용 검색 기능
- 📖 **마크다운 렌더링**: 아름다운 코드 하이라이팅과 스타일링
- 🎨 **현대적 UI**: Framer Motion 애니메이션과 세련된 디자인
- 📋 **사이드바 네비게이션**: 빠른 목차 이동
- 📸 **이미지 지원**: Firebase Storage 및 로컬 이미지 지원

## 🚀 시작하기

### 필수 요구사항

- Node.js 18.0.0 이상
- npm 또는 yarn

### 설치 및 실행

1. **의존성 설치**
   ```bash
   npm install
   # 또는
   yarn install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   # 또는
   yarn dev
   ```

3. **브라우저에서 확인**
   ```
   http://localhost:3000
   ```

### 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 📁 프로젝트 구조

```
lilymagerp-manual/
├── public/
│   ├── images/
│   │   └── manual/          # 스크린샷 이미지들
│   └── user-manual.md       # 매뉴얼 내용
├── src/
│   ├── components/          # React 컴포넌트들
│   │   ├── Layout.tsx       # 메인 레이아웃
│   │   ├── Header.tsx       # 헤더 컴포넌트
│   │   ├── Sidebar.tsx      # 사이드바 네비게이션
│   │   └── MarkdownRenderer.tsx # 마크다운 렌더러
│   ├── pages/               # Next.js 페이지들
│   │   ├── _app.tsx         # 앱 설정
│   │   └── index.tsx        # 메인 페이지
│   └── styles/
│       └── globals.css      # 전역 스타일
├── package.json
├── tailwind.config.js       # Tailwind CSS 설정
├── next.config.js           # Next.js 설정
└── tsconfig.json           # TypeScript 설정
```

## 🎨 기술 스택

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Markdown**: React Markdown
- **Code Highlighting**: React Syntax Highlighter

## 📸 이미지 관리

### Firebase Storage 사용 (권장)

1. Firebase Storage에 이미지 업로드
2. 공개 URL을 매뉴얼에 삽입:
   ```markdown
   ![설명](https://firebasestorage.googleapis.com/...)
   ```

### 로컬 이미지 사용

1. `public/images/manual/` 폴더에 이미지 저장
2. 매뉴얼에 삽입:
   ```markdown
   ![설명](images/manual/파일명.png)
   ```

## 🔧 커스터마이징

### 색상 테마 변경

`tailwind.config.js`에서 브랜드 컬러를 수정할 수 있습니다:

```javascript
colors: {
  primary: {
    500: '#your-brand-color',
    // ...
  }
}
```

### 폰트 변경

`src/styles/globals.css`에서 Google Fonts를 추가하거나 변경할 수 있습니다.

## 📝 매뉴얼 작성 가이드

### 마크다운 문법

- **제목**: `#`, `##`, `###` 사용
- **강조**: `**굵게**`, `*기울임*`
- **코드**: `` `코드` `` 또는 ``` ``` ```
- **링크**: `[텍스트](URL)`
- **이미지**: `![설명](이미지URL)`

### 스크린샷 가이드

1. **파일명 규칙**: `기능명-설명.png`
2. **권장 해상도**: 1920x1080 또는 1440x900
3. **포맷**: PNG 또는 WebP
4. **압축**: 파일 크기 최적화

## 🤝 기여하기

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 📞 지원

문제가 있거나 질문이 있으시면 이슈를 생성해주세요.

---

**Lilymag ERP** - 플라워샵 주문관리 및 가맹점 관리의 새로운 기준 🌸
