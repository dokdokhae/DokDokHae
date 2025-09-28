<div align="center">
  <h1 style="display: flex; align-items: center; justify-content: center; width: 100%;">
    독독해, DokDokHae
  </h1>
</div>
<img src="exec\image\logo.png"/>


<br>

## 📚 목차

1.  [**프로젝트 개요**](#-프로젝트-개요)
2.  [**핵심 기능 소개**](#-핵심-기능-소개)
3.  [**서비스 소개**](#-서비스-소개)
4.  [**프로젝트 설계**](#-프로젝트-설계)
5.  [**기술 스택**](#-기술-스택)
6.  [**팀원 소개**](#-팀원-소개)

<br/>

## 📄 프로젝트 개요

> **개발 기간** : `2025.08.25 ~ 2025.09.30`

**독독해**는 바쁜 일상 속에서 영어 실력과 글로벌 시사 감각을 동시에 기르고 싶은 현대인을 위한 **AI 기반 맞춤형 영어 뉴스 학습 플랫폼**입니다. 수많은 뉴스 속에서 내 수준과 관심사에 맞는 콘텐츠를 찾아 헤매는 시간적 비용을 줄이고, AI가 추천하는 최적의 아티클을 통해 가장 효율적인 학습 경험을 제공하고자 합니다.


<br>

## ✨ 핵심 기능 소개

### 1. AI 기반 개인화 추천
- **맞춤 뉴스 피드**: 사용자의 영어 등급(CEFR)과 관심 분야(IT, 경제, 문화 등)를 기반으로 매일 개인화된 뉴스 기사를 피드 형태로 제공합니다.
- **지능형 난이도 조절**: 사용자의 학습 이력을 분석하여 추천 콘텐츠의 난이도를 동적으로 조절합니다.

<br>

### 2. 인터랙티브 학습 경험
- **실시간 학습 도구**: 기사 내 모르는 단어를 검색할 수 있고, 문장 구조 파악을 위한 형태소 분석 힌트 등을 제공합니다.
- **AI 번역 채점 및 피드백**: 주요 문장을 번역하면 AI가 문법, 어휘, 뉘앙스를 평가하고 상세한 피드백을 제공합니다.

<br>

### 3. AI 스피킹 훈련
- **원어민 발음 듣기**: 기사 본문을 원어민의 정확한 발음으로 들으며 리스닝과 쉐도잉 연습이 가능합니다.
- **음성 요약 및 이해도 분석**: 기사 내용을 음성으로 요약하면, AI가 핵심 이해도를 분석하고 피드백을 제공합니다.

<br>

### 4. 체계적인 학습 관리
- **학습 대시보드**: 성취도를 확인할 수 있습니다.
- **나만의 단어장 및 아카이브**: 북마크한 단어는 저장되어 복습이 가능하며, 학습 완료 기사들은 별도로 관리할 수 있습니다.

<br/>
<br/>

## 💻 서비스 소개

### 1️⃣ **온보딩 및 메인 페이지**
> 간단한 레벨 테스트와 관심사 설정으로 나만을 위한 맞춤 뉴스 피드가 즉시 생성됩니다.

| 온보딩 (관심사 설정) |
| :---: |
| <video src="exec/on-boarding.mp4" height="400" controls autoplay loop muted></video> |

| 메인 뉴스 피드 |
| :---: |
| <p align="center"><img src="exec/image/main-feed.png"></p> |

<br>

### 2️⃣ **학습 페이지**
> 뉴스를 읽으며 모르는 단어를 바로 검색하고, AI 번역 채점을 통해 작문 실력을 향상시킬 수 있습니다.

| 인터랙티브 학습 (단어 검색) |
| :---: |
| <img src="exec/image/word.png">|

| 인터랙티브 학습 (문장 구조 파악) |
| :---: |
| <img src="exec/image/sentence.png">|

| AI 번역 채점 |
| :---: |
| <img src="exec/image/report.png">|

<br>

### 3️⃣ **AI 스피킹 훈련 페이지**
> 기사를 이해한 후, 내용을 직접 말로 요약하며 AI에게 실시간으로 이해도 피드백을 받습니다.

| AI 스피킹 훈련 |
| :---: |
| <img src="exec/image/speaking.png">|
<br>

### 4️⃣ **학습 관리 페이지**
> 학습 대시보드에서 성과를 확인하고, 나만의 단어장으로 어휘를 복습하며 학습을 체계적으로 관리합니다.

| 학습 통계 대시보드 |
| :---: |
| <img src="exec/image/my-page.png">|

| 나만의 단어장 |
| :---: |
| <img src="exec/image/my-word.png">|

<br/>
<br/>

## 🛠️ 프로젝트 설계

### 시스템 아키텍쳐
<img width="800px" src="exec/image/system_architecture.png">

<br/>


## ⚙️ 기술 스택

| 분류 | 기술 스택 |
| :---: | :--- |
| **Frontend** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white) |
| **Backend** | ![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white) ![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white) ![Spring Gateway](https://img.shields.io/badge/Spring_Gateway-6DB33F?style=for-the-badge&logo=spring&logoColor=white) |
| **AI** | ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white) |
| **Database** | ![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white) ![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white) |
| **Infra** | ![Ubuntu](https://img.shields.io/badge/Ubuntu-E95420?style=for-the-badge&logo=ubuntu&logoColor=white) ![Jenkins](https://img.shields.io/badge/Jenkins-D24939?style=for-the-badge&logo=jenkins&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white) |

<br/>
<br/>

## 👨‍👩‍👧‍👦 팀원 소개
<table>
<tr>
<td align="center" width="33%">
<img src="https://avatars.githubusercontent.com/u/102725077?v=4" width="120" height="120" style="border-radius: 50%;">
<br/>
<a href="https://github.com/naling1225"><b>김나영</b></a>
<br/>
<i>AI</i>
</td>

<td align="center" width="33%">
<img src="https://avatars.githubusercontent.com/u/88239689?v=4" width="120" height="120" style="border-radius: 50%;">
<br/>
<a href="https://github.com/Bumnote"><b>김용범</b></a>
<br/>
<i>Infra</i>
</td>

<td align="center" width="33%">
<img src="https://avatars.githubusercontent.com/u/78808933?v=4" width="120" height="120" style="border-radius: 50%;">
<br/>
<a href="https://github.com/juhye87"><b>김주혜</b></a>
<br/>
<i>Frontend</i>
</td>
</tr>

<td align="center" width="33%">
<img src="https://avatars.githubusercontent.com/u/67894738?v=4" width="120" height="120" style="border-radius: 50%;">
<br/>
<a href="https://github.com/pug9483"><b>박의균</b></a>
<br/>
<i>Backend</i>
</td>

<td align="center" width="33%">
<img src="https://avatars.githubusercontent.com/u/195264064?v=4" width="120" height="120" style="border-radius: 50%;">
<br/>
<a href="https://github.com/ybt107"><b>연지윤</b></a>
<br/>
<i>Frontend</i>
</td>

<td align="center" width="33%">
<img src="https://avatars.githubusercontent.com/u/96174711?v=4" width="120" height="120" style="border-radius: 50%;">
<br/>
<a href="https://github.com/joyerimi"><b>조예림</b></a>
<br/>
<i>AI, Backend</i>
</td>
</tr>
</table>