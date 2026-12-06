const stations = {
  S1OT: {
    frequency: 104.5,
    reach: 20000,
    songs: [
      { title: "Stateside", artist: "PinkPantheress, Zara Larsson", length: 193000, link: "lIxQe1R5hs0", weight: 60 },
      { title: "hate that i made you love me", artist: "Ariana Grande", length: 197000, link: "v1t4MTqdfyI", weight: 50 },
      { title: "Babydoll", artist: "Dominic Fike", length: 99000, link: "nb8CnIo_-_A", weight: 65 },
      { title: "Choosin' Texas", artist: "Ella Langley", length: 231000, link: "hLOheGDwD_0", weight: 20 },
      { title: "Dracula", artist: "Tame Impala, JENNIE", length: 210000, link: "0UPDBODtxzw", weight: 40 },
      { title: "Patient Zero", artist: "Taylor Swift", length: 228000, link: "BpR280fXISA", weight: 35 },
      { title: "Lush Life", artist: "Zara Larsson", length: 201000, link: "tD4HCZe-tew", weight: 45 },
      { title: "petal", artist: "Ariana Grande", length: 184000, link: "Tc-gXkHAri8", weight: 30 },
      { title: "deja vu", artist: "Olivia Rodrigo", length: 216000, link: "fWgboQNNfB8", weight: 10 },
      { title: "good 4 u", artist: "Olivia Rodrigo", length: 198000, link: "gNi_6U5Pm_o", weight: 6 },
      { title: "stupid song", artist: "Olivia Rodrigo", length: 216000, link: "Rt9tW3cMLhI", weight: 40 },
      { title: "Stop The Wedding!", artist: "Ashe", length: 208000, link: "DLV8FpyxZPQ", weight: 25 },
      { title: "Thriller", artist: "Michael Jackson", length: 201000, link: "4V90AmXnguw", weight: 20 },
      { title: "expectations", artist: "Olivia Rodrigo, Chappell Roan", length: 224000, link: "SmzLX_weRMc", weight: 30 },
      { title: "Housewife", artist: "Tate McRae", length: 209000, link: "DPEodkHzH-s", weight: 40 },
      { title: "The Fate of Ophelia", artist: "Taylor Swift", length: 229000, link: "rbmdfEQODOw", weight: 20 },
      { title: "Flowers", artist: "MILEY", length: 201000, link: "G7KNmW9a75Y", weight: 10 },
      { title: "Bass Persuades", artist: "MILEY", length: 238000, link: "aWpw-Ynl0Yc", weight: 15 },
      { title: "Man I Need", artist: "Olivia Dean", length: 201000, link: "oIv_Y2RPQ_A", weight: 60 },
      { title: "So Easy (To Fall In Love)", artist: "Olivia Dean", length: 196000, link: "3sur4BmjQt8", weight: 55 },
      { title: "ANIMAL", artist: "KATSEYE", length: 191000, link: "m7k9UMcHbr0", weight: 35 },
      { title: "Nicole Kidman", artist: "Adéla", length: 181000, link: "IXA6bQsVNjs", weight: 30 },
      { title: "oh yeah?", artist: "Steve Lacy", length: 169000, link: "yGHEis32s2Y", weight: 30 },
      { title: "Cruel Summer", artist: "Taylor Swift", length: 179000, link: "ic8j13piAhQ", weight: 10 },
      { title: "positions", artist: "Ariana Grande", length: 178000, link: "tcYodQoapMg", weight: 5 },
      { title: "we can't be friends (wait for your love)", artist: "Ariana Grande", length: 177000, link: "UdRAXWNvjzE", weight: 7 },
      { title: "drivers license", artist: "Olivia Rodrigo", length: 242000, link: "2PRvp-mP_q0", weight: 10 },
      { title: "august", artist: "Taylor Swift", length: 264000, link: "nn_0zPAfyo8", weight: 10 },
      { title: "we fell in love in october", artist: "girl in red", length: 187000, link: "iggmiF7DNoM", weight: 7 },
      { title: "Midnight Sun", artist: "Zara Larsson", length: 187000, link: "uvY8fdgezLQ", weight: 25 },
      { title: "drop dead", artist: "Olivia Rodrigo", length: 224000, link: "t_OyQhiqXgA", weight: 35 },
      { title: "the cure", artist: "Olivia Rodrigo", length: 314000, link: "B402rKl4bUg", weight: 7 },
      { title: "maggots for brains", artist: "Olivia Rodrigo", length: 240000, link: "lwiQSOaI_XE", weight: 15 },
      { title: "u + me = <3", artist: "Olivia Rodrigo", length: 247000, link: "p-YnaSsGsPU", weight: 15 },
      { title: "Risk It All", artist: "Bruno Mars", length: 210000, link: "lY5V4hSLWY8", weight: 20 },
      { title: "Ain't In LA", artist: "Adéla", length: 185000, link: "K0CLc_zOWYc", weight: 35 },
      { title: "no tears left to cry", artist: "Ariana Grande", length: 238000, link: "ffxKSjUwKdU", weight: 5 },
      { title: "Delicate", artist: "Taylor Swift", length: 234000, link: "tCXGJQYZ9JA", weight: 5 },
      { title: "obsessed", artist: "Olivia Rodrigo", length: 184000, link: "QXcjPySjdJU", weight: 0.5 },
      { title: "Anti-Hero", artist: "Taylor Swift", length: 204000, link: "XqN2qFvY64U", weight: 0.6 },
      { title: "I Can Do It With A Broken Heart", artist: "Taylor Swift", length: 222000, link: "i8_w_m6HLJ0", weight: 0.4 },
      { title: "7 rings", artist: "Ariana Grande", length: 184000, link: "QYh6mYIJG2Y", weight: 0.5 },
      { title: "Into You", artist: "Ariana Grande", length: 254000, link: "1ekZEVeXwek", weight: 2 },
      { title: "Opalite", artist: "Taylor Swift", length: 238000, link: "3PJC6uPIekc", weight: 15 },
      { title: "Flower In A Hurricane", artist: "Tame Impala, SZA, King Gizzard & The Lizard Wizard", length: 228000, link: "HFZepe6p5m2xrc0i", weight: 10 },
      
      { title: "All I Want For Christmas Is You", artist: "Mariah Carey", length: 242000, link: "aAkMkVFwAoo", weight: 20, special:"holiday"},
      { title: "Christmas Tree Farm", artist: "Taylor Swift", length: 227000, link: "Ozk8xq0Lp1g", weight: 7, special:"holiday"},
      { title: "Snowman", artist: "Sia", length: 172000, link: "gset79KMmt0", weight: 10, special:"holiday"},
      { title: "Santa Tell Me", artist: "Ariana Grande", length: 339000, link: "nlR0MkrRklg", weight: 15, special:"holiday"},
      { title: "Last Christmas", artist: "Wham!", length: 278000, link: "E8gmARGvPlI", weight: 10, special:"holiday"},
      { title: "Underneath the Tree", artist: "Kelly Clarkson", length: 230000, link: "YfF10ow4YEo", weight: 10, special:"holiday"},
      { title: "Rockin' Around The Christmas Tree", artist: "Brenda Lee", length: 128000, link: "TFsZy9t-qDc", weight: 7, special:"holiday"},
      { title: "take me home (4 christmas)", artist: "Olivia Rodrigo", length: 177000, link: "nE_znSndRuQ", weight: 4, special:"holiday"},
      { title: "santa doesn't know you like i do", artist: "Sabrina Carpenter", length: 189000, link: "N3fknVEmefA", weight: 4, special:"holiday"},
    ]  
  },
  S1FW: {
    frequency: 96.3,
    reach: 700,
    songs: [
      { title: "Choosin’ Texas", artist: "Ella Langley", length: 233000, link: "3s1sZbW7Rt8", weight: 8, special:"AC" }, // AC 
      { title: "Girls Like You", artist: "Maroon 5", length: 216000, link: "ULFXeCsiXUQ", weight: 7, special:"AC" }, // AC
      { title: "Thnks fr th Mmrs", artist: "Fall Out Boy", length: 204000, link: "j7aQDJLjiD4", weight: 7, special:"AC" }, // AC
      { title: "Iris", artist: "Goo Goo Dolls", length: 290000, link: "Dy_eP-mqWow", weight: 6, special:"AC" }, // AC
      { title: "Head Over Feet", artist: "Alanis Morissette", length: 266000, link: "IqVnCj8kuyA", weight: 6, special:"AC" }, // AC
      { title: "Self Esteem", artist: "The Offspring", length: 258000, link: "7ifeDVAE_Zg", weight: 6, special:"AC" }, // AC
      { title: "Breakaway", artist: "Kelly Clarkson", length: 238000, link: "r2QyLA5w3ps", weight: 7, special:"AC" }, // AC
      { title: "Cruel Summer", artist: "Taylor Swift", length: 179000, link: "aC9HkZW2hZk", weight: 6, special:"AC" }, // AC
      { title: "Breathe", artist: "Faith Hill", length: 251000, link: "Mkdo45Y3Hg0", weight: 5, special:"AC" }, // AC
      { title: "Breaking the Habit", artist: "Linkin Park", length: 197000, link: "RwTwd5tAq1U", weight: 6, special:"AC" }, // AC
      { title: "Blinding Lights", artist: "The Weeknd", length: 202000, link: "J7p4bzqLvCw", weight: 8 }, // NW
      { title: "Rio (US Remix)", artist: "Duran Duran", length: 326000, link: "fhJ3PftkIDw", weight: 6 }, // NW
      { title: "Shut Up And Drive", artist: "Rihanna", length: 213000, link: "W-dVPdwVetU", weight: 4 }, // NW
      { title: "Time After Time", artist: "Cyndi Lauper", length: 242000, link: "7wBgcalM4c4", weight: 7 }, // NW
      { title: "Shout", artist: "Tears For Fears", length: 393000, link: "ldAp-mZqAro", weight: 4 }, // NW
      { title: "Don’t You (Forget About Me)", artist: "Simple Minds", length: 261000, link: "Ly61QG9yWOc", weight: 6, special:"NW" }, // NW
      { title: "I Ran (So Far Away)", artist: "A Flock of Seagulls", length: 222000, link: "eIAfNNfaKQ0", weight: 7 }, // NW
      { title: "Tainted Love", artist: "Soft Cell", length: 241000, link: "HnLeHfNiEn0", weight: 6 }, // NW
      { title: "Rebel Yell", artist: "Billy Idol", length: 289000, link: "seHlHzYpWBU", weight: 7 }, // NW
      { title: "White Wedding", artist: "Billy Idol", length: 253000, link: "o5oTrvdNoP4", weight: 6 }, // NW

      
      { title: "All I Want for Christmas Is You", artist: "Mariah Carey", length: 242000, link: "fRyhqobl0sk", weight: 8, special:"holiday" }, // CM
      { title: "Underneath the Tree", artist: "Kelly Clarkson", length: 230000, link: "thqw3zeTMII", weight: 8, special:"holiday" }, // CM
      { title: "(There’s No Place Like) Home for the Holidays", artist: "Perry Como", length: 172000, link: "cYSczTW_jH4", weight: 6, special:"holiday" }, // CM
      { title: "It’s the Most Wonderful Time of the Year", artist: "Andy Williams", length: 152000, link: "9JQU_3Mx6xY", weight: 7, special:"holiday" }, // CM
      { title: "Sleigh Ride", artist: "Amy Grant", length: 215000, link: "Z_QBbCnOuf0", weight: 7, special:"holiday"}, // CM
      { title: "Happy Holiday / The Holiday Season", artist: "Andy Williams", length: 157000, link: "Bx2YoHZml8I", weight: 7, special:"holiday"}, // CM
      { title: "A Holly Jolly Christmas", artist: "Burl Ives", length: 136000, link: "P_dI6fVZwd0", weight: 7, special:"holiday"}, // CM
      { title: "Do You Hear What I Hear?", artist: "Bing Crosby", length: 166000, link: "FhTnDaEmA5k", weight: 6, special:"holiday"}, // CM
      { title: "Wonderful Christmastime", artist: "Paul McCartney", length: 228000, link: "2TfWo3GsIII", weight: 6, special:"holiday"}, // CM
      { title: "Happy Xmas (War Is Over)", artist: "John Lennon", length: 216000, link: "flA5ndOyZbI", weight: 7, special:"holiday"}, // CM
      { title: "Someday At Christmas", artist: "Stevie Wonder", length: 169000, link: "zvPb0DVveHU", weight: 6, special:"holiday"}, // CM
      { title: "Rockin’ Around The Christmas Tree", artist: "Brenda Lee", length: 127000, link: "O1x-hOOrl5E", weight: 7, special:"holiday"}, // CM
      { title: "The First Noel", artist: "Carrie Underwood", length: 269000, link: "iJfjZeiRi3g", weight: 6, special:"holiday"}, // CM
      { title: "O Holy Night", artist: "Josh Groban", length: 289000, link: "8Uh6X7WB5UE", weight: 6, special:"holiday"}, // CM
      { title: "Hark! The Herald Angels Sing", artist: "Amy Grant", length: 176000, link: "XwcrpDY5rXY", weight: 6, special:"holiday"}, // CM
      { title: "Here Comes Santa Claus (Down Santa Claus Lane)", artist: "Gene Autry", length: 150000, link: "iPi9PSU589k", weight: 7, special:"holiday"}, // CM
      { title: "I Want a Hippopotamus for Christmas (Hippo the Hero)", artist: "Gayla Peevey", length: 156000, link: "faZZ8GWxifw", weight: 6, special:"holiday"}, // CM
      { title: "Joy To The World", artist: "for KING & COUNTRY", length: 236000, link: "2PCC94HC_ag", weight: 7, special:"holiday"}, // CM
      { title: "God Rest Ye Merry Gentlemen", artist: "MercyMe", length: 212000, link: "Upk-WqDX-Fw", weight: 7, special:"holiday"}, // CM
      { title: "Silver Bells", artist: "Jeremy Rosado & Riley Clemmons", length: 195000, link: "hBcjYyJTWXY", weight: 7, special:"holiday"}, // CM
      { title: "O Come, O Come, Emmanuel", artist: "Sovereign Grace Music", length: 297000, link: "-5ULGRTG6A8", weight: 6, special:"holiday"}, // CM
      { title: "Do They Know It’s Christmas?", artist: "Band Aid", length: 223000, link: "XsCbFpn7fDo", weight: 7, special:"holiday"}, // CM
      { title: "Christmas Canon", artist: "Trans-Siberian Orchestra", length: 260000, link: "LgT7MEWMKOk", weight: 7, special:"holiday"}, // CM
      { title: "Little Saint Nick", artist: "The Beach Boys", length: 131000, link: "5dyXN74aZGQ", weight: 7, special:"holiday"}, // CM
      { title: "My Favorite Things", artist: "The Supremes", length: 173000, link: "zC54waT6ccQ", weight: 7, special:"holiday"}, // CM
      { title: "It’s Beginning To Look Like Christmas", artist: "Bing Crosby", length: 167000, link: "d82Xzey-4B4", weight: 7, special:"holiday"}, // CM
      { title: "Winter Wonderland", artist: "Bing Crosby", length: 145000, link: "ngJPlhrd_Iw", weight: 7, special:"holiday"}, // CM
      { title: "White Christmas", artist: "The Drifters", length: 159000, link: "bQ6LIS6m8qE", weight: 7, special:"holiday"}, // CM
      { title: "Have Yourself A Merry Little Christmas", artist: "Frank Sinatra", length: 207000, link: "pvA7-EjaSPI", weight: 6, special:"holiday"}, // CM
      { title: "Santa Tell Me", artist: "Ariana Grande", length: 205000, link: "2TEAh5SHZGs", weight: 7, special:"holiday"}, // CM
      { title: "Jingle Bell Rock", artist: "Bobby Helms", length: 131000, link: "Z0ajuTaHBtM", weight: 7, special:"holiday"}, // CM
      { title: "Last Christmas", artist: "Wham!", length: 263000, link: "GJvGf_ifiKw", weight: 8, special:"holiday"}, // CM
      { title: "Feliz Navidad", artist: "José Feliciano", length: 184000, link: "VAkhdcmbmEc", weight: 7, special:"holiday"}, // CM
      { title: "Christmas (Baby Please Come Home)", artist: "Darlene Love", length: 167000, link: "by-6gww-DHE", weight: 7, special:"holiday"}, // CM
      { title: "Believe", artist: "Josh Groban", length: 259000, link: "3Avycrez66o", weight: 7, special:"holiday"}, // CM
      { title: "Frosty The Snowman", artist: "Kimberly Locke", length: 148000, link: "4ydgcgI1FpI", weight: 7, special:"holiday"}, // CM
      { title: "Christmas Hits Different", artist: "TobyMac & Tasha Layton", length: 209000, link: "DubggyNmioQ", weight: 7, special:"holiday"}, // CM
      { title: "There Is No Christmas Like a Home Christmas", artist: "Perry Como", length: 168000, link: "ljE62n4Iug4", weight: 6, special:"holiday"}, // CM
    ]  
  },
  S1CF: {
    frequency: 101.2,
    reach: 10000,
    songs: [
      { title: "Sensational ", artist: "Chris Brown ft Davido & Lojay", length: 231000, link: "3nqJOc24xjM", weight: 1 },
      { title: "Ojuelegba", artist: "Wizkid ft Drake & Skepta", length: 271000, link: "0xMKf5BiodM", weight: 1},
      { title: "Van Cleef Pt 3", artist: "Manlie Donn", length: 226000, link: "T0hN9NqgIWk", weight: 1},
      { title: "Money Walk", artist: "Skippa", length: 161000, link: "Ybknpf8hqpY", weight: 1},
      { title: "NOKIA", artist: "PARTYNEXTDOOR & DRAKE", length: 241000, link: "rQbyl-p4l_A", weight: 1 },
    ]  
  },
  S1JR: {
    frequency: 100.7,
    reach: 10000,
    songs: [
      { title: "Kryptonite", artist: "3 Doors Down", length: 234000, link: "UjWZGLi-1jM", weight: 7 }, // RK 
      { title: "When I'm Gone", artist: "3 Doors Down", length: 261000, link: "Gt4xZnBBOHQ", weight: 6 }, // RK 
      { title: "Hanging By A Moment", artist: "Lifehouse", length: 217000, link: "NPgN0j6fm0w", weight: 7 }, // RK 
      { title: "You And Me", artist: "Lifehouse", length: 196000, link: "8UiVtsVOERI", weight: 5 }, // RK 
      { title: "Blind", artist: "Lifehouse", length: 301000, link: "cFBpyPTf1pE", weight: 5 }, // RK 
      { title: "You Found Me", artist: "The Fray", length: 242000, link: "_tdWkuyFI6c", weight: 6 }, // RK 
      { title: "How to Save a Life", artist: "The Fray", length: 263000, link: "ae7AACP1-R0", weight: 7 }, // RK
      { title: "Home", artist: "Daughtry", length: 256000, link: "GIunAvwXOi8", weight: 6 }, // RK
      { title: "Plowed", artist: "Sponge", length: 198000, link: "OGKRr0NmgFM", weight: 6 }, // RK
      { title: "Inside Out", artist: "Eve 6", length: 220000, link: "WkcQt-1j-SE", weight: 6 }, // RK
      { title: "Dirty Little Secret", artist: "The All-American Rejects", length: 194000, link: "CBQsLKcLeUU", weight: 7 }, // RK
      { title: "Animal I Have Become", artist: "Three Days Grace", length: 232000, link: "ysho2xTWUYo", weight: 7 }, // RK
      { title: "Never Too Late", artist: "Three Days Grace", length: 210000, link: "SRbA_JzFKuA", weight: 2 }, // RK
      { title: "Everlong", artist: "Foo Fighters", length: 251000, link: "AxuTd9rwEHQ", weight: 7 }, // RK
      { title: "Bitter Sweet Symphony", artist: "The Verve", length: 358000, link: "JnRw8bXVbPI", weight: 6 }, // RK
      { title: "Mr. Brightside", artist: "The Killers", length: 223000, link: "m2zUrruKjDQ", weight: 7 }, // RK
      { title: "Somebody Told Me", artist: "The Killers", length: 198000, link: "liRMxUT8A2c", weight: 6 }, // RK
      { title: "Higher", artist: "Creed", length: 317000, link: "FLTx18QMXmE", weight: 7 }, // RK
      { title: "One Last Breath", artist: "Creed", length: 239000, link: "qcX9HNIHwkg", weight: 5 }, // RK
      { title: "Slide", artist: "Goo Goo Dolls", length: 213000, link: "KXRKoM0misA", weight: 6 }, // RK
      { title: "Iris", artist: "Goo Goo Dolls", length: 290000, link: "Dy_eP-mqWow", weight: 7 }, // RK
      { title: "Here Is Gone", artist: "Goo Goo Dolls", length: 239000, link: "BLfVK4NAUXg", weight: 6 }, // RK
      { title: "Nothing Else Matters", artist: "Metallica", length: 389000, link: "pTYIf2pkxzQ", weight: 4 }, // RK
      { title: "Enter Sandman", artist: "Metallica", length: 332000, link: "CHIWNDAwTqQ", weight: 6 }, // RK
      { title: "Uprising", artist: "Muse", length: 305000, link: "Y4R6k8_iIkE", weight: 6 }, // RK
      { title: "Resistance", artist: "Muse", length: 347000, link: "ywpJACWd0dA", weight: 5 }, // RK
      { title: "United States of Eurasia (+Collateral Damage)", artist: "Muse", length: 347000, link: "RaTPw8M0NbM", weight: 2 }, // RK
      { title: "Sk8er Boi", artist: "Avril Lavigne", length: 205000, link: "UYocLBXr7hQ", weight: 8 }, // RK
      { title: "Complicated", artist: "Avril Lavigne", length: 245000, link: "DTtb9rt1tnk", weight: 7 }, // RK
      { title: "Girlfriend", artist: "Avril Lavigne", length: 218000, link: "g0TiuFwX0r8", weight: 6 }, // RK
      { title: "When You're Gone", artist: "Avril Lavigne", length: 241000, link: "9ep1pjnt2nI", weight: 6 }, // RK
      { title: "Head Over Feet", artist: "Alanis Morissette", length: 266000, link: "IqVnCj8kuyA", weight: 7 }, // RK
      { title: "You Learn", artist: "Alanis Morissette", length: 240000, link: "vZPJYEAf4Mg", weight: 6 }, // RK
      { title: "Ironic", artist: "Alanis Morissette", length: 226000, link: "AakBK5leleE", weight: 6 }, // RK
      { title: "Hand in My Pocket", artist: "Alanis Morissette", length: 222000, link: "jXd6_D6SBwk", weight: 5 }, // RK
      { title: "You Oughta Know", artist: "Alanis Morissette", length: 250000, link: "iWFE1pekWyI", weight: 5 }, // RK
      { title: "my way", artist: "Olivia Rodrigo", length: 181000, link: "9YMJ-U1dR04", weight: 7 }, // RK
      { title: "Behind These Hazel Eyes", artist: "Kelly Clarkson", length: 199000, link: "J2wYJERAN3Q", weight: 7 }, // RK
      { title: "Since U Been Gone", artist: "Kelly Clarkson", length: 189000, link: "p0BiGek2bKA", weight: 7 }, // RK
      { title: "Walk Away", artist: "Kelly Clarkson", length: 190000, link: "3553TFmkb4A", weight: 6 }, // RK
      { title: "Self Esteem", artist: "The Offspring", length: 258000, link: "7ifeDVAE_Zg", weight: 6 }, // RK
      { title: "Gone Away", artist: "The Offspring", length: 269000, link: "-I-j-ehNUlo", weight: 6 },
      { title: "The Kids Aren't Alright", artist: "The Offspring", length: 181000, link: "-uQi0vJK9lk", weight: 6 },
      { title: "You're Gonna Go Far, Kid", artist: "The Offspring", length: 178000, link: "weqK155M_4o", weight: 6 },
      { title: "That's What You Get", artist: "Paramore", length: 221000, link: "aVbdEnIolPo", weight: 7 },
      { title: "Decode", artist: "Paramore", length: 262000, link: "U0ttaF2fRPc", weight: 6 },
      { title: "Dare You to Move", artist: "Switchfoot", length: 250000, link: "9VcI-t8rb8c", weight: 5 },
      { title: "Meant to Live", artist: "Switchfoot", length: 202000, link: "brj4BGkbOUw", weight: 7 },
      { title: "Thnks fr th Mmrs", artist: "Fall Out Boy", length: 204000, link: "j7aQDJLjiD4", weight: 8 },
      { title: "This Ain't A Scene, It's An Arms Race", artist: "Fall Out Boy", length: 213000, link: "Qw1Vg0kesgg", weight: 6 },
      { title: "Don't You Know Who I Think I Am?", artist: "Fall Out Boy", length: 172000, link: "9tIy6VveGMg", weight: 5 },
      { title: "Dance, Dance", artist: "Fall Out Boy", length: 181000, link: "P43XYXqJJlU", weight: 7 },
      { title: "Sugar, We're Goin Down", artist: "Fall Out Boy", length: 230000, link: "_2eTNxPxXRc", weight: 6 },
      { title: "Centuries", artist: "Fall Out Boy", length: 229000, link: "dfk6i41GCNo", weight: 7 },
      { title: "Monster", artist: "Skillet", length: 179000, link: "h6863vjJ9Ds", weight: 6 },
      { title: "Hero", artist: "Skillet", length: 187000, link: "EDNZ2zubuKg", weight: 7 },
      { title: "Feel Invincible", artist: "Skillet", length: 230000, link: "0m7puo2uBzA", weight: 8 },
      { title: "Smells Like Teen Spirit", artist: "Nirvana", length: 302000, link: "JirXTmnItd4", weight: 7 },
      { title: "Come As You Are", artist: "Nirvana", length: 220000, link: "W2QeQ9ZufAk", weight: 6 },
      { title: "Just A Girl", artist: "No Doubt", length: 210000, link: "liSwJDJtmPw", weight: 6 },
      { title: "Flagpole Sitta", artist: "Harvey Danger", length: 218000, link: "sVt1Dy_LblQ", weight: 6 },
      { title: "Zombie", artist: "The Cranberries", length: 308000, link: "lSDfCdycdvk", weight: 7 },
      { title: "Linger", artist: "The Cranberries", length: 275000, link: "PXDlU0YDQ6U", weight: 6 },
      { title: "Dreams", artist: "The Cranberries", length: 272000, link: "SezuFrHm8f0", weight: 7 },
      { title: "Torn", artist: "Natalie Imbruglia", length: 245000, link: "rIGAt5yvfmw", weight: 6 },
      { title: "Eagleheart", artist: "Stratovarius", length: 231000, link: "UwaMFFsaCeI", weight: 5 },
      { title: "Through The Fire And Flames", artist: "DragonForce", length: 440000, link: "DZyYapMZSec", weight: 4 },
      { title: "Holiday", artist: "Green Day", length: 234000, link: "KIxU5caGD6c", weight: 7 },
      { title: "Boulevard of Broken Dreams", artist: "Green Day", length: 262000, link: "FPrHuDvXEBw", weight: 8 },
      { title: "Basket Case", artist: "Green Day", length: 182000, link: "gS86jipcKzw", weight: 5 },
      { title: "When I Come Around", artist: "Green Day", length: 178000, link: "iKBJlxnlIXE", weight: 6 },
      { title: "Welcome to the Black Parade", artist: "My Chemical Romance", length: 312000, link: "v_uncMEJkBc", weight: 4 },
      { title: "aromatherapy", artist: "CHILIØ", length: 179000, link: "glq2R_Kfbo0", weight: 6 },
      { title: "In the End", artist: "Linkin Park", length: 217000, link: "BLZWkjBXfN8", weight: 7 },
      { title: "What I've Done", artist: "Linkin Park", length: 206000, link: "qu0k38VMaV4", weight: 6 },
      { title: "Breaking the Habit", artist: "Linkin Park", length: 197000, link: "_e7bqZGPyFI", weight: 6 },
      { title: "Faint", artist: "Linkin Park", length: 163000, link: "vwxDtaDBP_I", weight: 7 },
      { title: "Somewhere I Belong", artist: "Linkin Park", length: 214000, link: "-YQ8IbVIwPM", weight: 6 },
      { title: "Numb", artist: "Linkin Park", length: 188000, link: "Q7cQU86CDB0", weight: 6 },
      { title: "Cannibal", artist: "Silversun Pickups", length: 225000, link: "VRysBHiJYbw", weight: 6 },
      { title: "Lazy Eye", artist: "Silversun Pickups", length: 355000, link: "_farsI18j3I", weight: 5 },
      { title: "Substitution", artist: "Silversun Pickups", length: 282000, link: "6xJI2l6wJcI", weight: 7 },
      { title: "The Royal We", artist: "Silversun Pickups", length: 288000, link: "EFzfayLMWHo", weight: 6 },
      { title: "Panic Switch", artist: "Silversun Pickups", length: 344000, link: "n51TbR0y2YM", weight: 5 },
      { title: "Underdog", artist: "Kasabian", length: 278000, link: "iNgPJRDWT5g", weight: 7 },
      { title: "Go With The Flow", artist: "Queens Of The Stone Age", length: 182000, link: "ZkRtdXSSuC0", weight: 7 },
    ]  
  },
  S1AZ: {
    frequency: 99.7,
    reach: 2000,
    songs: [
      { title: "Misery Business", artist: "Paramore", length: 211000, link: "1VPotzhpAGE", weight: 5 },
      { title: "The Only Exception", artist: "Paramore", length: 267000, link: "G5vz7UcDm-g", weight: 6 }, // annoying link
      { title: "Brick By Boring Brick", artist: "Paramore", length: 262000, link: "A63VwWz1ij0", weight: 4 },
      { title: "All I Wanted", artist: "Paramore", length: 225000, link: "W7nmB20qJv4", weight: 5 },
      { title: "Still Into You", artist: "Paramore", length: 220000, link: "OblL026SvD4", weight: 5 },
      { title: "Ain't It Fun", artist: "Paramore", length: 227000, link: "EFEmTsfFL5A", weight: 5 },
      { title: "Hard Times", artist: "Paramore", length: 198000, link: "AEB6ibtdPZc", weight: 5 },
      { title: "Pool", artist: "Paramore", length: 229000, link: "3m8ElO9Y50Y", weight: 4 },
      { title: "This Is Why", artist: "Paramore", length: 237000, link: "xIYJ7VaSxYY", weight: 5 },
      { title: "good 4 u", artist: "Olivia Rodrigo", length: 178000, link: "aeDdS9aIpck", weight: 5 },
      { title: "brutal", artist: "Olivia Rodrigo", length: 144000, link: "hM2U8cb8lhI", weight: 6 },
      { title: "ballad of a homeschooled girl", artist: "Olivia Rodrigo", length: 203000, link: "obSpLSnJ-wI", weight: 4 },
      { title: "love is embarrassing", artist: "Olivia Rodrigo", length: 154000, link: "AXi213cWgYM", weight: 4 },
      { title: "State Of Grace", artist: "Taylor Swift", length: 299000, link: "QQsgJJ_CzBc", weight: 5 },
      { title: "Red", artist: "Taylor Swift", length: 220000, link: "R_rUYuFtNO4", weight: 4 },
      { title: "Purple Rain", artist: "Prince", length: 525000, link: "iSBVeZrDfGY", weight: 5 },
      { title: "Bohemian Rhapsody", artist: "Queen", length: 360000, link: "fJ9rUzIMcZQ", weight: 4 },
      { title: "Don't Stop Me Now", artist: "Queen", length: 215000, link: "HgzGwKwLmgM", weight: 4 },
      { title: "Another One Bites the Dust", artist: "Queen", length: 219000, link: "rY0WxgSXdEE", weight: 4 },
      { title: "Dancing Queen", artist: "ABBA", length: 233000, link: "xFrGuyw1V8s", weight: 5 },
      { title: "Gimme! Gimme! Gimme!", artist: "ABBA", length: 197000, link: "XEjLoHdbVeE", weight: 4 },
      { title: "Lay All Your Love On Me", artist: "ABBA", length: 281000, link: "ulZQTrV8QlQ", weight: 5 },
      { title: "Happy Nation", artist: "Ace of Base", length: 212000, link: "HWjCStB6k4o", weight: 3 },
      { title: "Stairway To Heaven", artist: "Led Zeppelin", length: 483000, link: "QkF3oxziUI4", weight: 4 },
      { title: "Smells Like Teen Spirit", artist: "Nirvana", length: 279000, link: "hTWKbfoikeg", weight: 4 },
      { title: "Royals", artist: "Lorde", length: 201000, link: "nlcIKh6sBtc", weight: 5 },
      { title: "7 Years", artist: "Lukas Graham", length: 240000, link: "LHCob76kigA", weight: 5 },
      { title: "Someone You Loved", artist: "Lewis Capaldi", length: 186000, link: "zABLecsR5UE", weight: 5 },
      { title: "Blinding Lights", artist: "The Weeknd", length: 204000, link: "fHI8X4OXluQ", weight: 5 },
      { title: "Save Your Tears", artist: "The Weeknd, Ariana Grande", length: 206000, link: "LIIDh-qI9oI", weight: 6 },
      { title: "The Way", artist: "Ariana Grande, Mac Miller", length: 232000, link: "_sV0S8qWSy0", weight: 4 },
      { title: "Tattooed Heart", artist: "Ariana Grande", length: 195000, link: "H6DeIBK0yuc", weight: 4 },
      { title: "Honeymoon Avenue", artist: "Ariana Grande", length: 340000, link: "_tJM74eZy04", weight: 5 },
      { title: "positions", artist: "Ariana Grande", length: 173000, link: "xuOOAQoDKN0", weight: 6 },
      { title: "34+35", artist: "Ariana Grande", length: 174000, link: "lR5raZbD7fE", weight: 5 },
      { title: "thank u, next", artist: "Ariana Grande", length: 208000, link: "EEhZAHZQyf4", weight: 6 },
      { title: "7 rings", artist: "Ariana Grande", length: 180000, link: "M84fFXooS5w", weight: 5 },
      { title: "the boy is mine", artist: "Ariana Grande", length: 174000, link: "ZqCWXdZFc58", weight: 5 },
      { title: "Babydoll", artist: "Dominic Fike", length: 100000, link: "nb8CnIo_-_A", weight: 5 },
      { title: "Anti-Hero", artist: "Taylor Swift", length: 204000, link: "XqN2qFvY64U", weight: 5 },
      { title: "Cruel Summer", artist: "Taylor Swift", length: 180000, link: "ic8j13piAhQ", weight: 6 },
      { title: "Blank Space", artist: "Taylor Swift", length: 273000, link: "e-ORhEE9VVg", weight: 7 },
      { title: "The Fate of Ophelia", artist: "Taylor Swift", length: 230000, link: "rbmdfEQODOw", weight: 7 },
      { title: "Rolling in the Deep", artist: "Adele", length: 234000, link: "rYEDA3JcQqw", weight: 5 },
      { title: "Send My Love (To Your New Lover)", artist: "Adele", length: 225000, link: "fk4BbF7B29w", weight: 5 },
      { title: "Call Me Maybe", artist: "Carly Rae Jepsen", length: 200000, link: "fWNaR-rxAic", weight: 5 },
      { title: "Delicate", artist: "Taylor Swift", length: 235000, link: "tCXGJQYZ9JA", weight: 5 },
      { title: "breathin", artist: "Ariana Grande", length: 203000, link: "kN0iD0pI3o0", weight: 5 },
      { title: "God is a woman", artist: "Ariana Grande", length: 206000, link: "RQTgJRwMdKQ", weight: 5 },
      { title: "Firework", artist: "Katy Perry", length: 234000, link: "QGJuMBdaqIw", weight: 5 },
      { title: "Roar", artist: "Katy Perry", length: 270000, link: "CevxZvSJLk8", weight: 5 },
      { title: "Teenage Dream", artist: "Katy Perry", length: 230000, link: "98WtmW-lfeE", weight: 5 },
      { title: "Into You", artist: "Ariana Grande", length: 245000, link: "GB2aPHTDaqU", weight: 7 },
      { title: "Dangerous Woman", artist: "Ariana Grande", length: 236000, link: "TFrMDGfW_Sg", weight: 5 },
      { title: "Side To Side", artist: "Ariana Grande, Nicki Minaj", length: 227000, link: "h0JrKnBE3nI", weight: 6 },
      { title: "Say So", artist: "Doja Cat", length: 236000, link: "pok8H_KF1FA", weight: 7 },
      { title: "Don't Start Now", artist: "Dua Lipa", length: 182000, link: "oygrmJFKYZY", weight: 7 },
      { title: "Houdini", artist: "Dua Lipa", length: 189000, link: "suAR1PYFNYA", weight: 7 },
      { title: "Paint The Town Red", artist: "Doja Cat", length: 296000, link: "m4_9TFeMfJE", weight: 6 },
      { title: "DANCE...", artist: "Slayyyter", length: 288000, link: "0W-N1DqpmiM", weight: 7 },
      { title: "i think he's got a girl", artist: "Slayyyter", length: 217000, link: "fPA28AfG-JY", weight: 5 },
      { title: "brand new chanel$", artist: "Slayyyter", length: 240000, link: "oQfWa3WQXqg", weight: 8 },
      { title: "hey boyyy", artist: "Slayyyter", length: 280000, link: "CY_mohRjzqM", weight: 5 },
    ]  
  },
};

