# 🌿 NordHerb project journal

This is the less polished side of NordHerb. The [roadmap](./ROADMAP.md) keeps the future tasks. This journal keeps the reasons, mistakes, small wins and thoughts that appeared along the way.

The dates follow the real repository history. Some reflections were written later with the help of old commits and notes. My memory isn't a database and it doesn't even have a backup policy.

## 10 October 2025 — An empty page and a plant idea

NordHerb started with a few very ordinary files: `index.html`, CSS, JavaScript, a manifest, a service worker and a JSON file.

I didn't have a grand product plan. I wanted to see if I could turn plant information into something I would actually enjoy looking at. A normal list felt too dry. A mystical herb app felt like the wrong direction too. I wanted something practical and calm.

The first version was small. That was good because I was still learning what the project even wanted to be.

Small note: creating a service worker on the first day may have been slightly optimistic. Apparently I was already planning to use the app in a forest before I had a proper app.

## 11 October 2025 — Straight into the deep end

One day later I started experimenting with React Native style files, themes, language selection and result cards. Looking back this was a very quick jump from a web page to a phone app structure.

I liked the idea of NordHerb living on a phone from the beginning. A plant guide belongs outside more than it belongs on a desktop. The problem was that I was trying to understand the content, the data and the mobile structure at the same time.

I learned something useful here: a good idea doesn't become easier just because I open more folders.

The early mobile attempt didn't survive in that form. I don't see that as wasted work. It showed me what I wanted before I was ready to build it.

## 30 October 2025 — Back to the web and back to basics

I returned to a simpler HTML, CSS and JavaScript version. Search and filters started to make the plant data feel like an actual guide instead of a large text file.

There was also a lot of file moving, renaming and deleting. The repository history from this day looks like someone emptied a kitchen drawer on the floor and then tried to organise it by colour.

This was the point where I started to understand that the data was the real centre of the project. The interface can change many times. The plant names, translations, warnings and sources still have to stay understandable.

I also added a small conversion tool and the first Herb Editor Lite version. Building a tool for my own project felt slightly excessive at first. It quickly made sense because editing a large bilingual JSON file by hand isn't a relaxing nature hobby.

## 3 November 2025 — Settling on 140 plants

The plant files had already gone through several names and versions. Some experiments had more entries. I settled on a 140-plant collection that I could actually begin to review.

This was an important change in thinking. A larger number isn't automatically better. One hundred and forty cards with unfinished details are already a lot of work. Adding another hundred would mostly create another hundred places for a strange translation or an uncertain claim to hide.

The Herb Editor also became more important. I wanted one place where I could add Finnish and English text, safety notes, recipes and other fields without breaking the JSON structure.

Small note: the editor has had several names and versions. Some of them are still in the repository. They are a small digital archaeological site now.

## 3 November 2025 — The toxic button problem

The first safety model was too simple. A plant was either toxic or not toxic.

Nature doesn't work like a checkbox. A berry can be unsafe raw and usable when prepared correctly. One part of a plant can be used while another part is poisonous. A plant can also be unsuitable during pregnancy or cause a reaction for someone with an allergy.

I started thinking about clearer safety levels:

- 🟢 safe
- 🟡 caution
- 🟠 toxic
- 🔴 highly toxic

The colours should help the reader but the text must still explain the reason. A colour alone isn't enough and not everyone sees colours in the same way.

This was also when the project stopped being only a pretty plant collection. Safety wording became part of the actual design.

## 3 November 2025 — Finding the voice

Some cards said the same thing in different ways. One might say “not for internal use” while another used a longer and more dramatic sentence.

Both can be correct. Together they make the collection feel like it was written by five people during five different weather conditions.

I wanted the tone to be:

- clear and calm
- useful without sounding certain about uncertain things
- respectful of Finnish folk knowledge
- careful with health and safety claims
- simple in both Finnish and English

I don't want NordHerb to sound mystical or like it is selling a miracle tea. Old knowledge is interesting enough without adding glitter to it.

