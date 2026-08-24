

# Things I have to do 

* create a text cleaner function so I can control it from the config, like decide when to replace the brackets or keep them without messing out with the constants, but that's for later, i'm tired,


* ## sections for the scraper to add: 

 - [X] Add Party dash


 - [X] skills (they betrayed me, gametora it's the goat)


 - [ ] Media data

 - [ ] Music
 >I would like to find a way to actually allow the users to download the music, but that seems hard, so I will leave it for last
--
 - [X] Support cards 

 - [X] Trainees

 - [X] Races

 - [X] Scenarios

 - [X] Items

 - [X] Epithets

    only after I finish



* ## other code things to add:

- [X] better progress messages

- [X] allow the user to select the level of quality in config
  > I forgot it was alredy there lol

- [X] after finishing the scrapper add biome to the project(I will probabbly have to configure nvim for this thing **cries**)
    > finally added, no needed to config at all, but, I really don't need this
    > I infact need comfy, why is it putting everything in vertical!?!?!?
    > forgot I fixed it, then needed because destrucuring arrays with races it's pretty...not visually pleasant

- [X] add for the config what it will scrap

- [X] in case of the config .json is wrong have default settings and create the actual file with those settings

- [x] add log messages and progress bar to give the user real time feedback

- [X] create a proper task processor way via a class

- [ ] make more reutilizable functions
    > I'm on it

- [ ] make the bars of items, races and epithets have the names ot that item

- [ ] update support scrapping so it works with multiple stat gain and tells at which level it unlocks


* ## not prioritary things:

- [ ]  do optimizations with eval to parts with lots of data like songs not necessary at all, it's pretty fast 
> no

- [X]  ~~for the url scrapper make it also with the worker multiple system way or make it all in one single browser~~ 

 > Just use an evaluate, it would fix the await playwright problem
 > I did this right away lol

- [ ] add various modes on how the program will function, like various browsers, test mode, single browser for perfomance
>not necessary a complex one, nor various browsers, pages do the job more optimized

- [ ] adapt old scrapper sections to use the new helpers and the generic infobox scrappera(although I gotta add a way for it to no explode when theres no row Header? the one in bold like mayor wins)
    > it's also partially done
    > too lazy for this, (Hummmm, I should be in a "lazytown"?)
