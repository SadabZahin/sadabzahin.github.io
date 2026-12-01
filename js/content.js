/* ==========================================================================
   PORTFOLIO CONTENT — edit this file to change the gallery.
   --------------------------------------------------------------------------
   HOW FILES WORK
   Each item in a section is matched to a file by its number:
     1st item  ->  assets/work/<folder>/01.jpg
     2nd item  ->  assets/work/<folder>/02.jpg   ... and so on.
   If the file exists it shows up automatically; if not, a tidy placeholder
   is shown instead. Items with  video: true  also look for 01.mp4, 02.mp4 ...
   (a short, muted clip that plays in the grid; the .jpg is its cover frame).

   Category cover (the big dark title card):  assets/work/<folder>/cover.jpg

   Put your STRONGEST work first in every list.
   Captions: keep them short —  title = client / project,  meta = role · result
   VIDEO LINKS (no download needed):
     link: "https://www.facebook.com/reel/123.../"      Facebook Reel / video
     link: "https://www.instagram.com/reel/ABC.../"     Instagram Reel
     link: "https://www.youtube.com/watch?v=..."        YouTube (or /shorts/...)
   The tile shows a play button; clicking it plays the video on the site,
   with a "Watch on Facebook/Instagram" button under it. Add a screenshot as
   the numbered .jpg (e.g. 01.jpg) to use it as the tile's cover picture.
   embed: false  -> for videos the platform won't let other sites play
   (usually because of licensed music): the tile opens the post there instead.
   Tip: Facebook "share" links (facebook.com/share/...) should be opened once
   and the address-bar link copied instead (…/reel/<number>/ or …/videos/<number>/).
   To add more items, copy a line { ... }, and add the matching numbered file.
   ========================================================================== */