## 3 November 2025 — The visual direction appears

The first proper design idea was Nordic calm with earthy colours. Deep green, beige, clay, berry and faded gold felt right.

I kept returning to the idea of old herbarium paper. I didn't want the cards to look dirty or difficult to read. I wanted them to feel warm and slightly old-fashioned while the app itself stayed simple.

The visual rule became: every colour and symbol should help. Decoration can stay if it adds feeling. It shouldn't compete with a poisoning warning.

This is still the direction I like. More forest notebook and less shiny wellness startup.

## 4 November 2025 — A working web guide again

The web files came together again with the plant data, manifest and service worker. I also tested the first image files and fixed names that didn't match.

Images immediately became a bigger problem than expected. A plant photo can't be only beautiful. It has to show the correct species and it needs clear usage rights. A close-up of a flower can look lovely while being almost useless for identifying the whole plant.

I knew then that the image collection would take time. Finnish winter was also approaching with its usual generous selection of snow, sticks and darkness.

The placeholder image idea started to feel less like a temporary embarrassment and more like an honest feature.

## 7 February 2026 — Returning after a quiet period

The repository had a quieter winter. That didn't mean I had forgotten the project.

I returned to the README, the web structure and offline files. Coming back after a break was useful because I could see which parts made sense without remembering every little decision.

The answer was mixed. The idea still felt good. The structure had grown in several directions and needed cleaning.

This is one reason I keep old notes. A project can go quiet for months and still be worth returning to. Hobbies don't need sprint reports.

## 12 February 2026 — The helper tool deserves documentation too

I cleaned the Herb Editor documentation and wrote down more of the planned tools.

It is easy to document only the part other people see. The small offline editor is less exciting than a phone screen but it solves a real problem. It lets me maintain bilingual content without editing every bracket by hand.

I started to see NordHerb as more than one app. It is the plant collection, the editor, the website and eventually the mobile version. The user only needs the guide. I still need the quiet machinery behind it.

## 20 July 2026 — NordHerb goes online

I prepared the static app for GitHub Pages and worked on the interface again.

Seeing the guide at a real public address changed how I looked at it. Local files can stay messy for a surprisingly long time. A public page makes every unfinished sentence wave directly at me.

The web version was intentionally simple. That was a strength now. I could keep it online while trying larger mobile ideas beside it.

I also started thinking more carefully about the difference between showing a learning project and pretending it is ready. I want people to see that I build things in my free time. I don't want unfinished plant information to wear a fake lab coat.

## 25 August 2026 — Honest status before more features

I rewrote the project description and added a stronger safety notice.

The main question was no longer “how can I make this look finished?” It was “how can I show clearly what works and what still needs checking?”

That felt much better. NordHerb doesn't need to be a sales machine. It is allowed to be a serious hobby project with unfinished images and changing ideas.

I also added proper fallback illustrations for missing photos. A clear **IMAGE COMING SOON** card is better than a broken image icon trying to become part of the design.

## 26 August 2026 — The phone app becomes real

This was a large day for the project.

I built a new React Native, Expo and TypeScript mobile beta around the same 140 plant entries. The mobile app got paper-style cards, detail pages, search, Finnish and English text, safety lights and the missing-image placeholder.

This time the mobile version didn't begin as a separate pile of plant data. A sync tool copies the web collection into the app. One source is easier to understand than two collections slowly disagreeing with each other.

I also built a small Java 21 and Spring Boot API for photo identification. I wanted the private provider key to stay on the server instead of hiding badly inside the phone app.

The first version could return demo data without a real key. That made the camera flow testable before every external part was ready. This felt like a much calmer way to build than trying to finish everything at once.

## 26 August 2026 — Five tries per day and other unromantic details

Plant identification uses Pl@ntNet and returns three possible matches. The beta limit is five requests per device or IP address each day.

Five isn't a magical number. It is a practical limit for a small beta using a free allowance. If NordHerb ever gets more users the costs, limits and abuse protection need a more permanent solution.

