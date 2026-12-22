/* Bonus raundu: t=qayda, g=vurulmalı, b=vurulmamalı */
const B=[
{t:"Yalnız düzgün yazılmış `print` əmrlərini vur",g:['print("a")',"print('a')","print(5)","print()",'print("x y")'],b:['Print("a")',"print(\"a')",'print("a"','print"a"','prnt("a")']},
{t:"Yalnız düzgün dəyişən adlarını vur",g:["message_1","_ad","yas2","user_name","x"],b:["1_message","ad soyad","yas-2","class","2x"]},
{t:"`a = [3, 1, 2]`. Siyahını həqiqətən dəyişənləri vur",g:["a.append(1)","a.sort()","a.pop()","del a[0]","a.reverse()"],b:["sorted(a)","len(a)","a[0]","a[-1]","print(a)"]},
{t:"Düz 3 elementi olanları vur",g:["range(3)","range(1, 4)","[1, 2, 3]","(5, 6, 7)","range(0, 6, 2)"],b:["range(1, 3)","range(4)","[1, 2]","(5, 6)","range(0, 3, 2)"]},
{t:"Nəticəsi `True` olanları vur",g:["5 == 5","3 != 4","2 <= 2","'a' in 'abc'","not False"],b:["'A' == 'a'","5 > 5","4 != 4","bool([])","not True"]},
{t:"`d = {'a': 1}`. Xətasız işləyənləri vur",g:["d['a']","d['b'] = 2","d.items()","d.keys()","del d['a']"],b:["d['z']","d.append(1)","d[0]","d.sort()","d.pop()"]},
{t:"Qalığı 1 olanları vur",g:["7 % 3","5 % 2","9 % 4","10 % 3","1 % 5"],b:["6 % 3","8 % 3","4 % 2","5 % 3","7 % 4"]},
{t:"`def f(a, b=2):` üçün xətasız çağırışları vur",g:["f(1)","f(1, 5)","f(a=1)","f(b=3, a=1)","f(1, b=4)"],b:["f()","f(b=3)","f(1, 2, 3)","f(c=1)","f(1, a=2)"]},
{t:"Sinif adı qaydası ilə yazılanları vur",g:["Dog","ElectricCar","MyUser","Car","GameStats"],b:["dog","electric_car","myUser","car_2","game_stats"]},
{t:"Python-da həqiqətən olan xətaları vur",g:["KeyError","TypeError","ValueError","IndexError","NameError"],b:["ListError","PrintError","FileError","NumberError","LoopError"]},
{t:"Avtomatik işləyən test metodlarını vur",g:["test_ad","test_cem","test_login","test_user","test_city"],b:["ad_test","check_ad","run_test","my_test","city_check"]},
{t:"Pygame-də həqiqətən olan sabitləri vur",g:["KEYDOWN","KEYUP","QUIT","K_RIGHT","K_SPACE"],b:["KEYPRESS","EXIT","K_GO","KEYLEFT","FIRE"]},
{t:"Pygame `Group` metodlarını vur",g:["add()","empty()","update()","draw()","copy()"],b:["append()","pop()","sort()","insert()","print()"]},
{t:"Nəticəsi 50 olanları vur",g:["round(47, -1)","round(52, -1)","round(51, -1)","round(49, -1)","round(54, -1)"],b:["round(44, -1)","round(56, -1)","round(38, -1)","round(61, -1)","round(43, -1)"]}
];
/* Keşikçilər: fəsil → düzgün ardıcıllıqla sətirlər */
const G={
4:{n:"Siyahı keşikçisi",t:"Kvadratları siyahıya yığıb sonda bir dəfə çap et. Çıxış: `[1, 4, 9]`",l:["squares = []","for v in range(1, 4):","    squares.append(v**2)","print(squares)"]},
8:{n:"Funksiya keşikçisi",t:"Ədədin cüt və ya tək olduğunu qaytaran funksiya yaz, sonra çağır. Çıxış: `cüt`",l:["def yoxla(n):","    if n % 2 == 0:","        return 'cüt'","    return 'tək'","print(yoxla(8))"]},
11:{n:"Fayl keşikçisi",t:"Faylı təhlükəsiz oxu: yoxdursa xəbər ver, varsa mətni çap et",l:["try:","    with open('ad.txt') as f:","        metn = f.read()","except FileNotFoundError:","    print('Fayl yoxdur')","else:","    print(metn)"]},
14:{n:"Oyun keşikçisi",t:"Pygame oyununu qur: başlat, pəncərə aç, sonra dövrdə hadisələr, hərəkət, çəkiliş",l:["pygame.init()","screen = pygame.display.set_mode((1200, 800))","while True:","    check_events()","    ship.update()","    update_screen()"]}
};
