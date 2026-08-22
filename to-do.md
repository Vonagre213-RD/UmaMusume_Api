Deprecated version xd, just noticed The wiki lacks lots of information of the skills, so I will lock in and use gametora, which I didn't wanted to do because it has obfuscated classes which make everything more annoying              


# Things I have to do 

* create a text cleaner function so I can control it from the config, like decide when to replace the brackets or keep them without messing out with the constants, but that's for later, i'm tired,


* ## sections for the scraper to add: 

 - [X] Add Party dash


 - [] skills (I'm surprised that they are with full info in the wiki! truly made my day brighter)(Got sick while doing this and finished at four am  lol)

--this will be last since their structure changes at lot and neither are prioritary so meh

 - [ ] Media data

 - [ ] Music
--
 - [X] Support cards 

 - [X] Trainees

 - [X] Races

 - [ ] Scenarios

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

- [X] add for the config what it will scrap

- [X] in case of the config .json is wrong have default settings and create the actual file with those settings

- [x] add log messages and progress bar to give the user real time feedback

- [X] create a proper task processor way via a class

- [ ] make more reutilizable functions
    > I'm on it

- [ ] make the bars of items, races and epithets have the names ot that item


* ## not prioritary things:

- [ ]  do optimizations with eval to parts with lots of data like songs not necessary at all, it's pretty fast 

- [X]  ~~for the url scrapper make it also with the worker multiple system way or make it all in one single browser~~ 

 > Just use an evaluate, it would fix the await playwright problem
 > I did this right away lol

- [ ] add various modes on how the program will function, like various browsers, test mode, single browser for perfomance

- [ ] adapt old scrapper sections to use the new helpers and the generic infobox scrappera(although I gotta add a way for it to no explode when theres no row Header? the one in bold like mayor wins)
    > it's also partially done
