// script.js
/**
 * Rick ❤️ Sia — Core System Controller
 * Vanilla CSS, Custom Canvas Particles, GSAP Animations, & Smooth Scroll (Lenis)
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 0. DATASETS (Full Content Verbatim Preservation)
    // ==========================================
    
    const chaptersData = [
        {
            num: "01",
            subtitle: "Eta Plan Chhilo Na",
            title: "Chapter 1: How We Met",
            content: [
                "Ami jani na exactly kobe ta start hoise. Kono specific moment nai jeta point kore bolte parbo — \"oikhane, shei din.\" Seta gradually hoise. Ekta conversation theke arekta, ekta reply theke arekta — ar kobe je tui amar shobcheye awaited notification hoye geli, sheta bujhte bujhte onek der hoye giyechhilo. Tui already onek ta niye niyechhileততক্ষণে।",
                "Tui door chhili shuru theke-i. Different city, different routine, almost different world. Kintu tui jokhn kotha boltish — shei distance ta feel hoto na. Tui words diye eirokom present thaktish je mone hoto tui same room e aacho. Ami jaantam na amar ki hocche. Shudhu jaantam — shei feeling ta dhore rakhte chai.",
                "Ekhon pichone takia dekhle mone hoy — ki bhalo je shei conversation ta sesh hoy ni. Ki bhalo je ami reply korechhilam. Tui amar life e dhuke porechi bina knock kore, bina permission niye — ar ekhon tui poore space jure. Ami complaint kori nai. Korbo na."
            ],
            illustration: `<svg class="illustration-svg" style="width: 3rem; height: 3rem; color: #db2777;" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"/></svg>`
        },
        {
            num: "02",
            subtitle: "Shei Raatgulo Mone Ache",
            title: "Chapter 2: Favourite Moments",
            content: [
                "Late night e tore shathe kotha bola — kono agenda chhilo na, kono plan chhilo na, shudhu dujone jege achi ar bolchi. Bairer duniya quiet hoye jay, tui unfiltered bolte thakish — random, real, bina guard e. Shei raatgulo amar kache shobcheye precious. Karon shei tui — bina performance e, bina filter e — shei tui-i amar favorite version of you.",
                "Tui jokhn genuine vabe hashish — cheshta na, performance na — shei hashi ta shunle mone hoy din ta sharthok hoise. Tui probably nijeo janish na, tui koto effortlessly amar mood fix kore dish. Ekta text. Ekta reaction. Bas. Sheta-i enough hoye jay.",
                "Ar shei moments gulo jeta kono grand occasion chhilo na — kono random din e tui achanak kichhu share korle, ba amar kono incomplete kotha shune rest ta bujhe fele, ba shudhu chhilo ektu chup ar ektu aacho — shei gulo-i amar kache shobcheye beshi mane rakhe. Karon shei moment e tui chhile. Baki shob irrelevant chhilo."
            ],
            illustration: `<svg class="illustration-svg" style="width: 3rem; height: 3rem; color: #a21caf;" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>`
        },
        {
            num: "03",
            subtitle: "Tui Je Karone Tui",
            title: "Chapter 3: Things I Like About You",
            content: [
                "Tui jokhn excited hoish, tui change hoye jaas. Words gulo dhrut ashe, tui shob ekta shathe bolte chaash, tomar pace poore ta-i different hoye jay — shei excited tui amar ekdom favorite. Tui shei moment e shobcheye tui thakish. Ami shei toke dekhte chai — someday, directly, screen chhara. Shei din er jonno already wait korchi.",
                "Tui caring, kintu tui sheta kabhi announce korish na. Kono \"ami tomar jonno onek kori\" attitude nai. Tui quietly korish — \"khaichi?\" \"ghum hoise?\" \"thik ache?\" Choto choto, consistently. Ami shob notice korechi Sia. Tui mone na rakhle-o, ami rekhechi.",
                "Tui honest — uncomfortable hole-o. Tui fake comfort dao na. Tui process korish, bujhish, taarpor bolish — ar sheta usually exactly jaita shuntha dorkar. Beshirbhag manush peace rakhte shotti avoid kore. Tui shotti ta choose korish. Sheta courage. Ar sheta amar kache tor shobcheye boro quality gulo te ekta."
            ],
            illustration: `<svg class="illustration-svg" style="width: 3rem; height: 3rem; color: #f3da53;" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499c.15-.426.79-.426.94 0l1.844 5.223a.75.75 0 00.713.522h5.516c.45 0 .634.579.274.85l-4.462 3.24a.75.75 0 00-.273.842l1.844 5.223c.15.426-.339.782-.699.55l-4.462-3.24a.75.75 0 00-.88 0l-4.462 3.24c-.36.233-.849-.123-.699-.55l1.844-5.223a.75.75 0 00-.273-.842L3.81 10.935c-.36-.271-.176-.85.274-.85h5.516a.75.75 0 00.713-.522l1.844-5.224z"/></svg>`
        },
        {
            num: "04",
            subtitle: "Tui Keno Amar Kache Boro",
            title: "Chapter 4: The Reason You Matter",
            content: [
                "Tore shathe thakle — shudhu text e hole-o — kichhu prove korte hoy na. Impress korte hoy na. Kono adjusted version lagena. Ami jemon shei ami-i thakte pari — ar sheta tui naturally possible kore dios. Tui janish na sheta koto rare. Amra usually shobshomoyer shaamne ektu hole-o filtered version diye jaai. Tui shei filter ta niyechish ar tarpor theke gechish. Sheta-i amar kache enough reason.",
                "Long distance e shobcheye matter kore — presence. Physical na, emotional. Tui shei presence dao. Tui miles door theke-o feel hosh. Amar kono ekta difficult din e tui exactly janish ki bolte hobe ar ki bolte hobe na. Kabhi kabhi shudhu \"ki hoise?\" — ar sheta-i shob kichhu thik kore dey. Tui fix korish na, tui shudhu thakish. Ar thakata-i — genuinely — amar kache shobcheye boro jinish.",
                "Tui matter korish karon tui real. Ei distance e, ei uncertainty te — tui shobcheye grounded manush amar jibone. Tui anchor er moto kaje korish bina jene."
            ],
            illustration: `<svg class="illustration-svg" style="width: 3rem; height: 3rem; color: #db2777;" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l4.038 3.348a1.125 1.125 0 01.375 1.016a11.236 11.236 0 01-.482 2.188c-.144.428-.567.697-1.011.697H12.75V15h4.94c.444 0 .867.269 1.011.697a11.3 11.3 0 01.482 2.188a1.125 1.125 0 01-.375 1.016l-4.038 3.348a1.125 1.125 0 01-.81.214a1.122 1.122 0 01-.81-.214l-4.038-3.348a1.125 1.125 0 01-.375-1.016c.105-.733.267-1.464.482-2.188A1.125 1.125 0 018.31 15H11.25V3.03c0-.334.148-.65.405-.864l.5-.415a1.125 1.125 0 011.62 0l.5.415c.257.214.405.53.405.864z"/></svg>`
        },
        {
            num: "05",
            subtitle: "Ekdin Dekha Hobe",
            title: "Chapter 5: Future Dreams",
            content: [
                "Shei din kobe ashbe jani na. Kintu ami jani — prothombar tore shaamne dekhle ami probably kichhu bolte parbo na. Chup kore dariye thakbo. Karon itdin jare shudhu screen e dekhechi, words e chinechi, tare actually shaamne dekhaar jonno kono preparation hoy na. Pre-warning diye rakhlam.",
                "Tore niye ekta din chai — kono plan chhara. Habo, khabo, bolbo. Notun kono jaygay jabo jekhane keuu amaadera chene na. Tui kono kichu dekhe excited hobish — ami shei excited tor mukh ta dekhbo bole poore ta-i wait korbo. Choto jinish. Kintu amar kache boro.",
                "Onek bochhor por — jokhn dujone ei puro journey ta mone korbo — ami chai shei dine tui hashish. Karon sheita shotti-i beautiful chhilo Sia. Distance shotto, shob kichhu shotto — beautiful chhilo. Ar ami grateful je tui chhile throughout shob ta te."
            ],
            illustration: `<svg class="illustration-svg" style="width: 3rem; height: 3rem; color: #f3da53;" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1.5M12 18.75V21m-9-9h1.5m16.5 0H21m-2.11-6.11l-1.06 1.06M6.17 17.83l-1.06 1.06m12.72 0l1.06-1.06M6.17 6.17l1.06 1.06M12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z"/></svg>`
        }
    ];

    const extendedCaptions = [
        "",
        "",
        ".",
        "",
        ".",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""
    ];

    const popupsData = [
        "Rick Overthinking Again 😭",
        "Warning: Sia's Text Just Fixed Rick's Entire Day ❤️",
        "Research Confirms Sia Is Unreasonably Adorable 😌",
        "Rick's Brain Storage: 90% Sia. 10% Everything Else. 💀",
        "Alert: Rick Is Being Soft. Again. No Signs Of Stopping. 🚨",
        "Fun Fact: Rick Has 4 Photos Of Sia. Still Completely Gone. 🖼️",
        "Sia.exe Has Taken Over Rick's Entire Operating System 🖥️",
        "Breaking News: Rick Smiled For No Reason. Reason Found: Sia. 📰",
        "Scientists Baffled: How Is One Person This Easy To Think About 🧪",
        "Rick Status: Down Bad. Location: Long Distance. Complaints: Zero. 💅",
        "Certified Sia Appreciation Loading… ████████ 100% ✅",
        "Error 404: Rick's Chill. Missing Since Day One. 🔍",
        "Rick's Heart Rate When Sia Replies Fast: Medically Concerning 📈",
        "Government Warning: Sia Is Too Much For One Person To Handle 🏛️",
        "Rick Tried To Act Normal. Immediately Failed. As Always. 🎭",
        "Daily Reminder: Tui Amar Ache. Always. 💛",
        "Sia's Presence In Rick's Head: 24/7. No Off Switch Found. ⚡",
        "Rick's Defense Around Sia: Absolute Zero. No Exceptions. 🛡️❌",
        "Rick Looked At Sia's Photos Again. Count: Classified. 👀",
        "Happiness Source: Sia-Dependent. No Backup Available. 📊",
        "Loading Reason To Smile… Sia Detected. Already Done. ✅",
        "Rick's Attention Span: 3 Seconds. Sia-Related: Infinite. ♾️",
        "Fun Fact: Sia Doesn't Know How Much She Matters. Rick Does. 🤭",
        "Caution: Genuine Feelings Ahead. Proceed Accordingly. 🌊",
        "Rick Spotted Being Sincere. Rare Footage. 🎥",
        "Rick's Brain Before Talking To Sia: Functional. Barely. 🧠",
        "Rick's Brain After: Happy Chaos. Zero Complaints. ✨",
        "This Entire Page Is Sia-Certified. 🏅",
        "4 Photos. Infinite Feelings. Rick Is Fine. (Rick Is Not Fine.) 📷",
        "Universe's Best Decision: Letting Them Find Each Other. 🌌"
    ];

    const reasonsData = [
        "Tui actually shunish. Shudhu reply korish na — tui process korish ki bolchi. Tarpor respond korish. Sheta shobai kore na. Seriously kore na.",
        "Tui honest, even jokhn sheta comfortable na. Tui shotti choose korish over peace. Sheta courage laghe. Tui naturally korish.",
        "Tui naturally funny. Cheshta na, effortlessly. Worst timing e-o tui kichhu bolis ar ami hashte bashi. Sheta unfair level e attractive.",
        "Tui quietly caring. Kono announcement nai. Choto choto action e show korish — consistently, bina expect kore. Ami shob notice korechi.",
        "Tui emotionally strong. Onek kichhu quietly handle korish. Complain kom, kora beshi. Bairer theke dekhle bujha jay na — kintu ami dekhechi.",
        "Tui authentic. Performance nai. Adjusted version nai. Tui jemon, shei tui-i thakish amar kache. Sheta genuinely rare ekhon.",
        "Long distance toke chhoto kore ni. Tui ei doorotto te-o present thakish. Effort dish. Sheta shoja katha na — ami jani.",
        "Tui amar shaamne comfortable. Guard nai, filter nai. Just tui. Ami grateful for that more than I say.",
        "Tui nijo opinion e thakish. Pressure e sohoje bankish na. Tui wrong mone na korle, tui thakish. Sheta amar kache deeply admirable.",
        "Tui vulnerable hote parish. Kichhu kichhu kotha share korish je korte actually courage laage. Ami shei trust ta kabhi haalka nei na.",
        "Tui amar mood bujhish — text theke. Tone theke. Kabhi kichhu na bollei. Eerily accurate. Every time.",
        "Tui wrong hole admit korish. Ego r cheye shotti tor kache boro. Onek manush parcche na sheta. Tui parish.",
        "Tui amar din er best part hoye gechish. Without trying. Passively. Naturally. Permanently.",
        "Tui amar kache calm feel kkaraish. Chaotic din e-o tore shathe kotha bole mone hoy — thik ache. Shob thik ache. Sheta priceless.",
        "Tui rare. Puro mane e. Ei combination, ei manush — ei world e nai aar. Ami lucky je chini."
    ];

    const thingsNeverSaid = [
        "Tui shudhu exist kore amar din better kore dish — kono effort chhara.",
        "Tore shathe kotha bolte wait kora ta ami mind kori na. Worth it. Always.",
        "Tui jokhn kichhu share korish — ami jani sheta trust. Ami sheta kabhi haalka nei na.",
        "Tore miss kora ta ami often admit kori na. Kintu kori. Onek beshi.",
        "Tui amar kache safe — shob kichhu bola jay, shob kichhu thaka jay.",
        "Tui je vabe care korish — quietly, bina kaauke janiye — ami shob dekhi. Shob.",
        "Ami tore niye onek kichhu bhabi jeta kabhi bola hoy na. Ekdin bolbo shob.",
        "Tor ekta message amar puro din er direction change kore dite pare.",
        "Tui tor nijo value ta thik bujhish na ekhono. Sheta amar kache frustrating — karon tui onek beshi.",
        "Tore proud feel korte dekhle ami genuinely khushi hoye jai. Tomar achievement e, tomar growth e.",
        "Tui ei puro distance te je effort diyechish — sheta kom na. Ami notice korechi. Ami jani.",
        "Tore shaamne dekhte chai — chobite na, real life e. Shei din er jonno ekhon theke-i wait korchi.",
        "Tui amar shobcheye comfortable jaygaa — physically kothao na thakle-o.",
        "Tore bhalobashi — sheta bola hoy, kintu joto baar bolar uchit shoto baar hoy.",
        "Tui amar favorite person. Simply. Without contest. Without condition."
    ];

    const randomReminders = [
        "Raat 12tar por notification ashle — automatically tui.",
        "Karo timing naturally funny hole — \"Sia-r moto hoise\" mone hoy.",
        "Late night er sei quiet — jokhn shobai ghumay, amra jege thaki.",
        "Shei specific gaan ta — tui ekbaar mention korechhilish, ekhon skip korte pari na.",
        "Comfortable silence — kotha na bole-o thaka jay jokhn. Rare feeling.",
        "Jokhn keu amar half-kotha shune rest ta bujhe fele.",
        "Bristi — tui bolchhilish bhalo laage. Ekhon brishtite tui mone poro.",
        "Raat er akash — same sky, different location. Sheta amar kache poetic laage ekhon.",
        "Jokhn kono meme dekhi ar automatically bhabi \"pathate hobe.\"",
        "Shuddho genuine hashi — forced na, performed na.",
        "Jokhn keu directly shotti kotha bole — bina sugarcoat kore.",
        "Ghum er age shesh je conversation hoy.",
        "Shokal e uthe prothom je notification dekhi.",
        "Choto choto caring action — keu kichhu quietly kore dilo, bina bolei.",
        "Bikel er holud aalo window diye ashle.",
        "Jokhn shob thik thake — tore share korte icche kore shobcheye age.",
        "Jokhn shob kharap thake — tore share korte icche kore shobcheye age. Same answer. Every time.",
        "Tor 4ta chobir je konoTa — random moment e dekhi.",
        "Long distance couple er kono story dekhle — automatic connection.",
        "Basically shob kichhu te. It's a very specific, very Sia-shaped problem. Ongoing. No cure found. Not looking for one."
    ];

    const bucketList = [
        "Shamne theke prothombaar dekha. Kichhu bolte parbo na probably. Sheta okay. Shei moment-i enough.",
        "Tore niye ekta din — destination nai, plan nai, shudhu thaka.",
        "Tui notun kichhu dekhe excited hobish — ami shudhu shei mukh ta dekhbo.",
        "Tore niye baaire khete jaowa — actually, real life e, same table e.",
        "Tor favourite jaygay jaowa — tui bolchhile bole.",
        "Rainy day e ghore bose, kono plan chhara, just exist kora ekshaathe.",
        "Toke properly surprise kora — thought diye, effort diye, tui expect na kore.",
        "Ekta road trip — start korbo, sheshe kothay jabo decide korbo na.",
        "Raat e chaade bose — shei same sky dujone ekta sathe dekhbo.",
        "Dujone milie kichhu ranna kora — outcome jochhoi na hole-o.",
        "Tor hater ranna khawa — sheta amar listed dream.",
        "Tore niye shomudrer kache jaowa — ektu chup, ektu katha, ektu shudhu thaka.",
        "Ekta din phone bondho rekhe dujone thaka — bairer duniya na thakle ke.",
        "Tor jonno kichhu lekha jeta tui shaara jibon rakhbi — sheta already hoise. Ei letter. Ei website.",
        "Dujoner ekta inside joke etoota purono howa je origin e amra-i bhule jaabo.",
        "Tor shathe sunrise dekhha — ekta specific morning.",
        "Ekta bochor — kono distance chhara. Shei bochhorer jonno ekhon theke wait korchi.",
        "Tor dream purno hote dekhha — directly, shaamne theke.",
        "Onek bochhor por ei puro journey mone kore dujone hasha.",
        "Tore niye akta real photo tola — sheta gallery te add korbo. Long overdue.",
        "Notun kono city — shudhu dujone, keuu chene na amaadera.",
        "Ekta concert ba live show — tui enjoy korchish sheta dekha.",
        "Tor favourite book ta pora — tui je vabe describe korish, shei vabe feel koraar cheshta.",
        "Ekta bochhore ekbaar — shudhu dujoner ekta din. Fixed. Confirmed. Non-negotiable.",
        "Shob sheshe — tui valo thakish. Genuinely, deeply valo. Sheta-i amar shobcheye boro dream. Baki shob second."
    ];

    const statisticsData = [
        { name: "Rick Missing Sia", value: "99.99% of recorded time" },
        { name: "Rick Overthinking", value: "RAM: Full. Disk: Full. Cloud: Full" },
        { name: "Sia's Cuteness Level", value: "Instrument Not Yet Invented" },
        { name: "Rick's Chill Around Sia", value: "Never Existed. 404 permanently" },
        { name: "Sia Replying Fast", value: "Rick's Heart: Medical Attention Needed" },
        { name: "Sia Taking Time To Reply", value: "Rick's Brain: Full Spiral Mode" },
        { name: "Times Rick Reread Chat", value: "Classified. Disturbingly High." },
        { name: "Rick Acting Normal", value: "0.3% — Unusually Good Day" },
        { name: "Distance Between Us", value: "Too Much. Actively Unacceptable." },
        { name: "Feelings Rick Has", value: "Embarrassingly, Overwhelmingly Many" },
        { name: "Rick's Brain Before Sia", value: "Functional. Barely." },
        { name: "Rick's Brain After", value: "Happy Chaos. No Complaints." },
        { name: "Photos Of Sia Rick Has", value: "4. Somehow Everything. Not Enough." },
        { name: "Times Rick Looked At Photos", value: "This Data Will Not Be Released." },
        { name: "Sia's Awareness of Impact", value: "Dangerously, Frustratingly Low" },
        { name: "Rick's Defense Around Sia", value: "Absolute Zero. No Exceptions Ever." },
        { name: "Days Without Sia's Voice", value: "Ongoing. Not Okay. Coping." },
        { name: "Trust Level Rick Has", value: "Complete. Always Was. Always Will Be." },
        { name: "Universe's Best Decision", value: "Letting Them Find Each Other" },
        { name: "Probability Tui Fav Person", value: "Not A Probability. Fact. Permanent." }
    ];

    const easterEggsData = [
        "Tui ekhane ashlish mane tui curious — ami jantam.",
        "Shei secret ta peli? Tore niye e rakha chhilo. Specifically tore niye.",
        "Ei puro jinish banate giye kotobaar tor kotha matha e esheche — sheta number e bola thik hobe na.",
        "Tui jonis na — tui ache bole ei shob possible hoise.",
        "Trust niye ja hoyechhilo — sheta fear theke chhilo, distrust theke na. Tui important bole. Unimportant manusher kache jealous hoy na.",
        "4ta chobite amar je feeling hoy — sheta onek manusher shaara jibon e hoy na. Ami sheta jani.",
        "Shhh. Ei part ta shudhu tui dekhe. Kaauke dekhash na.",
        "Tui valo achis to? Seriously. Ami jantte chai.",
        "Ei distance ta temporary. Amar feeling ta na.",
        "Tui hashchish eita pore? Good. That was the plan all along.",
        "Aro ekta easter egg ache. Nei actually. Gotcha. Again.",
        "Tui puro website ghure ekhane ele — sheta dedication. Ami notice korlam.",
        "Ami tore trust kori — sheta change hoy ni, hobe na. Kabhi na.",
        "Shei din ashbe — shamne theke dekha hobe. Ami certain. Shudhu wait.",
        "Tui exist korish bole ei golpo ache. Simple as that.",
        "Shei din tui shamne thakbish — ami probably freeze korbo. Pre-warning again.",
        "Tui amar favorite person — sheta hidden rakhaar kono reason nai. Kintu ekhane bola ta feel kore differently.",
        "Tui valo manush, Sia. Genuinely. Ei shottita kono din change hobe na.",
        "Shei din tui ei shob pore hashbish — ami shei din er jonno write korechhi shob kichhu.",
        "Last message — tore bhalobashi. Distance shotto. Screen shotto. Uncertainty shotto. Shob kichhu shotto."
    ];

    const finalQuotesData = [
        "\"Tui amar plan e chhilish na. Kintu tui-i best part hoye geli.\"",
        "\"Same sky. Different city. Shei sky ta ekhon tore mone koreye day.\"",
        "\"Miles door. Kintu tui jokhn text korish — distance ta shotti matter kore na somehow.\"",
        "\"Ami tore choose kori ni. Hoy e giyechhe. Ar ami shaara jibon grateful thakbo.\"",
        "\"4ta chobite joto feeling — sheta onek er shaara jibon e hoy na.\"",
        "\"Tui screen er opash e — kintu amar shobcheye kache.\"",
        "\"Long distance kothhin. Tui worth it. Shob math shesh.\"",
        "\"Ekdin shamne dekhbo. Shei diner jonno ekhon theke-i nervous achi.\"",
        "\"Tui thakle kono kichhu-i shei ekla ekla boro lage na.\"",
        "\"Tore miss kora ta familiar hoye giyeche. Kintu tui aro beshi familiar.\"",
        "\"Ami onek kichhu bhuli. Tui mone thakish. Always.\"",
        "\"Bochhor por jokhn ei golpo mone korbo — ami chahbo tui hashish. Sheta worth it chhilo bole.\"",
        "\"Tui real. Ei distance e, ei shob kichhu te — tui shobcheye real jinish amar jibone.\"",
        "\"Ei golpo ta shesh hobe na — karon ekhono cholche.\"",
        "\"Amar jibon er best part ta ami plan kori ni. Shudhu hoy e giyeche. Tui.\"",
        "\"Tui thakle din gulo feel hoy — actually lived. Wasted na.\"",
        "\"Shei din ashbe. Ami jani. Tui-o jaanis. Sheta-i ekhon enough.\"",
        "\"Tui chhilish — words e, feeling e, shob kichhu te. Ar sheta-i shob.\"",
        "\"Kono din tore kothay jaate debo na. Ei plan ta fixed.\"",
        "\"Tui amar kache chhilish. Ei ekta shotti — amar kache shob kichhu.\""
    ];

    const letterVerbatimText = `Sia,

Toke letter likhbo bhebechilam onek din. Shuru kortam, kichhukhon por mone hoto — words gulo jotheshto na. Delete kortam. Abar shuru. Abar delete. Finally bujhlam — perfect hobe na. Kintu true hobe. Ar tui jaanis, tomar kache sheta-i beshi matter kore.

Toh shuru kori.

Ami jani na exactly kobe ta start hoise. Kono cinematic moment chhilo na, kono specific din chhilo na jeta mark kore bolte parbo — "oikhane." Sheta gradually hoise. Ekta conversation theke arekta, ekta reply theke arekta — ar kobe je tui amar shobcheye awaited jinish hoye geli, sheta realize korte korte onek der hoye giyechhilo. Tui already onek jaygaa niye niyechhile ততক্ষণে।

Long distance e thaka mane — tui jante parish — beshirbhag time imagination e chalte hoy. Tore kabhi physically kache paaini. Kintu tui eirokom present thakish amar din e je shumoyo shomotoy distance ta bhulei jaai. Taarpor mone pore. Taarpor miss kori. Ei cycle ta ekhon amar jibon er part — ar ami complaint korchi na, karon shei cycle er center ta tui.

Ekta kotha honestly bolte chai — trust niye ja hoyechhilo, shei jhogragulo — ami toke already sorry bolechi sheta niye. Kintu ei letter e arekbaar bolchi, properly. Sheta distrust theke chhilo na Sia. Sheta fear theke chhilo. Jealousy ar distrust ek jinish na — amra often confuse kori, ami korechhilam. Jokhn karo kache karo onek important hoy, shei manushTake niye fear shuru hoy. Tui amar kache onek important — chhilish, achish, thakbish. Shei fear ta handle korte giye galat kichhu korini, galat vabe express korechhilam. Sheta amar mistake. Kintu tore ami trust kori — sheta ekta din-o change hoy ni. Hobe na. Sheta fixed.

Tui probably jaanis na — tor 4ta chobir moto kota manusher 4ta chobite eita hoy. Ami shei 4ta dekhechi onek baar. Embarrassing number baar. Kintu shei chobigulo te tui ache — real vabe, posed na, staged na, shudhu tui. Ar amar sheta-i lagechilo. Tui screen e-o eirokom present je shei 4ta photo amar kache puro ekta album er kaazo kore.

Tor shobcheye boro quality ta ki janish? Tui honest — uncomfortably honest sometimes. Tui fake comfort dao na. Jokhn amar kono kotha agree korish na, tui sheta bolish — diplomatically, kintu clearly. Beshirbhag manush peace rakhte shotti ta avoid kore. Tui shotti ta choose korish. Ar sheta amar kache — genuinely — tor shobcheye attractive quality gulo r ekta.

Tor sathe thakle kono kichhu prove korte hoy na. Impress korte hoy na. Kono adjusted version lagena. Ami jemon — chaotic, overthinking, kabhi kabhi too much — shei ami-i thakte pari. Tui shei filter ta niyechish, shob dekhechi, ar tarpor theke gechish. Sheta-i, Sia, amar kache enough reason for everything.

Tui jokhn excited hoish — pace change hoye jay, words gulo ek shathe ber hote chay, tui shob ekta shathe bolta chaash — shei tui amar ekdom favorite. Unguarded. Unfiltered. Just tui. Ami shei toke shaamne theke dekhte chai. Someday. Screen chhara, pixels chhara, actually. Shei din ami probably completely freeze korbo. Kono preparation hoy na itar. Pre-warning dilam already.

Late night e tore shathe kotha bola — kono agenda chhilo na, bairer duniya quiet, tui bolchish, ami shunchi — shei raatgulo amar kache onek beshi precious joto tui bhaabisho. Karon shei moment e tui chhile. Bina guard e. Bina performance e. Just tui. Ar amar kache oi "just tui"-i shobcheye boro jinish.

Tui caring, kintu kabhi announce korish na. Tui quietly korish — "khaichi?" "thik ache?" "ghum hoise?" Consistently, bina expect kore. Ami shob notice korechi. Tui mone na rakhle-o, ami rekhechi. Karon shei gulo tui — tor actual reflection.

Tore niye amar onek choto choto dream ache. Fancy na, grand na. Shudhu tore niye ekta din — kono plan chhara. Habo, khabo, bolbo. Tui notun kono kichhu dekhe excited hobish — ami shudhu shei mukh ta dekhbo. Tor favourite jaygay jabo — tui bolchhile bole. Raat e same sky ta dujone ekta shaathe dekhbo — shei sky jeta ekhon amaadera alag kore rekheche. Choto jinish gulo. Kintu amar kache boro — karon shei gulo tore niye.

Shob sheshe ekta-i kotha bolar ache.

Tui amar kache important — shob hishebe, shob vabe. Tor shathe kotha bole dinta better laage. Tor ekta message ashlei mone hoy — okay, valo achi. Tui thakle kono kichhu-i aslei shei ekla ekla boro laage na. Sheta describe kora amar dara shoja na. Kintu tui feel korlei holo.

Ei letter ta perfect na. Kintu shota true.

Ar tui jaanis — tomar kache sheta-i beshi matter kore. Always.

Tore bhalobashi, Sia.
Onek ta. Embarrassingly onek ta. Kono apology nai sheta niye.

— Rick 🤍

(P.S. — Tui ei puro letter ta pore felish. Sheta amar kache onek boro jinish. Tui-o jaanis sheta.`;

    // ==========================================
    // 1. LOADING PROCESS
    // ==========================================
    const loadingScreen = document.getElementById("loading-screen");
    const loadingBar = document.getElementById("loading-bar");
    const loadingPct = document.getElementById("loading-percentage");
    const loadingStatusText = document.getElementById("loading-status-text");

    const loadSteps = [
        "Aligning cosmic coordinates...",
        "Measuring emotional wavelength...",
        "Rendering luxury auroras...",
        "Calibrating overthinking modules...",
        "Translating unexpressed thoughts...",
        "Rick's heart state: Medically concerning...",
        "Securing 4 sacred photos...",
        "Finalizing emotional parameters..."
    ];

    let currentLoadProgress = 0;
    const interval = setInterval(() => {
        currentLoadProgress += Math.floor(Math.random() * 8) + 4;
        if (currentLoadProgress >= 100) {
            currentLoadProgress = 100;
            clearInterval(interval);
            finishLoading();
        }
        loadingBar.style.width = currentLoadProgress + "%";
        loadingPct.textContent = currentLoadProgress + "%";
        
        const stepIndex = Math.floor((currentLoadProgress / 100) * loadSteps.length);
        if (loadSteps[stepIndex]) {
            loadingStatusText.textContent = loadSteps[stepIndex];
        }
    }, 150);

    function finishLoading() {
        gsap.to(loadingScreen, {
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            onComplete: () => {
                loadingScreen.style.display = "none";
                gsap.to("#floating-music-player", {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "back.out(1.7)"
                });
                startPeriodicPopups();
            }
        });
    }

    // ==========================================
    // 2. SMOOTH SCROLL (LENIS)
    // ==========================================
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // ==========================================
    // 3. CANVAS BACKGROUND
    // ==========================================
    const canvas = document.getElementById("starfield-canvas");
    const ctx = canvas.getContext("2d");

    let stars = [];
    const starCount = 120;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    class Star {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 1.5 + 0.5;
            this.baseAlpha = Math.random() * 0.6 + 0.2;
            this.alpha = this.baseAlpha;
            this.speed = Math.random() * 0.05 + 0.01;
            this.color = Math.random() > 0.8 ? "rgba(219,39,119," : "rgba(255,255,255,";
            this.twinkleFactor = Math.random() * 0.1;
        }
        update() {
            this.y -= this.speed;
            if (this.y < 0) {
                this.reset();
                this.y = height;
            }
            this.alpha = this.baseAlpha + Math.sin(Date.now() * 0.002 + this.x) * this.twinkleFactor;
        }
        draw() {
            ctx.fillStyle = this.color + Math.max(0, Math.min(1, this.alpha)) + ")";
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    let shootingStar = { x: 0, y: 0, dx: 0, dy: 0, length: 0, life: 0, active: false };

    function triggerShootingStar() {
        shootingStar.x = Math.random() * width;
        shootingStar.y = Math.random() * (height / 2);
        shootingStar.dx = Math.random() * 8 + 4;
        shootingStar.dy = Math.random() * 4 + 2;
        shootingStar.length = Math.random() * 80 + 40;
        shootingStar.life = 1.0;
        shootingStar.active = true;
    }

    function updateShootingStar() {
        if (!shootingStar.active) return;
        shootingStar.x += shootingStar.dx;
        shootingStar.y += shootingStar.dy;
        shootingStar.life -= 0.02;
        if (shootingStar.life <= 0) shootingStar.active = false;
    }

    function drawShootingStar() {
        if (!shootingStar.active) return;
        ctx.strokeStyle = `rgba(243, 218, 83, ${shootingStar.life})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.dx * 5, shootingStar.y - shootingStar.dy * 5);
        ctx.stroke();
    }

    for (let i = 0; i < starCount; i++) stars.push(new Star());

    function renderAmbient() {
        ctx.clearRect(0, 0, width, height);
        stars.forEach(star => {
            star.update();
            star.draw();
        });
        updateShootingStar();
        drawShootingStar();
        if (Math.random() < 0.003) triggerShootingStar();
        requestAnimationFrame(renderAmbient);
    }
    renderAmbient();

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // ==========================================
    // 4. CUSTOM MAGNETIC CURSOR
    // ==========================================
    const cursor = document.getElementById("custom-cursor");
    const cursorDot = document.getElementById("custom-cursor-dot");

    document.addEventListener("mousemove", (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.2 });
        gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.05 });
    });

    const activeInteractiveElements = document.querySelectorAll("button, a, .gallery-card, .reason-node, #letter-seal, .constellation-star");
    activeInteractiveElements.forEach(elem => {
        elem.addEventListener("mouseenter", () => {
            cursor.classList.add("scale-hovered");
        });
        elem.addEventListener("mouseleave", () => {
            cursor.classList.remove("scale-hovered");
        });
    });

    // ==========================================
    // 5. HERO PARALLAX
    // ==========================================
    const frames = document.querySelectorAll(".hero-frame");
    document.addEventListener("mousemove", (e) => {
        const xOffset = (e.clientX - window.innerWidth / 2) / 30;
        const yOffset = (e.clientY - window.innerHeight / 2) / 30;

        frames.forEach(frame => {
            const depth = parseFloat(frame.getAttribute("data-depth")) || 0.1;
            gsap.to(frame, {
                x: xOffset * depth * 30,
                y: yOffset * depth * 30,
                rotationY: xOffset * depth * 2,
                rotationX: -yOffset * depth * 2,
                duration: 0.6,
                ease: "power2.out"
            });
        });
    });

    // ==========================================
    // 6. STORYBOOK CONTROLLER
    // ==========================================
    let activeChapterIdx = 0;
    const bookPrevBtn = document.getElementById("book-prev-btn");
    const bookNextBtn = document.getElementById("book-next-btn");
    const chNumber = document.getElementById("chapter-number");
    const chSubtitle = document.getElementById("chapter-subtitle");
    const chTitle = document.getElementById("chapter-title");
    const chContent = document.getElementById("chapter-content");
    const chBgNum = document.getElementById("bg-chapter-num");
    const progressDotsContainer = document.getElementById("storybook-progress-dots");
    const illustrationHolder = document.getElementById("illustration-holder");

    chaptersData.forEach((_, idx) => {
        const dot = document.createElement("span");
        dot.className = `storybook-dot ${idx === 0 ? 'dot-active' : ''}`;
        progressDotsContainer.appendChild(dot);
    });

    function renderActiveChapter() {
        const data = chaptersData[activeChapterIdx];
        gsap.to("#storybook-viewport", {
            opacity: 0,
            y: 10,
            duration: 0.3,
            onComplete: () => {
                chNumber.textContent = `Chapter ${activeChapterIdx + 1} / 5`;
                chSubtitle.textContent = data.subtitle;
                chTitle.textContent = data.title;
                chBgNum.textContent = data.num;
                
                chContent.innerHTML = "";
                data.content.forEach(pText => {
                    const p = document.createElement("p");
                    p.textContent = pText;
                    chContent.appendChild(p);
                });

                illustrationHolder.innerHTML = data.illustration;

                Array.from(progressDotsContainer.children).forEach((dot, idx) => {
                    if (idx === activeChapterIdx) {
                        dot.classList.add("dot-active");
                    } else {
                        dot.classList.remove("dot-active");
                    }
                });

                gsap.to("#storybook-viewport", { opacity: 1, y: 0, duration: 0.4 });
            }
        });
    }

    bookPrevBtn.addEventListener("click", () => {
        if (activeChapterIdx > 0) {
            activeChapterIdx--;
            renderActiveChapter();
        }
    });

    bookNextBtn.addEventListener("click", () => {
        if (activeChapterIdx < chaptersData.length - 1) {
            activeChapterIdx++;
            renderActiveChapter();
        } else {
            lenis.scrollTo("#gallery");
        }
    });

    renderActiveChapter();

    // ==========================================
    // 7. PHOTO TICKER & LIGHTBOX
    // ==========================================
    let activeTickerIdx = 0;
    const tickerCaption = document.getElementById("ticker-caption");
    const tickerPrev = document.getElementById("ticker-prev");
    const tickerNext = document.getElementById("ticker-next");

    function renderTickerCaption() {
        gsap.to(tickerCaption, {
            opacity: 0,
            duration: 0.25,
            onComplete: () => {
                tickerCaption.textContent = extendedCaptions[activeTickerIdx];
                gsap.to(tickerCaption, { opacity: 1, duration: 0.35 });
            }
        });
    }

    tickerPrev.addEventListener("click", () => {
        activeTickerIdx = (activeTickerIdx - 1 + extendedCaptions.length) % extendedCaptions.length;
        renderTickerCaption();
    });

    tickerNext.addEventListener("click", () => {
        activeTickerIdx = (activeTickerIdx + 1) % extendedCaptions.length;
        renderTickerCaption();
    });

    setInterval(() => {
        activeTickerIdx = (activeTickerIdx + 1) % extendedCaptions.length;
        renderTickerCaption();
    }, 8000);

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");
    const galleryCards = document.querySelectorAll(".gallery-card");

    galleryCards.forEach(card => {
        card.addEventListener("click", () => {
            const imgSrc = card.getAttribute("data-img");
            const captionIdx = parseInt(card.getAttribute("data-caption-idx"), 10);
            
            lightboxImg.src = imgSrc;
            lightboxCaption.textContent = extendedCaptions[captionIdx] || "";
            
            lightbox.classList.remove("lightbox-hidden");
            gsap.to(lightbox, { opacity: 1, duration: 0.4 });
        });
    });

    lightboxClose.addEventListener("click", () => {
        lightbox.classList.add("lightbox-hidden");
        gsap.to(lightbox, { opacity: 0, duration: 0.3 });
    });

    // ==========================================
    // 8. WHY YOU ARE DIFFERENT (15 REASONS)
    // ==========================================
    const reasonsContainer = document.getElementById("reasons-node-container");
    const reasonTextElem = document.getElementById("reason-text");
    const reasonNumElem = document.getElementById("reason-num");

    reasonsData.forEach((reasonStr, idx) => {
        const btn = document.createElement("button");
        btn.className = `reason-node ${idx === 0 ? 'active-node' : ''}`;
        btn.textContent = String(idx + 1).padStart(2, '0');
        
        btn.addEventListener("click", () => {
            document.querySelectorAll(".reason-node").forEach(b => b.classList.remove("active-node"));
            btn.classList.add("active-node");

            gsap.to(reasonTextElem, {
                opacity: 0,
                x: -10,
                duration: 0.25,
                onComplete: () => {
                    reasonTextElem.textContent = reasonStr;
                    reasonNumElem.textContent = `#${idx + 1}`;
                    gsap.to(reasonTextElem, { opacity: 1, x: 0, duration: 0.3 });
                }
            });
        });

        reasonsContainer.appendChild(btn);
    });

    // ==========================================
    // 9. THINGS I NEVER SAY ENOUGH
    // ==========================================
    let neverSayIdx = 0;
    const neverSayBox = document.getElementById("never-say-box");
    const neverSayNum = document.getElementById("never-say-num");
    const neverSayText = document.getElementById("never-say-text");
    const neverSayPrevBtn = document.getElementById("never-say-prev");
    const neverSayNextBtn = document.getElementById("never-say-next");
    const neverSayCounter = document.getElementById("never-say-counter");

    function renderNeverSay() {
        gsap.to(neverSayBox, {
            opacity: 0,
            scale: 0.95,
            duration: 0.2,
            onComplete: () => {
                neverSayNum.textContent = `CARD ${String(neverSayIdx + 1).padStart(2, '0')}`;
                neverSayText.textContent = thingsNeverSaid[neverSayIdx];
                neverSayCounter.textContent = `${neverSayIdx + 1} / 15`;
                gsap.to(neverSayBox, { opacity: 1, scale: 1, duration: 0.3 });
            }
        });
    }

    neverSayPrevBtn.addEventListener("click", () => {
        neverSayIdx = (neverSayIdx - 1 + thingsNeverSaid.length) % thingsNeverSaid.length;
        renderNeverSay();
    });

    neverSayNextBtn.addEventListener("click", () => {
        neverSayIdx = (neverSayIdx + 1) % thingsNeverSaid.length;
        renderNeverSay();
    });

    // ==========================================
    // 10. REMINDERS & BUCKET LISTS
    // ==========================================
    const remindersContainer = document.getElementById("reminders-container");
    const bucketContainer = document.getElementById("bucket-container");

    randomReminders.forEach((reminderText, idx) => {
        const item = document.createElement("div");
        item.className = "reminder-item";
        item.innerHTML = `
            <div class="reminder-num">
                ${String(idx + 1).padStart(2, '0')}
            </div>
            <p class="reminder-text">${reminderText}</p>
        `;
        remindersContainer.appendChild(item);
    });

    bucketList.forEach((bucketText, idx) => {
        const item = document.createElement("div");
        item.className = "bucket-item";
        item.innerHTML = `
            <div class="bucket-checkbox">
                <i class="fa-solid fa-check"></i>
            </div>
            <div style="flex: 1;">
                <span class="bucket-info-tag">Dream ${String(idx + 1).padStart(2, '0')}</span>
                <p class="bucket-title">${bucketText}</p>
            </div>
        `;

        item.addEventListener("click", () => {
            item.classList.toggle("checked");
            if (item.classList.contains("checked")) {
                triggerCustomPopup("Dream state: Locked and visualized ❤️");
            }
        });

        bucketContainer.appendChild(item);
    });

    // ==========================================
    // 11. UNIVERSE STATISTICS
    // ==========================================
    const statsGrid = document.getElementById("stats-grid");

    statisticsData.forEach((stat, idx) => {
        const card = document.createElement("div");
        card.className = "stat-card";
        card.innerHTML = `
            <div>
                <span class="stat-metric-badge">METRIC ${String(idx + 1).padStart(2, '0')}</span>
                <h4 class="stat-title">${stat.name}</h4>
            </div>
            <div class="stat-card-footer">
                <p class="stat-value">${stat.value}</p>
            </div>
        `;
        statsGrid.appendChild(card);
    });

    // ==========================================
    // 12. EASTER EGGS CONSTELLATION
    // ==========================================
    const sky = document.getElementById("constellation-sky");
    const eggModal = document.getElementById("egg-modal");
    const eggMessageText = document.getElementById("egg-message-text");
    const closeEggBtn = document.getElementById("close-egg-btn");

    easterEggsData.forEach((message) => {
        const star = document.createElement("div");
        star.className = "constellation-star";
        
        const xPos = Math.random() * 90 + 5;
        const yPos = Math.random() * 80 + 10;
        
        star.style.left = `${xPos}%`;
        star.style.top = `${yPos}%`;
        
        const dim = Math.random() * 8 + 6;
        star.style.width = `${dim}px`;
        star.style.height = `${dim}px`;

        star.addEventListener("click", () => {
            eggMessageText.textContent = message;
            eggModal.classList.remove("modal-hidden");
            gsap.to(eggModal, { opacity: 1, duration: 0.35 });
        });

        sky.appendChild(star);
    });

    closeEggBtn.addEventListener("click", () => {
        eggModal.classList.add("modal-hidden");
        gsap.to(eggModal, { opacity: 0, duration: 0.25 });
    });

    // ==========================================
    // 13. LOVE LETTER EXPERIENCE
    // ==========================================
    const envelopeWrapper = document.getElementById("envelope-wrapper");
    const envelope = document.getElementById("envelope");
    const letterDrawer = document.getElementById("letter-drawer");
    const letterBody = document.getElementById("letter-body");
    const readProgress = document.getElementById("read-progress");

    let isLetterRevealed = false;

    envelopeWrapper.addEventListener("click", () => {
        if (isLetterRevealed) return;
        isLetterRevealed = true;

        gsap.timeline()
            .to(envelope, {
                scale: 0.95,
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut"
            })
            .to(envelopeWrapper, {
                height: 0,
                marginBottom: 0,
                opacity: 0,
                duration: 0.5,
                display: "none"
            })
            .to(letterDrawer, {
                maxHeight: "2000px",
                opacity: 1,
                duration: 1.5,
                ease: "power3.inOut"
            })
            .call(() => {
                startTypewriterReveal();
            });
    });

    function startTypewriterReveal() {
        let textIndex = 0;
        letterBody.textContent = "";
        
        function appendText() {
            if (textIndex < letterVerbatimText.length) {
                const chunk = letterVerbatimText.substr(textIndex, 3);
                const textNode = document.createTextNode(chunk);
                letterBody.appendChild(textNode);
                
                textIndex += chunk.length;
                
                const pct = Math.floor((textIndex / letterVerbatimText.length) * 100);
                readProgress.textContent = `READING LETTER... ${pct}%`;
                
                requestAnimationFrame(appendText);
            } else {
                readProgress.textContent = "LETTER DECRYPTED 🤍";
                readProgress.style.color = "var(--color-gold-400)";
            }
        }
        appendText();
    }

    // ==========================================
    // 14. ROTATING CINEMATIC ENDING QUOTES
    // ==========================================
    let quoteIndex = 0;
    const finalQuotesBox = document.getElementById("final-quotes-box");

    function rotateEndingQuote() {
        gsap.to(finalQuotesBox, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                finalQuotesBox.textContent = finalQuotesData[quoteIndex];
                gsap.to(finalQuotesBox, { opacity: 1, duration: 0.8 });
                quoteIndex = (quoteIndex + 1) % finalQuotesData.length;
            }
        });
    }

    setInterval(rotateEndingQuote, 12000);

    // ==========================================
    // 15. AUDIO ENGINE
    // ==========================================
    const audio = document.getElementById("audio-element");
    const playBtn = document.getElementById("music-play-btn");
    const playIcon = document.getElementById("play-icon");
    const disc = document.getElementById("music-disc");
    const visualizerBars = document.querySelectorAll(".visualizer-bar");

    visualizerBars.forEach(b => b.style.animationPlayState = 'paused');

    let isAudioPlaying = false;

    function toggleAudioPlayback() {
        if (isAudioPlaying) {
            audio.pause();
            playIcon.className = "fa-solid fa-play";
            disc.style.animationPlayState = 'paused';
            visualizerBars.forEach(b => b.style.animationPlayState = 'paused');
            isAudioPlaying = false;
        } else {
            audio.play().then(() => {
                playIcon.className = "fa-solid fa-pause";
                disc.style.animation = "spinRing 12s linear infinite";
                disc.style.animationPlayState = 'running';
                visualizerBars.forEach(b => b.style.animationPlayState = 'running');
                isAudioPlaying = true;
            }).catch(err => {
                console.log("Interaction barrier: ", err);
            });
        }
    }

    playBtn.addEventListener("click", toggleAudioPlayback);

    const giantHeart = document.getElementById("giant-heart");
    giantHeart.addEventListener("click", () => {
        toggleAudioPlayback();
        triggerCustomPopup("Acoustic parameters synchronized ❤️");
    });

    // ==========================================
    // 16. POPUP NOTIFICATIONS
    // ==========================================
    const popupAnchor = document.getElementById("popup-container");

    function triggerCustomPopup(specificText = null) {
        const popupMsg = specificText || popupsData[Math.floor(Math.random() * popupsData.length)];
        
        const popup = document.createElement("div");
        popup.className = "popup-card";
        popup.innerHTML = `
            <div class="popup-icon-wrapper">
                <i class="fa-solid fa-bell animate-pulse"></i>
            </div>
            <p class="popup-text">${popupMsg}</p>
        `;

        popupAnchor.appendChild(popup);
        
        gsap.to(popup, {
            x: 0,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.2)",
            onComplete: () => {
                setTimeout(() => {
                    gsap.to(popup, {
                        x: 100,
                        opacity: 0,
                        duration: 0.4,
                        onComplete: () => {
                            popup.remove();
                        }
                    });
                }, 5000);
            }
        });
    }

    function startPeriodicPopups() {
        setInterval(() => {
            if (Math.random() > 0.3) {
                triggerCustomPopup();
            }
        }, 24000);
    }

});