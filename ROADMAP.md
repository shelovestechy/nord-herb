# 🌲 NordHerb roadmap

This is the longer plan behind NordHerb. It isn't a fixed schedule or a promise that everything will happen in this order. It is a place to keep the ideas before they disappear under another pile of leaves.

The main direction is simple:

```text
safe plant cards
      ↓
sources and images
      ↓
web and mobile design
      ↓
offline testing
      ↓
small public beta
      ↓
possible Pro version
```

## 1. Review every plant card first

This is the most important job before a wider release.

- [ ] Review all 140 plant cards one by one
- [ ] Check Finnish, English and scientific names
- [ ] Check Finnish distribution, habitat and collecting season
- [ ] Separate traditional use from researched information
- [ ] Add reliable sources to every card
- [ ] Add a review date and review status
- [ ] Review poisonous plants before the safer entries
- [ ] Add dangerous look-alikes where they matter
- [ ] Correct unclear claims, translation mistakes and repeated text

### Known problem with plant parts

The current data has one field called `parts`. On some poisonous cards it says **whole plant** or **all parts**. The text means that the whole plant is poisonous. In the current layout it can still look like a recommendation to use the whole plant.

This needs a data change instead of a nicer sentence:

- [ ] replace the unclear field with separate `parts_used` and `toxic_parts` fields
- [ ] allow `parts_used` to say **none** clearly
- [ ] never show a poisonous part as a usage recommendation
- [ ] check the old data after the new fields are added
- [ ] add an automatic check that catches contradictory safety information

A plant card shouldn't make the reader solve a small database mystery before going outside.

### Suggested definition of a reviewed card

A card can be marked as reviewed only when it has:

- Finnish, English and scientific names
- region and habitat
- season information
- parts used and toxic parts kept separate
- a clear safety level
- look-alikes when relevant
- source links
- image source, photographer and licence
- date of the latest review

