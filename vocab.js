/*
  Vokabeln passend zu „Camden Town 6" (Westermann, Allgemeine Ausgabe 2020 für Gymnasien, Klasse 6).
  Themen und Teile folgen dem Stoffverteilungsplan des Verlags; die Wortauswahl ist selbst
  zusammengestellt und nicht identisch mit dem Vokabelteil des Buchs.

  Format pro Zeile:   englisch = deutsch # Hinweis (optional)
  - Mehrere richtige Antworten mit " / " trennen.
  - Teile in Klammern sind optional, z. B. "(sich) ausleihen".
  - Hinweise nur auf Deutsch schreiben, damit sie die Lösung nicht verraten.
*/
window.CT6 = {
  themes: [
    {
      id: 't1', no: 1, title: 'Back to Camden Town', color: 'var(--t1)',
      parts: [
        { id: 't1-intro', title: 'Intro: Holiday postcards', list: `
postcard = die Postkarte
holiday = der Urlaub / die Ferien
summer holidays = die Sommerferien
to go on holiday = in Urlaub fahren / verreisen
to stay = bleiben / übernachten / wohnen # vorübergehend
abroad = im Ausland / ins Ausland
trip = der Ausflug / die Reise
journey = die Reise / die Fahrt
suitcase = der Koffer
to pack = packen
campsite = der Campingplatz
tent = das Zelt
caravan = der Wohnwagen
beach = der Strand
seaside = das Meer / die Küste # Urlaubsort am Meer
coast = die Küste
island = die Insel
mountain = der Berg
lake = der See
village = das Dorf
countryside = das Land / die Landschaft # ländliche Gegend
weather = das Wetter
sunny = sonnig
cloudy = bewölkt
rainy = regnerisch
windy = windig
foggy = neblig
temperature = die Temperatur
degree = das Grad # Temperatur
to sunbathe = sich sonnen
to go sightseeing = Sehenswürdigkeiten besichtigen
to relax = sich entspannen
souvenir = das Andenken / das Souvenir
Wish you were here! = Ich wünschte, du wärst hier!
See you soon! = Bis bald!
` },
        { id: 't1-a', title: 'Part A: Back from the holidays', list: `
adventure = das Abenteuer
cliff = die Klippe
rock = der Felsen
wave = die Welle
to climb = klettern
to dive = tauchen / springen # ins Wasser
wetsuit = der Neoprenanzug
helmet = der Helm
life jacket = die Schwimmweste
dangerous = gefährlich
safe = sicher / ungefährlich
brave = mutig
scared = verängstigt / ängstlich
exciting = aufregend / spannend
terrible = schrecklich / furchtbar
awesome = großartig / super
to enjoy = genießen
I can't stand ... = Ich kann ... nicht ausstehen.
I don't mind ... = ... macht mir nichts aus.
I'm keen on ... = Ich mag ... sehr. / Ich bin scharf auf ...
yesterday = gestern
last week = letzte Woche
ago = vor # zeitlich: vor zwei Tagen
to happen = passieren / geschehen
suddenly = plötzlich
at first = zuerst / anfangs
in the end = am Ende / schließlich
luckily = zum Glück / glücklicherweise
to rescue = retten
to fall = fallen / stürzen
to hurt = verletzen / wehtun
to get lost = sich verlaufen / sich verirren
to visit = besuchen
to be back = zurück sein
` },
        { id: 't1-b', title: 'Part B: Trouble at William Ellis', list: `
trouble = der Ärger / die Schwierigkeiten
to be in trouble = Ärger haben / in Schwierigkeiten sein
rule = die Regel
to break a rule = eine Regel brechen
to have to = müssen
to be allowed to = dürfen
mustn't = nicht dürfen
detention = das Nachsitzen
head teacher = der Schulleiter / die Schulleiterin
to switch off = ausschalten
to switch on = einschalten
to take away = wegnehmen
punishment = die Strafe
to punish = bestrafen
fair = fair / gerecht
unfair = unfair / ungerecht
to apologise = sich entschuldigen
I'm really sorry. = Es tut mir wirklich leid.
It won't happen again. = Es wird nicht wieder vorkommen.
That's OK. = Schon gut. / Das ist in Ordnung.
angry = wütend / verärgert
upset = aufgebracht / bestürzt
embarrassed = verlegen / peinlich berührt
worried = besorgt
nervous = nervös
to agree = zustimmen / einer Meinung sein
to disagree = nicht zustimmen / anderer Meinung sein
I think so too. = Das finde ich auch. / Das denke ich auch.
That's true. = Das stimmt.
I'm not sure. = Ich bin (mir) nicht sicher.
to be late = zu spät kommen / sich verspäten
to explain = erklären
fault = die Schuld / der Fehler
It wasn't my fault. = Es war nicht meine Schuld.
truth = die Wahrheit
to tell the truth = die Wahrheit sagen
to lie = lügen
to forget = vergessen
` },
        { id: 't1-photo', title: 'Photo tour: Holidays in Britain', list: `
Great Britain = Großbritannien
the United Kingdom = das Vereinigte Königreich
Scotland = Schottland
Northern Ireland = Nordirland
landscape = die Landschaft
castle = die Burg / das Schloss
lighthouse = der Leuchtturm
harbour = der Hafen
hill = der Hügel
valley = das Tal
waterfall = der Wasserfall
path = der Weg / der Pfad
to go hiking = wandern gehen / wandern
view = die Aussicht / der Blick
famous = berühmt
popular = beliebt
to be worth a visit = einen Besuch wert sein
area = die Gegend / das Gebiet
north = der Norden
south = der Süden
east = der Osten
west = der Westen
loch = der See # in Schottland
` },
        { id: 't1-verbs', title: 'Extra: Simple past (unregelmäßige Verben)', list: `
was / were = war / waren # be → simple past
went = ging / fuhr # go → simple past
had = hatte # have → simple past
saw = sah # see → simple past
did = tat / machte # do → simple past
got = bekam / holte # get → simple past
made = machte / stellte her # make → simple past
took = nahm # take → simple past
came = kam # come → simple past
ate = aß # eat → simple past
drank = trank # drink → simple past
swam = schwamm # swim → simple past
bought = kaufte # buy → simple past
found = fand # find → simple past
gave = gab # give → simple past
knew = wusste / kannte # know → simple past
left = verließ / ging weg # leave → simple past
lost = verlor # lose → simple past
met = traf # meet → simple past
ran = rannte / lief # run → simple past
said = sagte # say → simple past
sat = saß # sit → simple past
slept = schlief # sleep → simple past
spoke = sprach # speak → simple past
stood = stand # stand → simple past
told = erzählte / sagte # tell → simple past
thought = dachte # think → simple past
wrote = schrieb # write → simple past
won = gewann # win → simple past
fell = fiel # fall → simple past
felt = fühlte # feel → simple past
forgot = vergaß # forget → simple past
began = begann # begin → simple past
brought = brachte # bring → simple past
caught = fing # catch → simple past
flew = flog # fly → simple past
heard = hörte # hear → simple past
kept = behielt # keep → simple past
rode = ritt / fuhr # ride → simple past
sang = sang # sing → simple past
taught = unterrichtete / brachte bei # teach → simple past
threw = warf # throw → simple past
wore = trug # wear → simple past (Kleidung)
broke = brach / zerbrach # break → simple past
became = wurde # become → simple past
could = konnte # can → simple past
put = legte / stellte # put → simple past
read = las # read → simple past
` }
      ]
    },
    {
      id: 't2', no: 2, title: 'Celebrations', color: 'var(--t2)',
      parts: [
        { id: 't2-intro', title: 'Intro: Festivals around the year', list: `
celebration = die Feier / das Fest
to celebrate = feiern
festival = das Fest / das Festival
tradition = die Tradition / der Brauch
traditional = traditionell
Christmas Eve = der Heiligabend
Christmas Day = der erste Weihnachtsfeiertag
Boxing Day = der zweite Weihnachtsfeiertag
Father Christmas = der Weihnachtsmann
stocking = der Strumpf # an Weihnachten
Christmas cracker = das Knallbonbon
decorations = die Dekoration / der Schmuck
to decorate = schmücken / dekorieren
New Year's Eve = Silvester
Easter = Ostern
Easter egg = das Osterei
Mother's Day = der Muttertag
Pancake Day = der Pfannkuchentag # Fastnachtsdienstag
festival of lights = das Lichterfest
present = das Geschenk
to wrap = einpacken
candle = die Kerze
fireworks = das Feuerwerk
parade = die Parade / der Umzug
costume = das Kostüm / die Verkleidung
to dress up = sich verkleiden
season = die Jahreszeit
autumn = der Herbst
religion = die Religion
religious = religiös
maybe = vielleicht
I guess ... = Ich schätze ... / Ich vermute ...
I prefer ... = Ich mag ... lieber. / Ich bevorzuge ...
I think it's ... = Ich glaube, es ist ...
` },
        { id: 't2-a', title: 'Part A: Get ready to party', list: `
to have a party = eine Party feiern / eine Party geben
to invite = einladen
invitation = die Einladung
guest = der Gast
to plan = planen
to prepare = vorbereiten
preparation = die Vorbereitung
shopping list = die Einkaufsliste
snack = der Snack / der Imbiss
crisps = die Chips
lemonade = die Limonade
juice = der Saft
balloon = der Luftballon
to bake = backen
flour = das Mehl
sugar = der Zucker
a few = ein paar / einige # zählbar
a little = ein wenig / ein bisschen # nicht zählbar
much = viel # nicht zählbar
many = viele # zählbar
How much ...? = Wie viel ...?
How many ...? = Wie viele ...?
enough = genug
a lot of = viel / viele
excited = aufgeregt # vor Freude
bored = gelangweilt
disappointed = enttäuscht
jealous = eifersüchtig / neidisch
to look forward to = sich freuen auf
to have fun = Spaß haben
secret = das Geheimnis
to keep a secret = ein Geheimnis bewahren
message = die Nachricht
to text = eine Nachricht schicken / simsen
to bring = bringen / mitbringen
to borrow = (sich) ausleihen
to lend = (ver)leihen
to tidy up = aufräumen
How about ...? = Wie wäre es mit ...?
Why don't we ...? = Warum ... wir nicht ...?
Good idea! = Gute Idee!
` },
        { id: 't2-b', title: 'Part B: Bonfire Night', list: `
bonfire = das Lagerfeuer / das Freudenfeuer
sparkler = die Wunderkerze
rocket = die Rakete
gunpowder = das Schießpulver
plot = die Verschwörung / der Plan
to blow up = in die Luft sprengen
Parliament = das Parlament
king = der König
history = die Geschichte # Vergangenheit
to remember = sich erinnern (an)
to burn = brennen / verbrennen
smoke = der Rauch
loud = laut
quiet = leise / ruhig
bright = hell
noise = der Lärm / das Geräusch
toffee apple = der Liebesapfel / der kandierte Apfel
gloves = die Handschuhe
scarf = der Schal
careful = vorsichtig
safety = die Sicherheit
better = besser
best = am besten / der beste / die beste / das beste
worse = schlechter / schlimmer
worst = am schlechtesten / am schlimmsten
more = mehr
most = am meisten / die meisten
than = als # bei Vergleichen
as ... as = so ... wie
not as ... as = nicht so ... wie
to compare = vergleichen
the same = derselbe / dieselbe / dasselbe / gleich
different = anders / verschieden
first = zuerst
then = dann
after that = danach
finally = schließlich / endlich
while = während
` },
        { id: 't2-read', title: 'Reading tour: Surprise!', list: `
surprise = die Überraschung
surprised = überrascht
diary = das Tagebuch
diary entry = der Tagebucheintrag
Dear Diary, = Liebes Tagebuch,
feeling = das Gefühl
to feel = (sich) fühlen
proud = stolz
shocked = schockiert
lonely = einsam
confused = verwirrt
relieved = erleichtert
to cry = weinen
to laugh = lachen
to smile = lächeln
to shout = schreien / rufen
to whisper = flüstern
tear = die Träne
unexpected = unerwartet
` }
      ]
    },
    {
      id: 't3', no: 3, title: 'London', color: 'var(--t3)',
      parts: [
        { id: 't3-intro', title: 'Intro: Sightseeing in London', list: `
sights = die Sehenswürdigkeiten
sightseeing tour = die Stadtrundfahrt / die Besichtigungstour
tourist = der Tourist / die Touristin
tourist attraction = die Touristenattraktion
capital = die Hauptstadt
the Thames = die Themse
bridge = die Brücke
tower = der Turm
palace = der Palast
cathedral = die Kathedrale / der Dom
monument = das Denkmal
statue = die Statue
square = der Platz
gallery = die Galerie
double-decker = der Doppeldeckerbus
the Underground = die U-Bahn # in London
ticket = die Fahrkarte / die Eintrittskarte
map = die Karte / der Stadtplan
guidebook = der Reiseführer # Buch
audio guide = der Audioguide
entrance = der Eingang
exit = der Ausgang
opening times = die Öffnungszeiten
crowded = überfüllt / voller Menschen
huge = riesig
ancient = uralt / sehr alt
big wheel = das Riesenrad
crown = die Krone
guard = die Wache / der Wächter
century = das Jahrhundert
to be built = gebaut werden
to look around = sich umsehen
` },
        { id: 't3-a', title: 'Part A: Surprise, surprise', list: `
already = schon / bereits
just = gerade (eben)
never = nie / niemals
ever = je / jemals
not ... yet = noch nicht
yet = schon # in Fragen
Have you ever ...? = Hast du jemals ...? / Warst du jemals ...?
I've never been to ... = Ich war noch nie in ...
to suggest = vorschlagen
suggestion = der Vorschlag
Shall we ...? = Sollen wir ...?
What about ...? = Was ist mit ...? / Wie wäre es mit ...?
I'd rather ... = Ich würde lieber ...
That sounds great! = Das klingt toll!
I don't think that's a good idea. = Ich glaube nicht, dass das eine gute Idee ist.
OK, let's do that. = Okay, machen wir das.
to decide = (sich) entscheiden / beschließen
decision = die Entscheidung
to choose = (aus)wählen
perhaps = vielleicht
It might be ... = Es könnte ... sein.
It must be ... = Es muss ... sein.
cousin = der Cousin / die Cousine
to arrive = ankommen
airport = der Flughafen
to wait for = warten auf
to recognise = erkennen / wiedererkennen
unbelievable = unglaublich
to guess = raten / schätzen
guessing game = das Ratespiel
voice message = die Sprachnachricht
to record = aufnehmen
` },
        { id: 't3-b', title: 'Part B: Lost in London', list: `
to be lost = sich verirrt haben / verloren sein
direction = die Richtung
to ask the way = nach dem Weg fragen
How do I get to ...? = Wie komme ich zu ...? / Wie komme ich nach ...?
Go straight on. = Geh geradeaus.
Turn left. = Bieg links ab. / Biege links ab.
Turn right. = Bieg rechts ab. / Biege rechts ab.
the first turning on the left = die erste Abzweigung links
on the corner = an der Ecke
opposite = gegenüber
crossroads = die Kreuzung
traffic lights = die Ampel
roundabout = der Kreisverkehr
pavement = der Bürgersteig / der Gehweg
to cross = überqueren
along = entlang
past = vorbei an
far = weit
near = nahe / in der Nähe von
detective = der Detektiv / die Detektivin
case = der Fall
to solve = lösen
mystery = das Rätsel / das Geheimnis
clue = der Hinweis / die Spur
magnifying glass = die Lupe
to follow = folgen
to find out = herausfinden
police officer = der Polizist / die Polizistin
frightened = erschrocken / verängstigt
to panic = in Panik geraten
..., isn't it? = ..., nicht wahr? / ..., oder?
battery = der Akku / die Batterie
to charge = aufladen
review = die Bewertung / die Rezension
to recommend = empfehlen
mine = meiner / meine / meins
yours = deiner / deine / deins
ours = unserer / unsere / unseres
theirs = ihrer / ihre / ihres
` },
        { id: 't3-verbs', title: 'Extra: Present perfect (Partizipien)', list: `
been = gewesen # be → past participle
gone = gegangen / gefahren # go → past participle
seen = gesehen # see → past participle
done = getan / gemacht # do → past participle
eaten = gegessen # eat → past participle
taken = genommen # take → past participle
written = geschrieben # write → past participle
given = gegeben # give → past participle
known = gewusst / gekannt # know → past participle
spoken = gesprochen # speak → past participle
broken = gebrochen / kaputt gemacht # break → past participle
forgotten = vergessen # forget → past participle
chosen = gewählt / ausgesucht # choose → past participle
driven = gefahren # drive → past participle
ridden = geritten / gefahren # ride → past participle
flown = geflogen # fly → past participle
swum = geschwommen # swim → past participle
sung = gesungen # sing → past participle
begun = begonnen # begin → past participle
drunk = getrunken # drink → past participle
run = gerannt / gelaufen # run → past participle
come = gekommen # come → past participle
become = geworden # become → past participle
made = gemacht / hergestellt # make → past participle
had = gehabt # have → past participle
bought = gekauft # buy → past participle
brought = gebracht # bring → past participle
thought = gedacht # think → past participle
caught = gefangen # catch → past participle
found = gefunden # find → past participle
lost = verloren # lose → past participle
left = verlassen / weggegangen # leave → past participle
met = getroffen # meet → past participle
told = erzählt / gesagt # tell → past participle
sold = verkauft # sell → past participle
sent = geschickt / gesendet # send → past participle
slept = geschlafen # sleep → past participle
won = gewonnen # win → past participle
heard = gehört # hear → past participle
said = gesagt # say → past participle
got = bekommen # get → past participle
worn = getragen # wear → past participle
thrown = geworfen # throw → past participle
` }
      ]
    },
    {
      id: 't4', no: 4, title: 'School clubs', color: 'var(--t4)',
      parts: [
        { id: 't4-intro', title: 'Intro: Join in!', list: `
school club = die Schul-AG
club = der Klub / die AG / der Verein
to join = beitreten / mitmachen
member = das Mitglied
to take part in = teilnehmen an
after-school activity = die Nachmittagsaktivität / die AG
drama club = die Theater-AG
choir = der Chor
orchestra = das Orchester
chess = das Schach
coding = das Programmieren
art = die Kunst
gardening = die Gartenarbeit
photography = die Fotografie
team = die Mannschaft / das Team
practice = das Training / die Übung
to practise = üben / trainieren
once a week = einmal pro Woche / einmal in der Woche
twice a week = zweimal pro Woche / zweimal in der Woche
every Tuesday = jeden Dienstag
to be good at = gut sein in
to be interested in = sich interessieren für
skill = die Fähigkeit
to improve = verbessern
to try out = ausprobieren
I'd like to ... = Ich würde gern ...
I'm into ... = Ich stehe auf ... / Ich mag ... sehr
to make friends = Freunde finden
` },
        { id: 't4-a', title: 'Part A: What will George do?', list: `
job = der Beruf / der Job / die Arbeit
future = die Zukunft
in the future = in der Zukunft
will = werden # Zukunft
won't = nicht werden # Zukunft
probably = wahrscheinlich
to become = werden # einen Beruf
to grow up = aufwachsen / erwachsen werden
when I grow up = wenn ich erwachsen bin
dream job = der Traumberuf
doctor = der Arzt / die Ärztin
nurse = der Krankenpfleger / die Krankenpflegerin / die Krankenschwester
vet = der Tierarzt / die Tierärztin
firefighter = der Feuerwehrmann / die Feuerwehrfrau
engineer = der Ingenieur / die Ingenieurin
scientist = der Wissenschaftler / die Wissenschaftlerin
programmer = der Programmierer / die Programmiererin
pilot = der Pilot / die Pilotin
chef = der Koch / die Köchin
hairdresser = der Friseur / die Friseurin
shop assistant = der Verkäufer / die Verkäuferin
mechanic = der Mechaniker / die Mechanikerin
architect = der Architekt / die Architektin
journalist = der Journalist / die Journalistin
lawyer = der Anwalt / die Anwältin
farmer = der Landwirt / die Landwirtin / der Bauer / die Bäuerin
office = das Büro
to earn = verdienen
to work with animals = mit Tieren arbeiten
to help people = Menschen helfen
` },
        { id: 't4-b', title: "Part B: It's showtime", list: `
show = die Show / die Vorstellung
musical = das Musical
stage = die Bühne
on stage = auf der Bühne
audience = das Publikum
performance = die Aufführung / der Auftritt
to perform = auftreten / aufführen
rehearsal = die Probe # Theater
to rehearse = proben
lyrics = der Liedtext / der Songtext
singer = der Sänger / die Sängerin
voice = die Stimme
instrument = das Instrument
drums = das Schlagzeug
guitar = die Gitarre
piano = das Klavier
violin = die Geige
curtain = der Vorhang
to clap = klatschen
applause = der Beifall / der Applaus
stage fright = das Lampenfieber
confident = selbstbewusst / zuversichtlich
loudly = laut # Adverb
quietly = leise # Adverb
carefully = vorsichtig / sorgfältig # Adverb
happily = fröhlich / glücklich # Adverb
sadly = traurig # Adverb
well = gut # Adverb
badly = schlecht # Adverb
quickly = schnell # Adverb mit -ly
slowly = langsam # Adverb
beautifully = wunderschön # Adverb
nervously = nervös # Adverb
perfectly = perfekt # Adverb
hard = hart / fleißig # Adverb
fast = schnell # Adjektiv und Adverb, ohne -ly
` },
        { id: 't4-read', title: 'Reading tour: A play', list: `
play = das Theaterstück
scene = die Szene
character = die Figur # in einer Geschichte
role = die Rolle
line = die Zeile / der Text # einer Rolle
to act = schauspielern / spielen
director = der Regisseur / die Regisseurin
script = das Skript / das Drehbuch
to read aloud = laut vorlesen
hero = der Held / die Heldin
villain = der Bösewicht
comedy = die Komödie
to pretend = so tun, als ob
to laugh at = auslachen / lachen über
` }
      ]
    },
    {
      id: 't5', no: 5, title: 'School trips', color: 'var(--t5)',
      parts: [
        { id: 't5-intro', title: 'Intro: Out and about', list: `
school trip = die Klassenfahrt / der Schulausflug
out and about = unterwegs
youth hostel = die Jugendherberge
dormitory = der Schlafsaal
bunk bed = das Etagenbett
sleeping bag = der Schlafsack
rucksack = der Rucksack
torch = die Taschenlampe
coach = der Reisebus
to travel = reisen
outdoor activities = Aktivitäten im Freien
canoeing = das Kanufahren
rock climbing = das Klettern # am Felsen
orienteering = der Orientierungslauf
zip line = die Seilrutsche
theme park = der Freizeitpark
farm = der Bauernhof
forest = der Wald
comment = der Kommentar
to post = posten / veröffentlichen
to be homesick = Heimweh haben
to share a room = sich ein Zimmer teilen
to miss = vermissen / verpassen
the best thing about ... = das Beste an ...
` },
        { id: 't5-a', title: 'Part A: The trip to Dartmoor', list: `
moor = das Moor / die Heide
national park = der Nationalpark
ranger = der Ranger / die Rangerin
environment = die Umwelt
to protect = schützen
protection = der Schutz
nature = die Natur
wildlife = die Tierwelt / wild lebende Tiere
sheep = das Schaf / die Schafe
plant = die Pflanze
rubbish = der Müll / der Abfall
litter = der Abfall # herumliegender Müll
bin = der Mülleimer
to drop litter = Müll fallen lassen / Müll wegwerfen
to recycle = recyceln / wiederverwerten
plastic = das Plastik
to waste = verschwenden
energy = die Energie
to save = sparen / retten
pollution = die Umweltverschmutzung
climate = das Klima
to be able to = können / in der Lage sein
had to = musste / mussten
needn't = nicht müssen / nicht brauchen
to stay on the path = auf dem Weg bleiben
compass = der Kompass
ID card = der Ausweis
muddy = schlammig / matschig
boots = die Stiefel
to get wet = nass werden
mist = der Nebel # leichter Nebel
` },
        { id: 't5-b', title: 'Part B: The Mill', list: `
mill = die Mühle
letter = der Brief
Dear ... = Liebe ... / Lieber ...
Best wishes = Viele Grüße / Beste Grüße
if = wenn / falls
advice = der Rat / die Ratschläge
to give advice = Rat geben / Ratschläge geben
You should ... = Du solltest ...
You shouldn't ... = Du solltest nicht ...
to promise = versprechen
to make noise = Lärm machen
lights out = die Nachtruhe / Licht aus
midnight = die Mitternacht
ghost = das Gespenst / der Geist
haunted house = das Spukhaus
spooky = gruselig / unheimlich
strange = seltsam / merkwürdig
footstep = der Schritt
stairs = die Treppe
to knock = klopfen
to creep = schleichen
to hide = (sich) verstecken
in the dark = im Dunkeln
to be afraid of = Angst haben vor
to scream = schreien # vor Angst
I bet ... = Ich wette ...
opinion = die Meinung
in my opinion = meiner Meinung nach
classmate = der Mitschüler / die Mitschülerin / der Klassenkamerad / die Klassenkameradin
to describe = beschreiben
helpful = hilfsbereit
shy = schüchtern
clever = klug / schlau
lazy = faul
polite = höflich
rude = unhöflich / frech
` }
      ]
    },
    {
      id: 't6', no: 6, title: 'Summer in the city', optional: true, color: 'var(--t6)',
      parts: [
        { id: 't6-intro', title: 'Intro: Summer courses', list: `
summer course = der Sommerkurs
course = der Kurs
to sign up for = sich anmelden für
beginner = der Anfänger / die Anfängerin
advanced = fortgeschritten
workshop = der Workshop / die Werkstatt
summer camp = das Ferienlager / das Sommercamp
to spend time = Zeit verbringen
for free = kostenlos / umsonst
price = der Preis
to cost = kosten
age = das Alter
to book = buchen
I can't wait! = Ich kann es kaum erwarten!
heatwave = die Hitzewelle
sunscreen = die Sonnencreme
sunglasses = die Sonnenbrille
outdoor pool = das Freibad
to hang out = abhängen / rumhängen
to get bored = sich langweilen
` },
        { id: 't6-a', title: 'Part A: The charity run', list: `
charity = die Wohltätigkeitsorganisation / der wohltätige Zweck
for charity = für einen guten Zweck
charity run = der Spendenlauf
to raise money = Geld sammeln / Spenden sammeln
to donate = spenden
donation = die Spende
to sponsor = sponsern / unterstützen
race = das Rennen / der Wettlauf
runner = der Läufer / die Läuferin
finish line = die Ziellinie
to cheer = jubeln / anfeuern
medal = die Medaille
exhausted = erschöpft
out of breath = außer Atem
to give up = aufgeben
to keep going = weitermachen / durchhalten
to reply = antworten / erwidern
to mumble = murmeln / nuscheln
to add = hinzufügen
to admit = zugeben
to complain = sich beschweren
to call out = rufen / ausrufen
to wonder = sich fragen
point of view = die Sichtweise / der Standpunkt
perspective = die Perspektive
` },
        { id: 't6-b', title: 'Part B: Notting Hill Carnival', list: `
carnival = der Karneval
Caribbean = karibisch / die Karibik
multicultural = multikulturell
culture = die Kultur
float = der Festwagen
feather = die Feder
colourful = bunt / farbenfroh
crowd = die Menschenmenge
street party = das Straßenfest
food stall = der Essensstand
spicy = scharf / würzig # Essen
to taste = schmecken / probieren
delicious = lecker / köstlich
rhythm = der Rhythmus
atmosphere = die Atmosphäre / die Stimmung
community = die Gemeinschaft
immigrant = der Einwanderer / die Einwanderin
to come from = kommen aus / stammen aus
to be proud of = stolz sein auf
to take place = stattfinden
to dance = tanzen
radio report = der Radiobericht
` }
      ]
    }
  ]
};