const mb32=s=>{let a=0;for(let c of s)a=Math.imul(31,a)+c.charCodeAt(0)|0;return t=>(a=a+1831565813|0,t=Math.imul(a^a>>>15,1|a),t=t+Math.imul(t^t>>>7,61|t)^t,(t^t>>>14)>>>0)/2**32};

function getBlockStart(timestamp) {
    return Math.floor(timestamp / 21600000) * 21600000;
}

function selectWeightedSong(songs, random) {
    let totalWeight = 0;
    for (const song of songs) {
        totalWeight += song.weight;
    }
    const randomNum = random() * totalWeight;
    let currentWeight = 0;

    for (const song of songs) {
        currentWeight += song.weight;

        if (randomNum < currentWeight) {
            return song;
        }
    }
}


function calculateWeight(song, simulatedTime, blockPlaylist) {
    const baseWeight = song.weight;
    const repeatCooldown = 7200000; // 2 hours
    const previousPlays = blockPlaylist.filter(played => played.title === song.title);
    const lastPlayed = previousPlays.length > 0 ? previousPlays[previousPlays.length - 1] : null;

    let recencyMultiplier = 1;

    if (lastPlayed) {
        const timeSinceLastPlay = simulatedTime - lastPlayed.startTime;

        if (timeSinceLastPlay < repeatCooldown) {
            recencyMultiplier = Math.max(0.02,timeSinceLastPlay / repeatCooldown);
        }
    }
  
    let holidayCoefficient = 1;

    let christmasYear = new Date(simulatedTime).getUTCFullYear();
    let christmas = Date.UTC(christmasYear, 11, 25);
    
    if (simulatedTime > christmas) {
        christmasYear++;
        christmas = Date.UTC(christmasYear, 11, 25);
    }
    
    const seasonStart = Date.UTC(christmasYear, 10, 10);
    
    holidayCoefficient = Math.max(0,Math.min(1,(simulatedTime - seasonStart) / (christmas - seasonStart))) * 15;

    let hour = new Date(simulatedTime).getUTCHours();
    let isNight = hour >= 1 && hour < 11;
    let ACmultiplier = song?.special === "AC" && (isNight) ? 0 : 1;
  
    return song?.special === "holiday" ? baseWeight * recencyMultiplier * holidayCoefficient * ACmultiplier : baseWeight * recencyMultiplier * ACmultiplier
}