Useful Finnish starting points include [FinBIF / Laji.fi](https://laji.fi/taxon/list) for Finnish species and names, [HUS Poison Information Centre](https://www.hus.fi/haku/myrkytystietokeskus) for poisonous plants and [Finnish Food Authority](https://www.ruokavirasto.fi/elintarvikkeet/elintarvikeala/ainesosat-ja-sisalto/uuselintarvikkeet-ja-uudet-prosessit/suomalaisten-luonnonvaraisten-kasvien-elintarvikekaytto/) for the food use of Finnish wild plants.

## 2. Build a photo collection with clear rights

The project needs a photo rule before it needs 140 random downloads.

- [ ] decide the accepted licences
- [ ] save the photographer, original URL and licence with every image
- [ ] keep a separate image credits page inside the app
- [ ] verify that the photo shows the correct species
- [ ] create consistent crops for cards and detail pages
- [ ] compress images for mobile and offline use
- [ ] write useful alternative text for accessibility
- [ ] use the existing **IMAGE COMING SOON** card until a checked photo is ready

### Possible photo sources

1. **My own photos** are the best long-term option. They take time and Finnish winters are not famous for their herb selection.
2. **[Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Simple_media_reuse_guide)** can provide free images. Every file has its own licence and most Creative Commons images need attribution.
3. **[FinBIF / Laji.fi](https://info.laji.fi/en/frontpage/mission/citing-and-acknowledging-finbif/)** is useful for Finnish species. Image rights must be checked separately because contributors may keep their rights or use different Creative Commons licences.
4. **[iNaturalist](https://help.inaturalist.org/en/support/solutions/articles/151000169918)** has a large amount of correctly identified material. Each photo has its own licence. The default is non-commercial so only CC0, CC BY or another licence that allows the planned use should be selected if NordHerb may later have a paid version.
5. **[Adobe Stock](https://stock.adobe.com/license-terms)** can fill important gaps. Its Standard licence allows many software and digital uses within stated limits. The exact licence should still be saved and checked when an image is bought.

The likely approach is a mix: my own photos and correctly licensed open images first then a few paid photos for difficult gaps. Paying a little for the right photo is better than paying for 140 pictures that show the wrong cousin of the plant.

## 3. Design the web and mobile versions together

- [ ] turn the earthy old-paper idea into a small design system
- [ ] choose fonts that feel human and don't look like every generated app online
- [ ] define colours, spacing, buttons, cards and safety symbols
- [ ] keep the same NordHerb feeling on the website and phone
- [ ] test cards with a photo, without a photo and with long Finnish names
- [ ] check colour contrast and text size
- [ ] make warnings understandable without relying only on colour
- [ ] plan the design before adding more screens

The visual direction stays earthy, calm and slightly old-fashioned. Old herbarium paper meets a phone that has survived a walk in the rain.

## 4. Features after the content foundation

- [ ] full offline browsing in the mobile app
- [ ] offline image packs that don't make the app enormous
- [ ] favourites
- [ ] personal field notes
- [ ] a seasonal flowering and collecting calendar
- [ ] a **Found in Finland** map
- [ ] filters for habitat, season, region and safety
- [ ] recipes linked directly to plant cards
- [ ] drying, freezing and other preservation guides
- [ ] clear instructions about which plant part each guide refers to
- [ ] identification history with a delete option
- [ ] a way to report incorrect or unclear information
- [ ] Nordic region filters when the collection expands

Recipes and preservation guides need the same source and safety review as the plant cards. They shouldn't turn an uncertain entry into confident kitchen instructions.

## 5. Make the beta reliable

- [ ] test iPhone and Android separately
- [ ] test small screens, large text and screen readers
- [ ] test slow connections and no connection
- [ ] test API errors and the daily identification limit
- [ ] add automated checks for plant data
- [ ] add tests for the web search, filters and language switch
- [ ] keep backups of plant data and image credits
- [ ] add version numbers and a small changelog
- [ ] collect beta feedback in one place
- [ ] decide what anonymous diagnostics are truly needed

## 6. Privacy, safety and public release

- [ ] write a plain-language privacy policy
- [ ] explain where an uploaded photo goes and how it is handled
- [ ] remove location metadata before sending photos when possible
- [ ] keep API keys on the server
- [ ] add persistent rate limiting before a public launch
- [ ] prepare App Store and Google Play screenshots, descriptions and support details
- [ ] use TestFlight and Google Play testing before a public release
- [ ] decide which countries and languages the first release supports
- [ ] check accessibility, store rules and legal text before publishing

The app can be helpful without pretending to be a botanist, doctor or emergency service.

## 7. Possible collaborators

A good partner could improve NordHerb more than ten extra features.

- a botanist or plant expert for identification and terminology
- a trained wild-herb expert for food use and preservation guidance
- a photographer who understands plant identification
- Finnish beta testers who actually walk outside
- later a Nordic partner for regional species and language review

Before using outside work I need a simple written agreement covering permission, credit, corrections and whether the material can be used in a future paid version.

## 8. Free version and a possible Pro version

The beta stays focused on learning and testing. Pricing can wait until there are real users and real costs.

- [ ] calculate the cost of identification requests, hosting, storage, image licences and support
- [ ] keep essential safety information available without payment
- [ ] decide what the free daily identification limit should be
- [ ] test whether people value extra identifications, offline photo packs or personal tools
- [ ] compare a one-time purchase with a small subscription
- [ ] include store fees, taxes and failed payments in the calculation
- [ ] ask beta testers what they would actually pay for
- [ ] write a simple Pro promise that can realistically be maintained

Possible Pro features could include more daily photo suggestions, larger offline photo packs, a field journal, personal collections and exports. The price shouldn't be invented before the API and support costs are known.

## 9. Grow from Finland to the Nordics

1. Make the current 140 cards safer and more complete.
2. Add missing Finnish plants in manageable groups.
3. Improve Finnish regional and seasonal information.
4. Decide which Nordic country comes next.
5. Work with local sources or a local reviewer before adding regional claims.
6. Consider Swedish and other Nordic languages only when the content can be maintained properly.

The goal isn't to collect the biggest number quickly. A smaller checked guide is more useful than a giant confident mess.

## Ideas worth keeping in the notebook

- show when a card was last reviewed
- show how strong each source is
- separate folklore, research and practical guidance visually
- include protected status and responsible collecting notes
- show invasive species where relevant
- add flowering, fruiting and harvest seasons as separate fields
- include several photos when identification needs the flower, leaf and stem
- let a user download their own notes
- create a public correction log so important changes are visible
- plan how old app versions receive urgent safety corrections

This roadmap will change as NordHerb changes. That is the point.
