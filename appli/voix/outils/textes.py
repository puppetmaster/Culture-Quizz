# Tous les textes à enregistrer : clé -> texte à dire
import json,re,itertools
from faker.providers.person.fr_FR import Provider as P
D=json.load(open('jeu.json'))
plain=lambda t:re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200D\u2B00-\u2BFF]','',t).strip()
norm=lambda t:re.sub(r'(?:[^\w%°€×+−]|_)+',' ',t.lower()).strip()
R=dict(zip('II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI'.split(),'deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt vingt-et-un'.split()))
def ordi(w):return {'neuf':'neuvième','cinq':'cinquième','quatre':'quatrième'}.get(w,(w[:-1] if w[-1]=='e' else w)+'ième')
def dire(t):
    t=t.replace('\u00a0',' ').replace('\u202f',' ').replace('’',"'")
    t=re.sub(r'(?<=\d) (?=\d{3}\b)','',t)
    t=re.sub(r'\bIer\b','premier',t);t=re.sub(r'\bIre\b','première',t);t=re.sub(r'\b([XVI]+)e\b',lambda m:ordi(R[m[1]]) if m[1] in R else m[0],t)
    t=re.sub(r'\b([XVI]{2,})\b',lambda m:R.get(m[1],m[0]),t)
    t=re.sub(r'(\d+),(\d+) m\b',r'\1 mètres \2',t)
    for a,b in[(r'km/h','kilomètres à l\'heure'),(r'km/s','kilomètres par seconde'),(r'(?<=\d )m/s','mètres par seconde'),(r'(?<=\d )km\b','kilomètres'),(r'(?<=\d )cm\b','centimètres'),(r'(?<=\d )kg\b','kilos'),(r'(?<=\d )g\b','grammes'),(r'(?<=\d )m\b','mètres'),(r' ?°C',' degrés'),(r'°',' degrés'),(r'−(?=\d)','moins '),(r' %',' pour cent'),('×','fois'),(r' \+ ',' plus '),(r'\bADN\b','A D N'),('URSS','U R S S'),('CERN','cerne'),('ABBA','Abba'),(r'\bpH\b','P H'),('AB positif','A B positif'),('Wi-Fi','wifi'),('MoMA','Moma'),(r'\b([A-Z])\. (?=[A-Z])',r'\1 '),(r'(\d{4})-(\d{4})',r'\1, \2'),(r'[«»"]','')]:t=re.sub(a,b,t)
    return re.sub(r'\s+',' ',t).strip()
K={}
def add(t,d=None):
    t=plain(t);k=norm(t)
    if k and k not in K:K[k]=dire(d or t)
e=lambda n:f"{n} étape{'s' if n>1 else ''}"
for t in ["C'est parti !","Question finale, ça compte double !","Question finale, quatre étapes en jeu.","À toi","Bravo","ou paroi","Sentier, ou paroi ?","Tu as reçu une boule de neige : tu répondras à l'aveugle.","Tu peux aussi dire : la corde, ou : boule de neige.","Personne à viser : on ne vise que devant soi.","Tu n'as plus de boule de neige.","Sur qui ?","Tant pis, la boule a fondu dans la main.","Et maintenant, sentier, ou paroi ?","En paroi, avec la corde.","Plus de corde ! En paroi quand même.","Allez, par le sentier.","Quel lieu ?","Quel thème ?","On tire au sort.","En pause.","Le micro ne marche plus. Le jeu est en pause. Rien à faire au volant.","D'accord, bonne route. Je saute tes tours.","D'accord, bonne route.","Défi du refuge !","en scène.","Alors, réussi, ou raté ?","Pas de vote, pas d'étapes. On repart !","Bravo l'artiste ! 2 étapes de plus.","Raté, mais bravo quand même.","L'ascension est terminée !","Égalité entre","atteint le sommet","avec","Les prix du refuge !","sont en tête avec","est en tête avec","La marmotte affirme :","Vrai, ou faux ?","Les réponses sont sous la neige.","Les réponses sont sous la neige : choisis à l'aveugle.","Moitié-moitié !","Autre question !","Ce joker n'est plus disponible.","Je n'ai pas compris. Je répète.","On passe, pas de souci. La bonne réponse était :","La bonne réponse était :","On passe.","Raté.","La corde a tenu.","Paf !","Vrai","Faux","Il a repéré qui est en tête et vole le sandwich de","qui redescend d'une étape pour lui courir après.","montent de 2 étapes sans transpirer.","monte de 2 étapes sans transpirer.","Elle souffle une réponse à chaque question : vrai, ou faux ?","Bonjour ! En route pour le sommet. Quel animal siffle pour prévenir du danger ? La marmotte, bien sûr !","Meilleur moral de la cordée","Plus belle glissade","Star du refuge","Fan numéro un de la paroi","Casse-cou de la paroi","As de la boule de neige","Bonhomme de neige officiel","Grosse tête, petit sac","Prudence récompensée","Meilleur pique-nique","Plus belles chaussettes","Meilleure ambiance de cordée","Ami préféré des marmottes","Plus beau bonnet","Spécialiste du paysage"]:add(t)
add('ou','ou bien');add('et','ainsi que')
for i in range(1,11):add(f'Manche {i}')
for i in range(1,5):add(f'numéro {i}')
for n in range(1,5):
    for c in itertools.combinations('1234',n):add('Choisis un numéro : '+(', '.join(c[:-1])+', ou ' if n>1 else '')+c[-1])