function getListFromBlock(station, block) {
  // Block: The beginning of the 6 hour block in Unix milliseconds seconds
  const seed = `${station.frequency}-${block}`
  const applicableWindow = 21480000; // 5:58 hours
  const blockPlaylist = [];
  const random = mb32(seed)
  let simulatedTime = block; // The time elapsed as we reconstruct the sequence beginning at block in Unix milliseconds

  while (simulatedTime < (block+applicableWindow)) {
    const remaining = block+applicableWindow-simulatedTime; // How much more time playtime is left in the block
    const eligibleSongs = station.songs.filter(song => song.length <= remaining);
    if (eligibleSongs.length === 0) break;
    const weightedSongs = eligibleSongs.map(song => ({...song, weight: calculateWeight(song, simulatedTime, blockPlaylist)}));
    const song = selectWeightedSong(weightedSongs, random);
    if (!song) break;
    blockPlaylist.push({...song, startTime: simulatedTime, endTime: simulatedTime+song.length});
    simulatedTime += song.length;
  }
  const tally = Object.values(blockPlaylist.reduce((acc, song) => {
    const key = `${song.title}-${song.artist}`;
    if (!acc[key]) {
      acc[key] = { ...song, plays: 0 };
    }
    acc[key].plays++;
    return acc;
    }, {})
  ).sort((a, b) => b.plays - a.plays);
  
  console.log(tally);
  return blockPlaylist;
}

