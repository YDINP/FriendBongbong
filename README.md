# 06MergeBigWatermelon

## 안드로이드 빌드 가이드

### 사전 준비

[hi5-cli 문서](https://github.com/TinycellCorp/hi5-cli)를 참고하여 다음을 완료해주세요:
- npm 인증 토큰 설정
- 안드로이드 빌드 환경 구성

### 프로젝트 설정

1. 의존성 설치
```bash
npm install
npx hi5 --version
```

2. 안드로이드 프로젝트 생성
```bash
npx hi5 add android
```

위 명령어를 실행하면 안드로이드 프로젝트 생성 및 설정이 완료됩니다.

### 빌드 및 실행

**디버그 APK 빌드**
```bash
npx hi5 build android
```

**빌드 + 실행**
```bash
npx hi5 run android
```

**배포용 릴리즈 빌드**

Android Studio로 `./hi5-native/android` 프로젝트를 열어서 사이닝 빌드를 진행합니다.
