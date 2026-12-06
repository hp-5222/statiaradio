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
  S1JY: {
    frequency: 98.9,
    reach: 2000,
    songs: [
      { title: "How Sweet the Sound", artist: "Citizen Way", length: 222000, link: "x5YTjTb3Zu4", weight: 6 },
      { title: "WaveWalker", artist: "Citizen Way", length: 194000, link: "GQgulvTwslI", weight: 6 },
      { title: "Evidence", artist: "Citizen Way", length: 180000, link: "sWtUb6mO1qg", weight: 6 },
      { title: "Echo", artist: "Elevation Worship (ft. Tauren Wells)", length: 227000, link: "VjW-1ND61EU", weight: 6 },
      { title: "See a Victory", artist: "Elevation Worship", length: 256000, link: "5fM5YEWu2TU", weight: 6 },  
      { title: "Do It Again", artist: "Elevation Worship", length: 246000, link: "f6yFZbgfsMg", weight: 5 },
      { title: "Same God", artist: "Elevation Worship", length: 265000, link: "SEeBkRGVoPs", weight: 5 },
      { title: "Like You Love Me", artist: "Tauren Wells", length: 211000, link: "9eAW4aPs0Mw", weight: 7 },
      { title: "God's Not Done with You", artist: "Tauren Wells", length: 196000, link: "BrDn8UrFUp0", weight: 6 },
      { title: "Hills and Valleys", artist: "Tauren Wells", length: 236000, link: "VRqw1YOmzCg", weight: 6 },
      { title: "When We Pray", artist: "Tauren Wells", length: 193000, link: "tYZVYemC1qo", weight: 6 },
      { title: "Until Grace", artist: "Tauren Wells", length: 217000, link: "I3G8My6PFy4", weight: 6 },
      { title: "Desesperado", artist: "Evan Craft", length: 173000, link: "oM8DVCudSsM", weight: 6 },
      { title: "Be Alright", artist: "Evan Craft", length: 275000, link: "I9zzhakacm0", weight: 5 },
      { title: "Every Good Thing", artist: "The Afters", length: 227000, link: "C_wBoGM4kho", weight: 6 },
      { title: "Light up the Sky", artist: "The Afters", length: 219000, link: "iIdfE1Nubt4", weight: 7 },
      { title: "There Is Power", artist: "Lincoln Brewster", length: 226000, link: "bzLAin-20fU", weight: 6 },
      { title: "Everlasting God", artist: "Lincoln Brewster", length: 288000, link: "TnyLSzdRhvE", weight: 6 },
      { title: "Made New", artist: "Lincoln Brewster", length: 203000, link: "ULokRYkmOMo", weight: 7 },
      { title: "I Refuse", artist: "Josh Wilson", length: 219000, link: "MB6WtFw9jtA", weight: 7 },
      { title: "That Was Then, This Is Now", artist: "Josh Wilson", length: 198000, link: "8sFEYEKcK3g", weight: 7 },
      { title: "Borrow", artist: "Josh Wilson", length: 237000, link: "GLVUhVmyihA", weight: 6 },
      { title: "Revolutionary", artist: "Josh Wilson", length: 183000, link: "l_a67qP0FII", weight: 6 },
      { title: "The Breakup Song", artist: "Francesca Battistelli", length: 205000, link: "4-leQgYrAPU", weight: 6 },
      { title: "I'm Letting Go", artist: "Francesca Battistelli", length: 174000, link: "MwBPRa6l-vE", weight: 7 },
      { title: "Unpredictable", artist: "Francesca Battistelli", length: 179000, link: "TQ_PMqoX4sM", weight: 5 },
      { title: "If We're Honest", artist: "Francesca Battistelli", length: 190000, link: "EiKHR2otrKs", weight: 6 },
      { title: "Angel By Your Side", artist: "Francesca Battistelli", length: 210000, link: "-2T6Km12jf8", weight: 6 },
      { title: "Just Be Held", artist: "Casting Crowns", length: 222000, link: "UkYeqLUYs1A", weight: 6 },
      { title: "God of All My Days", artist: "Casting Crowns", length: 302000, link: "sszk5uJqwBQ", weight: 6 },
      { title: "Only Jesus", artist: "Casting Crowns", length: 224000, link: "PLY-2QdFx4k", weight: 6 },
      { title: "Until The Whole World Hears", artist: "Casting Crowns", length: 304000, link: "hgM-4HYyHag", weight: 6 },
      { title: "Praise You In This Storm", artist: "Casting Crowns", length: 298000, link: "nBj9NLPa2cs", weight: 5 },
      { title: "Oh My Soul", artist: "Casting Crowns", length: 256000, link: "i1KXzb37shE", weight: 7 },
      { title: "Who Am I", artist: "Casting Crowns", length: 336000, link: "-XHXUqXV34w", weight: 5 },
      { title: "Nobody", artist: "Casting Crowns (ft. Matthew West)", length: 207000, link: "_qwTGAGRKtE", weight: 6 },
      { title: "My Own Worst Enemy", artist: "Casting Crowns", length: 210000, link: "_LissE6KdJM", weight: 7 },
      { title: "This Is Our God", artist: "Phil Wickham", length: 266000, link: "SzSdzh-LH4s", weight: 6 },
      { title: "This Is Amazing Grace", artist: "Phil Wickham", length: 280000, link: "9UrisfM3QJA", weight: 7 },
      { title: "House Of The Lord", artist: "Phil Wickham", length: 257000, link: "nZGyAztvej0", weight: 6 },
      { title: "Battle Belongs", artist: "Phil Wickham", length: 288000, link: "IY95bVGxDko", weight: 6 },
      { title: "Living Hope", artist: "Phil Wickham", length: 327000, link: "CuasJYdwwUc", weight: 5 },
      { title: "More Than You Think I Am", artist: "Danny Gokey", length: 245000, link: "Tv0yov1n3UY", weight: 6 },
      { title: "Hope in Front of Me", artist: "Danny Gokey", length: 218000, link: "-Vyh0c4oq0g", weight: 6 },
      { title: "Tell Your Heart To Beat Again", artist: "Danny Gokey", length: 234000, link: "BUvoKgpeSyA", weight: 7 },
      { title: "Haven't Seen It Yet", artist: "Danny Gokey", length: 245000, link: "g1i5tibJBqo", weight: 5 },
      { title: "Love God Love People", artist: "Danny Gokey (ft. Michael W. Smith)", length: 187000, link: "gRKwHSAMZTQ", weight: 6 },
      { title: "If You Ain't In It", artist: "Danny Gokey", length: 185000, link: "wAC_jCWPjBA", weight: 6 },
      { title: "New Day", artist: "Danny Gokey", length: 210000, link: "DfvDlJLIo44", weight: 7 },
      { title: "The Comeback", artist: "Danny Gokey", length: 192000, link: "Pi7d-SWmGdE", weight: 7 },
      { title: "Up Again", artist: "Dan Bremnes", length: 162000, link: "WJM0-cnDT7I", weight: 7 },
      { title: "Wherever I Go", artist: "Dan Bremnes", length: 179000, link: "X4rmCOI9h8Y", weight: 7 },
      { title: "Sparrows", artist: "Jason Gray", length: 207000, link: "UJOHBzi-ZJU", weight: 6 },
      { title: "Good to Be Alive", artist: "Jason Gray", length: 205000, link: "9KE8RsuYqDc", weight: 6 },
      { title: "Remind Me Who I Am", artist: "Jason Gray", length: 228000, link: "1vhwo7mscFk", weight: 6 },
      { title: "With Every Act of Love", artist: "Jason Gray", length: 217000, link: "9HH1bl-cVGs", weight: 7 },
      { title: "I'm Gonna Let It Go", artist: "Jason Gray", length: 189000, link: "q23lLQPXYR8", weight: 6 },
      { title: "Brother", artist: "NEEDTOBREATHE (ft. Gavin DeGraw)", length: 209000, link: "jKiEG1Z7wZU", weight: 6 },
      { title: "TESTIFY", artist: "NEEDTOBREATHE", length: 244000, link: "jKZ62zQp1ds", weight: 6 },
      { title: "HARD LOVE", artist: "NEEDTOBREATHE", length: 215000, link: "Wzg8scAZ2NM", weight: 6 },
      { title: "Multiplied", artist: "NEEDTOBREATHE", length: 276000, link: "QJAnnLvLAZU", weight: 5 },
      { title: "Out Of My Hands", artist: "Jeremy Camp", length: 229000, link: "PMOhgd9KZ2U", weight: 6},
      { title: "Dead Man Walking", artist: "Jeremy Camp", length: 188000, link: "FKv-JC02RtA", weight: 6 },
      { title: "Keep Me In The Moment", artist: "Jeremy Camp", length: 209000, link: "eWcag2ourE8", weight: 6 },
      { title: "These Days", artist: "Jeremy Camp", length: 198000, link: "OlMUCPLEukg", weight: 6 },
      { title: "Broken Things", artist: "Matthew West", length: 188000, link: "MMMh1Z-ylCU", weight: 6 },
      { title: "My Story Your Glory", artist: "Matthew West", length: 189000, link: "1cJXJ5MAUIo", weight: 7 },
      { title: "What If", artist: "Matthew West", length: 224000, link: "8OsiKOvOyn0", weight: 6 },
      { title: "Hello, My Name Is", artist: "Matthew West", length: 224000, link: "4lnk4Fb18Hc", weight: 6 },
      { title: "Strong Enough", artist: "Matthew West", length: 244000, link: "kn78i5kY4hg", weight: 6 },
      { title: "Don't Stop Praying", artist: "Matthew West", length: 234000, link: "GfYo9-vJQUk", weight: 6 },
      { title: "Me on Your Mind", artist: "Matthew West", length: 240000, link: "tsJESHcfsKo", weight: 5 },
      { title: "The God Who Stays", artist: "Matthew West", length: 237000, link: "LA413_0lnIY", weight: 5 },
      { title: "I Know You're There", artist: "Matthew West", length: 271000, link: "ZmtwGzrSuYY", weight: 6 },
      { title: "Amen", artist: "Matthew West", length: 196000, link: "SEjSKmCD9Fk", weight: 6 },
      { title: "In The House", artist: "Crowder", length: 180000, link: "qTU1O9V_Vk4", weight: 6 },
      { title: "Good God Almighty", artist: "Crowder", length: 192000, link: "rHKvHVgOdO8", weight: 6 },
      { title: "Grave Robber", artist: "Crowder", length: 172000, link: "gYdNnif0eBg", weight: 6 },
      { title: "Open Skies", artist: "David Crowder Band", length: 239000, link: "SrE5nm7fE_0", weight: 4 },
      { title: "Somebody Prayed", artist: "Crowder", length: 227000, link: "oq6irJrWFIo", weight: 7 },
      { title: "Come As You Are", artist: "Crowder", length: 290000, link: "z5jmaHvLNwM", weight: 5 },
      { title: "Pioneers", artist: "for KING & COUNTRY (ft. Moriah & Courtney)", length: 324000, link: "5Xcm8NKejPM", weight: 5 },
      { title: "Missing", artist: "for KING & COUNTRY", length: 257000, link: "rpbZpQdsBq0", weight: 6 },
      { title: "Ceasefire", artist: "for KING & COUNTRY", length: 257000, link: "SWkCgL8g7VM", weight: 6 },
      { title: "It's Not Over Yet", artist: "for KING & COUNTRY", length: 219000, link: "9zCQcxo36Jw", weight: 6 },
      { title: "Priceless", artist: "for KING & COUNTRY", length: 209000, link: "Qcb9q2qqi3w", weight: 7 },
      { title: "What Are We Waiting For?", artist: "for KING & COUNTRY", length: 195000, link: "exahHAOhVUc", weight: 7 },
      { title: "joy.", artist: "for KING & COUNTRY", length: 235000, link: "38oNnzGNqFA", weight: 7 },
      { title: "RELATE", artist: "for KING & COUNTRY", length: 174000, link: "drOy_cmo1pU", weight: 6 },
      { title: "TOGETHER", artist: "for KING & COUNTRY", length: 207000, link: "fHucB2DCnL8", weight: 6 },
      { title: "Fix My Eyes", artist: "for KING & COUNTRY", length: 216000, link: "2RjtdjR-kMQ", weight: 7 },
      { title: "For God Is With Us", artist: "for KING & COUNTRY", length: 197000, link: "xMZklRaznlI", weight: 6 },
      { title: "Burn The Ships", artist: "for KING & COUNTRY", length: 277000, link: "Qke7WmZaiLA", weight: 5 },
      { title: "God Only Knows", artist: "for KING & COUNTRY (ft. Echosmith)", length: 216000, link: "w5hHi9QannA", weight: 6 },
      { title: "Shoulders", artist: "for KING & COUNTRY", length: 248000, link: "8i8OIt5ggOM", weight: 6 },
      { title: "The Proof of Your Love", artist: "for KING & COUNTRY", length: 198000, link: "jiQmTQgN1q4", weight: 7 },
      { title: "Amen", artist: "for KING & COUNTRY", length: 228000, link: "Z9sVQaunK6E", weight: 7 },
      { title: "Place In This World", artist: "for KING & COUNTRY (ft. Michael W. Smith)", length: 194000, link: "PL_GDfa8dII", weight: 6 },
      { title: "Tonight", artist: "TobyMac (ft. John Cooper)", length: 262000, link: "UpNNUHrs9sU", weight: 6 },
      { title: "Lift You Up", artist: "TobyMac (ft. Ryan Stevenson)", length: 211000, link: "hESY7OHY7bM", weight: 6 },
      { title: "Lose My Soul", artist: "TobyMac (ft. Kirk Franklin & Mandisa)", length: 376000, link: "XT4akKFuq3s", weight: 6 },
      { title: "Feel It", artist: "TobyMac (ft. Mr. TalkBox)", length: 280000, link: "B2LXOWFQVoM", weight: 7 },
      { title: "The Goodness", artist: "TobyMac (ft. Blessing Offor)", length: 226000, link: "yNapljh89Q0", weight: 7 },
      { title: "Cornerstone", artist: "TobyMac (ft. Zach Williams)", length: 212000, link: "R0jUfq6_LZA", weight: 6 },
      { title: "Til The Day I Die", artist: "TobyMac (ft. NF)", length: 228000, link: "SyYRPtZCDNQ", weight: 6 },
      { title: "Speak Life", artist: "TobyMac", length: 206000, link: "9QxDBGDsW3I", weight: 7 },
      { title: "Unstoppable", artist: "TobyMac", length: 224000, link: "Bc7MKyXo-WY", weight: 7 },
      { title: "Eye On It", artist: "TobyMac", length: 188000, link: "wrZ4hhf_tYo", weight: 6 },
      { title: "This Is Not A Test", artist: "TobyMac", length: 160000, link: "vX4F-21RYGg", weight: 6 },
      { title: "Promised Land", artist: "TobyMac", length: 211000, link: "40-i1Z6VYYc", weight: 6 },
      { title: "Get Back Up", artist: "TobyMac", length: 195000, link: "51xYhuRtvME", weight: 6 },
      { title: "Help Is On The Way (Maybe Midnight)", artist: "TobyMac", length: 182000, link: "9YBCqdbuKrQ", weight: 7 },
      { title: "Scars", artist: "TobyMac", length: 262000, link: "kQ6QfbLeb_0", weight: 6 },
      { title: "Made To Love", artist: "TobyMac", length: 231000, link: "lCmVssGUTps", weight: 6 },
      { title: "Beyond Me", artist: "TobyMac", length: 194000, link: "WQsI1exWLiE", weight: 6 },
      { title: "Love Broke Thru", artist: "TobyMac", length: 238000, link: "qTAoAun1HUc", weight: 6 },
      { title: "Move (Keep Walkin')", artist: "TobyMac", length: 222000, link: "LQEv0Qdy9Uw", weight: 6 },
      { title: "Nothin' Sweeter", artist: "TobyMac", length: 177000, link: "TeRdifbzonY", weight: 6 },
      { title: "Edge Of My Seat", artist: "TobyMac", length: 224000, link: "NB7oqPdlLJs", weight: 6 },
      { title: "I just need U.", artist: "TobyMac", length: 224000, link: "WxH_h2tUDBg", weight: 6 },
      { title: "Me Without You", artist: "TobyMac", length: 215000, link: "6JkdGYUwyRk", weight: 6 },
      { title: "Forgiveness", artist: "TobyMac", length: 255000, link: "I3JDKuv6AM8", weight: 6 },
      { title: "Happy Dance", artist: "MercyMe", length: 172000, link: "zo-a2vOh4Hw", weight: 7 },
      { title: "Greater", artist: "MercyMe", length: 248000, link: "TdHxrTEuF1Q", weight: 6 },
      { title: "Oh Death", artist: "MercyMe", length: 212000, link: "C1DFSB-1SKg", weight: 7 },
      { title: "Even If", artist: "MercyMe", length: 256000, link: "gEKc2dNEFVY", weight: 6 },
      { title: "Grace Got You", artist: "MercyMe", length: 216000, link: "NYWlicLhfkw", weight: 7 },
      { title: "Best News Ever", artist: "MercyMe", length: 180000, link: "LXp_9o31UDQ", weight: 6 },
      { title: "Dear Younger Me", artist: "MercyMe", length: 207000, link: "BEVPwHaCXSc", weight: 5 },
      { title: "Flawless", artist: "MercyMe", length: 256000, link: "L8EwBTYoxXA", weight: 6 },
      { title: "Shake", artist: "MercyMe", length: 194000, link: "xja5nBE5wKA", weight: 7 },
      { title: "I Can Only Imagine", artist: "MercyMe", length: 249000, link: "G_X2c6MPiAg", weight: 6 },
      { title: "Alive & Breathing", artist: "Matt Maher (ft. Elle Limebear)", length: 243000, link: "yKCwKxvFFIY", weight: 7 },
      { title: "All the People Said Amen", artist: "Matt Maher", length: 181000, link: "7rUSjU0jJZI", weight: 6 },
      { title: "Because He Lives", artist: "Matt Maher", length: 200000, link: "88feSFVimRY", weight: 6 },
      { title: "What a Friend", artist: "Matt Maher", length: 198000, link: "mUfQuHHuVg4", weight: 6 },
      { title: "Pomises", artist: "Maverick City (ft. Naomi Raine)", length: 250000, link: "-68_QmST37U", weight: 6 },
      { title: "Into the Sea", artist: "Tasha Layton", length: 183000, link: "bjHYhydKOg8", weight: 6 },
      { title: "How Far", artist: "Tasha Layton", length: 188000, link: "-yQEPniwUQc", weight: 6 },
      { title: "Peace Be Still", artist: "Hope Darst", length: 321000, link: "CCnL4Xyw7MU", weight: 6 },
      { title: "No Impossible with You", artist: "I AM THEY", length: 218000, link: "rUGXyyfK530", weight: 7 },
      { title: "Maybe It's Ok", artist: "We Are Messengers", length: 212000, link: "sque71P9gcM", weight: 6 },
      { title: "Love", artist: "We Are Messengers", length: 178000, link: "HAQYoo6L1rQ", weight: 7 },
      { title: "Magnify", artist: "We Are Messengers", length: 208000, link: "HTE6aJBpKTM", weight: 6 },
      { title: "Image Of God", artist: "We Are Messengers", length: 202000, link: "LUEZMvPPLt4", weight: 5 },
      { title: "The River", artist: "Jordan Feliz", length: 196000, link: "rAS23BVAqKg", weight: 6 },
      { title: "Beloved", artist: "Jordan Feliz", length: 240000, link: "K1BKDBil-5c", weight: 7 },
      { title: "The King Is Alive", artist: "Jordan Feliz", length: 179000, link: "AhAbfSzdfN8", weight: 6 },
      { title: "Witness", artist: "Jordan Feliz", length: 217000, link: "E-UxlI42MFI", weight: 7 },
      { title: "Faith", artist: "Jordan Feliz", length: 223000, link: "-yw0xmygKcA", weight: 6 },
      { title: "Jesus Is Coming Back", artist: "Jordan Feliz", length: 214000, link: "6K6la2j-LTQ", weight: 6 },
      { title: "Changed", artist: "Jordan Feliz", length: 193000, link: "6vFEIrSfGeo", weight: 7 },
      { title: "Never Too Far Gone", artist: "Jordan Feliz", length: 192000, link: "SOib-Y3cuKQ", weight: 6 },
      { title: "Next to Me", artist: "Jordan Feliz", length: 175000, link: "-jbivFwrLLo", weight: 7 },
      { title: "Born Again", artist: "Austin French", length: 176000, link: "_kn0X9kBPRs", weight: 7 },
      { title: "Stronger", artist: "Mandisa", length: 214000, link: "fQl7Xh7kdso", weight: 6 },
      { title: "Overcomer", artist: "Mandisa", length: 224000, link: "6SuoDKlh79k", weight: 6 },
      { title: "Good Morning", artist: "Mandisa (ft. TobyMac)", length: 204000, link: "Ho9cb-vq8So", weight: 7 },
      { title: "Warrior", artist: "Hannah Kerr", length: 224000, link: "075TrNwR2kY", weight: 7 },
      { title: "Hold Me", artist: "Jamie Grace (ft. TobyMac)", length: 214000, link: "3uFSSATjjio", weight: 7 },
      { title: "Kings & Queens", artist: "Audio Adrenaline", length: 230000, link: "sg7TJ5y7fPw", weight: 6 },
      { title: "The Gospel", artist: "Ryan Stevenson", length: 255000, link: "tI739s8ta4M", weight: 6 },
      { title: "Child Of Love", artist: "We The Kingdom", length: 251000, link: "8-JhoIZIE10", weight: 6 },
      { title: "Holy Water", artist: "We The Kingdom", length: 243000, link: "rCxB5c6u76E", weight: 6 },
      { title: "God So Loved", artist: "We The Kingdom", length: 266000, link: "C3BJ-0zLciY", weight: 6 },
      { title: "Build Your Kingdom Here", artist: "Rend Collective", length: 258000, link: "iWoXQXI3Pig", weight: 7 },
      { title: "My Lighthouse", artist: "Rend Collective", length: 225000, link: "4Xn1HWPD4Uk", weight: 6 },
      { title: "You Are Loved", artist: "Stars Go Dim", length: 207000, link: "Qd6Xvd3pRoY", weight: 6 },
      { title: "Heaven On Earth", artist: "Stars Go Dim", length: 179000, link: "NA_MK0rXOfc", weight: 7 },
      { title: "COUNT 'EM", artist: "Brandon Lake", length: 228000, link: "HRrn8NuwzeY", weight: 7 },
      { title: "Holding On", artist: "Jon Reddick", length: 219000, link: "FfHvRPYIedo", weight: 6 },
      { title: "No Fear", artist: "Jon Reddick", length: 213000, link: "2k34klrG0MA", weight: 7 },
      { title: "God, Turn It Around", artist: "Jon Reddick", length: 244000, link: "x-FjK1QNVeo", weight: 6 },
      { title: "joyful", artist: "Dante Bowe", length: 138000, link: "8JymRE51_2E", weight: 6 },
      { title: "GOOD DAY", artist: "Forrest Frank", length: 171000, link: "Mxg3r2xJ9NM", weight: 6 },
      { title: "YOUR WAY'S BETTER", artist: "Forrest Frank", length: 153000, link: "VXZBJdPYI2M", weight: 6 },
      { title: "I Will Carry You", artist: "Ellie Holcomb", length: 207000, link: "M41HCqdjVCI", weight: 6 },
      { title: "Somebody to You", artist: "Rachael Lampa", length: 229000, link: "tQmhSh2GOsI", weight: 6 },
      { title: "Perfectly Loved", artist: "Rachael Lampa", length: 204000, link: "VAWc-yD0Mjo", weight: 7 },
      { title: "Fighting For Me", artist: "Riley Clemmons", length: 230000, link: "94EK4CX_F8w", weight: 6 },
      { title: "Gold", artist: "Britt Nicole", length: 180000, link: "kl_AVX_olY4", weight: 7 },
      { title: "Look Up Child", artist: "Lauren Daigle", length: 184000, link: "FgKfi0G4OFI", weight: 6 },
      { title: "Still Rolling Stones", artist: "Lauren Daigle", length: 249000, link: "jT6FxcPG0Nw", weight: 7 },
      { title: "Hallelujah Feeling", artist: "Caleb & John", length: 188000, link: "DES-nTZcr10", weight: 7 },
      { title: "Even Then", artist: "Micah Tyler", length: 197000, link: "2jNfUKds9b8", weight: 6 },
      { title: "Never Been a Moment", artist: "Micah Tyler", length: 200000, link: "dFcXb__GmVg", weight: 7 },
      { title: "AMEN", artist: "Micah Tyler", length: 176000, link: "oi6SQmMRVtQ", weight: 6 },
      { title: "Reason", artist: "Unspoken", length: 200000, link: "6IGhNjKLGX8", weight: 6 },
      { title: "Good Fight", artist: "Unspoken", length: 176000, link: "n4-aoxuXObc", weight: 7 },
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