function getCurrentState(station, time = Date.now()) {
  const block = getBlockStart(time);
  const playlist = getListFromBlock(station, block)
  const currentSong = playlist.find(song => time >= song.startTime && time < song.endTime);
  if (!currentSong) {
    return {
      song: null,
      timestamp: null
    };
  }
  return {
    song: currentSong,
    timestamp: time - currentSong.startTime
  };
}

function getWeeklyAirplay(stations, weekStart, history = []) {
  const end = weekStart + 7*864e5, data = new Map(), key = s => s.id ?? [s.title,s.artist].map(v => v.normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"")).join("|");
  for (const [sid,st] of Object.entries(stations)) for (let b = Math.floor(weekStart/216e5)*216e5; b < end; b += 216e5) for (const s of getListFromBlock(st,b)) if (s.startTime >= weekStart && s.startTime < end) { const id = key(s), r = data.get(id) || {id,title:s.title.trim(),artist:s.artist,link:s.link,plays:0,stations:{}}; r.plays++; r.impressions = (r.impressions||0)+st.reach; r.stations[sid] = (r.stations[sid]||0)+1; data.set(id,r); }
  const prev = history.at(-1)||[], chart = [...data.values()].sort((a,b) => b.impressions-a.impressions).map((s,i) => { const p = prev.findIndex(x => x.id===s.id), old = p<0?null:prev[p], rank = i+1, ranks = history.map(h => h.findIndex(x => x.id===s.id)+1).filter(n => n>0); return {...s,rank,previousPosition:old?(old.rank??p+1):null,positionChange:old?(old.rank??p+1)-rank:null,playChange:s.plays-(old?.plays||0),newEntry:!old,weeksOnChart:1+ranks.length,peakPosition:Math.min(rank,...ranks)}; });
  return {chart,newEntries:chart.filter(s => s.newEntry),gainers:chart.filter(s => s.positionChange>0).sort((a,b) => b.positionChange-a.positionChange),drops:chart.filter(s => s.positionChange<0).sort((a,b) => a.positionChange-b.positionChange)};
}

//const history = []; // Load previous weekly charts here
//const report = getWeeklyAirplay(stations, Date.UTC(2026,10,9), history);
//console.table(report.chart);
//console.log("NEW ENTRIES:",report.newEntries,"GAINERS:",report.gainers,"DROPS:",report.drops);
//history.push(report.chart); // Save this for next week

export { getCurrentState, stations };
