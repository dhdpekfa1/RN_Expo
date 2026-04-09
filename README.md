# rn_expo

Expo SDK 54 기반 React Native 템플릿입니다. [Expo Router](https://docs.expo.dev/router/introduction/)로 화면을 구성합니다.

## 시작 전: 패키지명(번들 ID) 변경

스토어 배포·기기 설치 전에 `app.json`의 iOS·Android 식별자를 **고유한 값**으로 바꿉니다.

- **iOS**: `expo.ios.bundleIdentifier`
- **Android**: `expo.android.package`

현재 예시는 `com.mize.packageName`입니다. 역도메인 형식(예: `com.회사명.앱이름`)으로 변경하세요.

```json
"ios": {
  "bundleIdentifier": "com.example.myapp", // com.mize.어플명
  "supportsTablet": true
},
"android": {
  "package": "com.example.myapp",       // com.mize.어플명
  ...
}
```

두 값은 보통 동일한 네임스페이스를 쓰는 것이 관리하기 좋습니다.

- com.회사명.서비스명

## 클론 후 실행

### 요구 사항

- [Node.js](https://nodejs.org/) (LTS 권장)
- [Expo Go](https://expo.dev/go) 앱(실기기 테스트 시) 또는 Android Studio / Xcode(에뮬레이터·시뮬레이터)

### 단계

1. 저장소 클론

   ```bash
   git clone <저장소-URL>
   cd rn_expo
   ```

2. 의존성 설치

   ```bash
   npm install
   ```

3. 개발 서버 실행

   ```bash
   npx expo start
   ```

   또는 `package.json` 스크립트:

   ```bash
   npm start
   ```

4. 터미널 안내에 따라 **스캔(QR)** · **Android(`a`)** · **iOS(`i`)** · **웹(`w`)** 중 선택해 앱을 띄웁니다.

### 자주 쓰는 명령

| 명령              | 설명                               |
| ----------------- | ---------------------------------- |
| `npx expo start`  | Metro 번들러 + 개발 메뉴           |
| `npm run android` | Android에서 바로 실행 시도         |
| `npm run ios`     | macOS에서 iOS 시뮬레이터 실행 시도 |
| `npm run web`     | 웹 브라우저에서 실행               |

## Expo Router 사용법 (이 프로젝트 기준)

이 프로젝트는 `main`이 `expo-router/entry`이고, `app/` 폴더가 **파일 기반 라우팅**의 루트입니다.

### 폴더 구조 개요

- `app/_layout.js` — 루트 레이아웃. 여기서는 `Stack`으로 하위 화면을 쌓습니다.
- `app/(tabs)/` — 탭 그룹(괄호 폴더 이름은 URL 경로에 포함되지 않음).
- `app/(tabs)/_layout.js` — 탭 바 정의(`Tabs`).
- `app/(tabs)/index.js` — 탭의 첫 화면, 경로는 `/`.
- `app/(tabs)/settings.js` — `/settings` 탭 화면.

### 화면 추가하기

1. **탭 안에 새 화면**: `app/(tabs)/프로필.js`처럼 파일을 만들면 경로는 `/프로필`이 됩니다. `app/(tabs)/_layout.js`에 `Tabs.Screen name="프로필"`을 등록합니다.
2. **스택만 쓰는 화면**: `app/` 아래에 `about.js`를 두면 `/about`으로 이동할 수 있습니다(루트 `_layout`이 `Stack`이므로).

### 화면 이동

```javascript
import { Link, router } from 'expo-router';
import { Pressable, Text } from 'react-native';

// 선언적 링크
<Link href="/settings">설정으로</Link>

// 프로그램matic 이동
<Pressable onPress={() => router.push('/settings')}>
  <Text>이동</Text>
</Pressable>
```

뒤로 가기: `router.back()`  
교체(스택 쌓지 않음): `router.replace('/경로')`

### 레이아웃 파일

각 세그먼트 폴더의 `_layout.js`에서 그 아래 화면을 `Stack`, `Tabs`, `Drawer` 등으로 감쌉니다. 자세한 규칙은 [Expo Router 레이아웃 문서](https://docs.expo.dev/router/basics/layout/)를 참고하세요.

### 공식 문서

- [Expo Router 소개](https://docs.expo.dev/router/introduction/)
- [설치 및 설정](https://docs.expo.dev/router/installation/) (이 템플릿에는 이미 `expo-router` 플러그인이 `app.json`에 포함되어 있습니다.)