This is the less poetic side of a plant app. Eventually even forests need rate limiting.

The identification result is shown as a suggestion. It can't prove that a plant is safe to collect or eat. Similar plants can be very convincing cousins.

## 26 August 2026 — The multipart bug

The app and API were connected to the hosted service. Then the real Pl@ntNet request failed because the image upload wasn't formed quite correctly.

This was a useful reminder that “the camera works” and “the external service receives the photo correctly” are two different achievements.

I fixed the multipart request and tested again. The first real test image returned three suggestions. Seeing an actual plant name come back from the hosted Java API was a much bigger moment than the small code change suggests.

APIs are very polite when they work. Before that they mostly communicate through mysterious status codes.

## 26 August 2026 — Expo Go says no

The first iPhone attempt opened an incompatibility message because the project needed a newer Expo Go version than the App Store provided.

For a moment the beautiful phone beta was a white error page. Very minimalist.

I changed the project to Expo SDK 54 so it could run in the available iPhone and Android Expo Go apps. After the dependencies were adjusted the app bundled successfully.

Then it opened on the iPhone.

My honest first reaction was: “Ei helvetti miten upee.” I think that is a valid technical acceptance test.

## 26 August 2026 — Korpilabs and the first video

I created a separate Gmail account and YouTube channel called **Korpilabs**. The first NordHerb mobile preview went there.

Korpilabs started as a fun name for hobby projects. It also feels like something that could grow into a small business name one day if I ever want that. “Korpi” keeps it Finnish and earthy. “Labs” leaves room for experiments that have nothing to do with plants.

The first video is short and the app is still a beta. That is exactly why I wanted to save it. Later versions will change and it is easy to forget how exciting the first working one felt.

## 26 August 2026 — Rewriting the story

The README had become technically correct and emotionally stiff.

I rewrote it around the real reason for the project. NordHerb is something I build for my own interest and joy. It helps me learn web development, mobile development, Java and APIs. It also gives me an excuse to spend a surprising amount of time thinking about leaves.

The new description doesn't pretend there is a dramatic launch plan. It shows what works, what still needs care and where I might take the project later.

The old herbarium paper idea stayed. So did the dry humour. Both feel more like me than a row of shiny technology badges.

## 26 August 2026 — Roadmap or journal?

The project needed two different kinds of notes.

The [roadmap](./ROADMAP.md) now holds work that may happen later: card reviews, images, offline use, recipes, preservation guides, public testing, possible collaborators and the question of a paid Pro version.

This journal holds the path behind those tasks. It is where I can admit that a field name was confusing, an app version was incompatible or I changed my mind.

Both are useful. The roadmap points forward. The journal shows that the path was never straight.

## 26 August 2026 — A safety problem hiding in one field

While planning the longer card review I checked poisonous entries in the JSON data.

Several cards use the `parts` field to say **whole plant** or **all parts**. The intended meaning is that the whole plant is poisonous. The interface can still make the field look like it means “parts used”. That isn't a wording problem. It is a data model problem.

The future model needs separate fields for parts that are used and parts that are toxic. A poisonous plant also needs to be able to say clearly that no part is recommended for use.

I didn't change the plant cards immediately. Safety information should be checked against reliable sources one card at a time. Fast fixes and toxic plants are not a charming combination.

## What I have learned so far

NordHerb has taught me more than the individual technologies.

I have learned that content structure can be harder than interface code. I have learned that safety text needs design work too. I have learned that one working data source is better than copying files and hoping they stay friends.

I have also learned that stopping for a while doesn't mean failing. The project has moved from a small web page to an online guide, a mobile beta and a hosted Java API. It didn't happen in a straight line and it didn't need to.

The best part is still the same as it was at the beginning. I get to combine nature with technology and make something I genuinely enjoy.

## Note to future me

Review the poisonous cards first.

Keep the sources visible.

Don't rush the image collection.

Let the design stay warm and readable.

Remember that the app is allowed to grow slowly.

One forest at a time. 🌲