for n in range(1,61):add(e(n))
for n in range(1,9):add(e(n)+' de plus');add(e(n)+' de moins');add('Sentier, '+e(n));add('ou paroi, '+e(n)+' ?')
for v in D['HALT'].values():add(v[0]);add(v[1])
for l in('DEFI','OK','KO','HOP','PAF'):
    for t in D[l]:add(t)
for t in D['TH'].values():add(t)
NOMS=set(P.first_names_female)|set(P.first_names_male)|set(D['AN'])|set("""Papa Maman Mamie Papi Papy Mamy Mamé Pépé Mémé Mémère Tonton Tata Tatie Parrain Marraine Bébé Nounou Mam's Frérot Cousin Cousine
Léo Gabriel Raphaël Raphael Louis Arthur Jules Maël Noah Adam Lucas Hugo Gabin Liam Sacha Aaron Léon Paul Nathan Eden Ethan Tom Isaac Théo Mohamed Noé Marius Victor Martin Mathis Naël Axel Robin Timéo Enzo Marceau Valentin Nino Eliott Elliot Eliot Nolan Malo Milo Antoine Samuel Augustin Gaspard Yanis Simon Clément Baptiste Maxence Maxime Alexis Alexandre Oscar Lyam Côme Amir Ibrahim Rayan Ayden Soan Mathéo Matteo Lenny Lorenzo Evan Rafael Diego Joseph Basile Ismaël Auguste Imran Kylian Killian Kilian Ilyes Tiago Thiago Esteban Mathieu Quentin Romain Florian Dylan Jordan Kevin Kévin Loïc Yann Yannick Erwan Ewen Titouan Gwendal Ronan Tanguy Corentin Bastien Rémi Damien Fabien Fabrice Cédric Cyril Ludovic Jérémy Jeremy Anthony Mickaël Mickael Michaël Gaël Gaëtan Guilhem Hervé Bruno Didier Pascal Serge Joël Lionel Alban Aurélien Benoit Christian Claude Éloi Eloi Émilien Félix Ferdinand Firmin Gauthier Gustave Hector Henry Ivan Jean-Pierre Jean-Paul Jean-Luc Jean-Marc Jean-Claude Jean-Michel Jean-Marie Jean-Philippe Jean-François Jean-Louis Jean-Jacques Pierre-Yves Marc-Antoine Karim Mehdi Mehmet Ali Omar Youssef Bilal Nassim Sofiane Samir Farid Kamel Rachid Ahmed Achille Ange Anatole Ambroise Armand Aubin Aymeric Bertille Boris Célestin César Charly Charlie Clovis Cyprien Donovan Edgar Elio Élie Elie Emeric Erik Eric Eliott Gianni Grégory Jonas Jonathan Johan Julian Justin Leny Lilian Loan Logan Loris Lou Loup Lubin Luca Luka Mahé Manu Marin Marvin Matéo Max Melvin Mika Nathanaël Nicolas Noa Owen Pablo Peter Sam Sami Sandro Swan Teddy Tim Tino Tony Ulysse Virgile Wassim Yohan Yoann Yvan Yvon Zacharie Zack
Zoé Emma Jade Louise Ambre Alba Alma Rose Romy Alice Anna Lina Chloé Léna Mia Agathe Juliette Julia Nina Lou Inaya Iris Léonie Jeanne Adèle Eva Éva Charlie Lola Victoire Olivia Giulia Margaux Margot Lucie Luna Lya Charlotte Inès Victoria Romane Manon Sofia Camille Ava Apolline Capucine Maya Mya Aya Elena Éléna Lyna Lana Alix Lily Lilou Lise Louna Louane Maëlle Maelys Maëlys Clara Sarah Nour Assia Yasmine Yasmina Fatima Leïla Leila Samia Nadia Malika Amina Aïcha Salomé Constance Gabrielle Joséphine Élise Elise Éloïse Eloïse Héloïse Hélène Heidi Garance Suzanne Simone Thaïs Théa Tessa Valentine Violette Zélie Célestine Clémentine Léa Lisa Laura Laure Laurie Marion Marie Marilou Mathilde Mélanie Mélissa Melina Mélina Morgane Myriam Nathalie Noémie Océane Pauline Rachel Rébecca Sandra Sandrine Séverine Solène Soline Stella Sylvie Tiphaine Vanessa Virginie Alexandra Alicia Amandine Anaëlle Andréa Angèle Angélique Annabelle Anne-Marie Anne-Sophie Annick Annie Ariane Armelle Astrid Aude Audrey Axelle Béatrice Bénédicte Bérénice Blanche Carine Karine Carla Carole Cassandra Cathy Chantal Cindy Clarisse Claudia Cléa Cléo Cloé Coline Colette Coralie Cynthia Danièle Daphné Delphine Diane Elsa Ella Ellie Émeline Emy Emmy Estelle Esther Eugénie Fanny Faustine Flavie Fleur Flora Flore Florence Françoise Gaëlle Ginette Gisèle Gwenaëlle Ingrid Irène Isaure Jessica Joanna Johanna Josiane Judith Justine Karima Katia Kelly Laetitia Laurine Léane Lena Liliane Line Liv Livia Lison Loane Lorie Lucile Lucille Ludivine Lydie Maeva Maéva Magali Maïa Mado Marielle Marine Marjorie Marlène Maud Maude Micheline Mila Milla Mireille Mona Muriel Mylène Nadine Naïma Nelly Ninon Norah Nora Odile Olga Ophélie Pascale Perrine Prune Rosalie Rita Roxane Sabrina Sasha Sidonie Sonia Tania Tatiana Tina Véra Yaëlle Yvette Yvonne Zohra Alexia Aline Alizée Amélie Philou Titi Lulu Loulou Doudou Juju Jojo Nono Nana Gégé Momo Mimi Lili Fifi Riri Kiki Zaza Caro Ben Seb Fred Steph Alex Nico Greg Flo Phil Dom Pat Cath Val Isa Véro Jo Joé Nath Mag Clem Clém Théa Titou""".split())
for n in sorted(NOMS):add(f'À toi, {n}');add(n);add(f'Bravo {n}',f'Bravo {n} !')
for x in D['base']+D['trip']:
    add(x['q'])
    for a in x['a']:add(a)
    if x.get('f'):add(x['f'])
    if x.get('pl'):add(x['pl']);add("Près d'ici : "+x['pl'])
if __name__=='__main__':
    print(len(K),sum(map(len,K.values())),len(NOMS));json.dump(K,open('textes.json','w'),ensure_ascii=False)
    for k,v in K.items():
        if re.search(r'\d.*(mètre|degr|fois|plus \d)|[A-Z] [A-Z] |quatorze|ième|premier',v) and len(v)<70:print(v,end=' | ')