window.PORTFOLIO = {

  /* ---- Live site: hide sections/items that have no picture or link yet ----
     (only online; opening index.html from disk still shows placeholders) */
  hideEmpty: true,

  /* ---- Showreel ------------------------------------------------------- */
  showreel: {
    youtubeId: "",                              // e.g. "dQw4w9WgXcQ" (the part after watch?v=). Leave "" to use the file below.
    file:   "assets/video/showreel.mp4",        // or drop your MP4 here
    poster: "assets/video/showreel-poster.jpg"  // optional still frame
  },

  /* ---- Social links --------------------------------------------------- */
  social: {
    instagram: "https://www.instagram.com/sadab_zahin/",
    facebook:  "https://www.facebook.com/sadab.45"
  },

  /* ---- Work sections (shown in this order) ---------------------------- */
  sections: [
    {
      id: "influencer", folder: "influencer",
      strip: "INFLUENCER & CLOTHING", title: ["INFLUENCER", "& CLOTHING"],
      intro: "Reels for clothing brands and creators — planned, shot and edited for the scroll.",
      layout: "reels", ratio: "9:16",
      items: [
        { label: "Reel", title: "Taysha",               meta: "Clothing brand · Shoot & edit · 114K views", link: "https://www.facebook.com/reel/483540597362415/" },
        { label: "Reel", title: "Urban Style × Taysha", meta: "Clothing brand · Shoot & edit · 105K views", link: "https://www.facebook.com/reel/424442983919445/", embed: false },
        { label: "Reel", title: "Headgear",             meta: "Cap campaign · Shoot & edit · 50K views",    link: "https://www.facebook.com/reel/971383381053057/", embed: false },
        { label: "Reel", title: "Shadow by Farhana",    meta: "Clothing brand · Shoot & edit · 6.5K views", link: "https://www.facebook.com/reel/1326782344972402/", embed: false }
      ]
    },
    {
      id: "podcasts", folder: "podcasts",
      strip: "PODCASTS", title: ["PODCAST", "SHOOTS"],
      intro: "Podcast shoots with industry leaders for the BUEDF podcast series.",
      layout: "vcells", ratio: "9:16",
      items: [
        { label: "Podcast", title: "CEO — Chorki",                    meta: "BUEDF Podcast · Trailer · 11K views", link: "https://www.facebook.com/reel/843713734978846/" },
        { label: "Podcast", title: "CEO — Sheba Platform",            meta: "BUEDF Podcast · 5.6K views",          link: "https://www.facebook.com/reel/1364137408964175/" },
        { label: "Podcast", title: "Managing Director — Anwar Ispat", meta: "BUEDF Podcast · 4.8K views",          link: "https://www.facebook.com/reel/1126777196250688/" },
        { label: "Podcast", title: "CEO — Chorki",                    meta: "BUEDF Podcast · 6.7K views",          link: "https://www.facebook.com/reel/1217089580482853/" },
        { label: "Podcast", title: "CEO — Chorki",                    meta: "BUEDF Podcast · 6K views",            link: "https://www.facebook.com/reel/1143983920723609/" },
        { label: "Podcast", title: "Managing Director — Anwar Ispat", meta: "BUEDF Podcast · 4.5K views",          link: "https://www.facebook.com/reel/4446994115536163/" }
      ]
    },
    {
      id: "product", folder: "product",
      strip: "FASHION & PORTRAITS", title: ["FASHION &", "PORTRAITS"],
      intro: "Clothing-brand shoots and outdoor portraits, planned and shot on location.",
      layout: "cells4", ratio: "2:3",
      items: [
        { label: "Fashion",  title: "Shadow by Farhana",     meta: "Clothing brand · Photo shoot" },
        { label: "Portrait", title: "Baby shower portraits", meta: "Outdoor portrait shoot" },
        { label: "Portrait", title: "Marishaa Rahman",       meta: "Portrait shoot" },
        { label: "Portrait", title: "Couple portraits",      meta: "Outdoor portrait shoot" },
        { label: "Portrait", title: "Couple portraits",      meta: "Outdoor portrait shoot" },
        { label: "Fashion",  title: "Shadow by Farhana",     meta: "Clothing brand · Photo shoot" },
        { label: "Detail",   title: "Baby shower portraits", meta: "Outdoor portrait shoot" },
        { label: "Fashion",  title: "Shadow by Farhana",     meta: "Clothing brand · Photo shoot" }
      ]
    },
    {
      id: "concerts", folder: "concerts",
      strip: "CONCERTS", title: ["LIVE &", "CONCERTS"],
      intro: "Live event coverage — stage, crowd and the moments in between.",
      layout: "posters", ratio: "4:5",
      items: [
        { label: "Reel",    title: "Crowd. Music. Chaos.", meta: "Concert reel · Shoot & edit", link: "https://www.instagram.com/reel/DS2sk6bEiaJ/" },
        { label: "Concert", title: "Event name", meta: "Photo / video coverage" },
        { label: "Concert", title: "Event name", meta: "Photo / video coverage" },
        { label: "Concert", title: "Event name", meta: "Photo / video coverage" },
        { label: "Concert", title: "Event name", meta: "Photo / video coverage" },
        { label: "Concert", title: "Event name", meta: "Photo / video coverage" }
      ]
    },
    {
      id: "corporate", folder: "corporate",
      strip: "CORPORATE", title: ["CORPO", "RATE"],
      intro: "Corporate events and brand content, delivered on deadline.",
      layout: "cells", ratio: "3:2",
      items: [
        { label: "Corporate", title: "Company / event", meta: "Your role · result" },
        { label: "Corporate", title: "Company / event", meta: "Your role · result" },
        { label: "Corporate", title: "Company / event", meta: "Your role · result" }
      ]
    },
    {
      id: "university", folder: "university",
      strip: "UNIVERSITY EVENTS", title: ["UNIVERSITY", "EVENTS"],
      intro: "Campus life, club events and trips at BRAC University.",
      layout: "mosaic", ratio: "3:2",
      items: [
        { label: "Reel", title: "Only the calendar is changing",         meta: "Event reel · 3.5K likes",  link: "https://www.instagram.com/reel/DSzwTA9ESIn/" },
        { label: "Reel", title: "You Only TARC Once!",                   meta: "Event reel · 870 likes",   link: "https://www.instagram.com/reel/DEqKY6wz0JL/" },
        { label: "Reel", title: "The only Fall semester I'll ever want", meta: "Campus reel · 854 likes",  link: "https://www.instagram.com/reel/DPglgKTkdQG/", embed: false },
        { label: "Reel", title: "Duke of Edinburgh's Award trip",        meta: "Trip reel · Matita",       link: "https://www.instagram.com/reel/DKJ_13atHEV/" },
        { label: "Event", title: "Event name", meta: "Event coverage" },
        { label: "Event", title: "Event name", meta: "Event coverage" }
      ]
    },
    {
      id: "design", folder: "design",
      strip: "THUMBNAILS & POSTERS", title: ["THUMBNAILS", "& POSTERS"],
      intro: "Thumbnails and posters made in Canva for my own content and clients.",
      layout: "mixed",
      items: [
        { label: "Thumbnail", title: "Project name", meta: "Canva", ratio: "16:9" },
        { label: "Thumbnail", title: "Project name", meta: "Canva", ratio: "16:9" },
        { label: "Thumbnail", title: "Project name", meta: "Canva", ratio: "16:9" },
        { label: "Poster",    title: "Project name", meta: "Canva", ratio: "4:5" },
        { label: "Poster",    title: "Project name", meta: "Canva", ratio: "4:5" },
        { label: "Poster",    title: "Project name", meta: "Canva", ratio: "4:5" }
      ]
    }
  ]
};
