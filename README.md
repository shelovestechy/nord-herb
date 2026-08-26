# 🌿 NordHerb

> A small digital field companion for Finnish and Nordic plants.

NordHerb is my personal hobby project. I build it in my free time because plants, old herb books and the slightly messy meeting point between nature and technology make me happy.

This isn't a startup pitch or a finished product. It is a project I can grow slowly, learn from and occasionally get lost in.

🌐 **[Open the web guide](https://shelovestechy.github.io/nord-herb/)**<br>
🎥 **[Watch the first mobile beta preview](https://www.youtube.com/shorts/w_p4Oz_j1bI)**<br>
🌲 **A hobby project by Korpilabs**

## 📱 First mobile beta

[![Watch the first NordHerb mobile beta preview](https://img.youtube.com/vi/w_p4Oz_j1bI/hqdefault.jpg)](https://www.youtube.com/shorts/w_p4Oz_j1bI)

The video shows the first working draft of the NordHerb phone app. It runs on iPhone and Android through Expo Go and it is very much still a beta.

The app starts with **140 plants in Finnish and English**. Some entries need more detail and better source notes. Plant photos will be added gradually because suitable image material isn't always easy to find. Plants are patient. GitHub repositories apparently need to learn the same skill.

## 🍃 What is growing here?

| | Part | What it does |
|---|---|---|
| 🌐 | **Web guide** | Search and read the plant collection in a browser |
| 📱 | **Mobile beta** | Brings the same collection to iPhone and Android |
| 📷 | **Plant suggestions** | Gives three possible matches from a camera or library photo |
| 🚦 | **Safety labels** | Makes caution and toxic plants easier to notice |
| 🗂️ | **Herb Editor Lite** | Helps me maintain the bilingual plant data offline |

The guide already includes search, Finnish and English content, plant detail pages, safety warnings and placeholders for missing photos. The web version also keeps its core files available offline.

## 🌱 Why I am building it

I wanted a project that connects something I genuinely enjoy with things I want to learn.

NordHerb gives me a reason to practise HTML, CSS, JavaScript, React Native, TypeScript, Java and working with structured data. At the same time I get to think about plants, Finnish folk knowledge, clear warnings and how a digital field guide should feel.

I want it to be calm, practical and a little old-fashioned. More old herbarium paper than shiny health app. It should respect traditional knowledge without presenting uncertain information as a fact.

## 🧭 Where it is going

There is no dramatic launch plan. I am building NordHerb one useful piece at a time.

### 🟢 Working now

- 140 Finnish and English plant entries
- search by name and text content
- paper-style cards and full plant pages
- safety traffic lights and toxic plant filtering
- a web version and a React Native mobile beta
- camera and photo-library access for plant suggestions
- three possible matches through Pl@ntNet
- one shared JSON plant collection for the web and mobile apps

### 🟡 Still needs care

- finding suitable plant photos and checking their usage rights
- reviewing sources for each plant entry
- adding missing details and making the wording more consistent
- improving safety categories and warnings
- testing the phone app with real people on iPhone and Android
- making an installable beta that doesn't need Expo Go

### 🌲 Ideas for the longer path

- grow the collection to cover Finland more fully
- expand gradually to plants found across the other Nordic countries
- make the full mobile guide work offline
- add a **Found in Finland** map
- let people save favourites and personal plant mixes
- connect plants directly to related recipes
- add practical guides for drying, freezing and storing herbs
- add a private field journal for personal notes
- add regional filters when the collection grows large enough
- prepare the app for a small public beta and later app store distribution
- find the right collaborators for plant knowledge, photography or testing
- decide whether a paid Pro version makes sense after the real running costs are known

The order may change. A hobby project is allowed to wander a little.

🗺️ **[Read the full NordHerb roadmap](./ROADMAP.md)**

## 🔎 About the plant suggestion feature

The mobile app can take a photo or open one from the phone. A small Java and Spring Boot API sends the image to Pl@ntNet and returns three possible matches.

The private provider key stays on the server and the NordHerb API doesn't store the uploaded image. The beta currently allows five suggestions per device or IP address each day. It is enough for friendly testing and prevents the free API allowance from disappearing into the woods.

An identification result is always a suggestion. Similar plants can be difficult to tell apart even when the software sounds confident.

## ⚠️ Please don't eat a mystery leaf

NordHerb is an educational learning project. It isn't a medical guide and it must not be the only source used to identify, collect or consume a plant.

Some entries include traditional uses and early research notes that still need a proper source review. Always check an authoritative source or ask a qualified expert. Never eat or use a plant based only on this app or its photo suggestion.

## 🪵 Under the bark

```text
NordHerb
├── web guide       HTML, CSS and JavaScript
├── mobile beta     React Native, Expo and TypeScript
├── beta API        Java 21 and Spring Boot
└── plant data      shared bilingual JSON
```

The simple web guide stays online while I build the phone app beside it. Plant data remains in JSON for now. A collection of 140 plants doesn't need an enterprise database meeting just yet.

<details>
<summary><strong>Run the web guide locally</strong></summary>

The app loads its data with `fetch` so opening `index.html` directly may not work in every browser. Start a small local server in the repository folder:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

</details>

<details>
<summary><strong>Read the technical notes</strong></summary>

- [Mobile beta instructions](./mobile/README.md)
- [Java API documentation](./api/README.md)
- [Longer development roadmap](./ROADMAP.md)
- [Project journal and less polished thoughts](./PROJECT_JOURNAL.md)

</details>

## 📓 A living project

The [project journal](./PROJECT_JOURNAL.md) contains design thoughts, future ideas and notes that are still changing. I keep them visible because real projects rarely grow in a perfectly straight line.

NordHerb begins with Finland. If it keeps growing it can slowly branch out across the Nordic countries. One forest at a time. 🌲

## Licence

This repository is shared publicly as a portfolio and learning project. The code, text, data and images are all rights reserved unless a file says otherwise. See [LICENSE](./LICENSE).
