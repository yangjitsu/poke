const pokemonMap = {
    "피카츄":"pikachu",
    "라이츄":"raichu",

    "이상해씨":"bulbasaur",
    "이상해풀":"ivysaur",
    "이상해꽃":"venusaur",

    "파이리":"charmander",
    "리자드":"charmeleon",
    "리자몽":"charizard",

    "꼬부기":"squirtle",
    "어니부기":"wartortle",
    "거북왕":"blastoise",

    "버터플":"butterfree",

    "푸린":"jigglypuff",
    "푸크린":"wigglytuff",

    "식스테일":"vulpix",
    "나인테일":"ninetales",

    "나옹":"meowth",
    "페르시온":"persian",

    "고라파덕":"psyduck",
    "골덕":"golduck",

    "가디":"growlithe",
    "윈디":"arcanine",

    "캐이시":"abra",
    "윤겔라":"kadabra",
    "후딘":"alakazam",

    "알통몬":"machop",
    "근육몬":"machoke",
    "괴력몬":"machamp",

    "고오스":"gastly",
    "고우스트":"haunter",
    "팬텀":"gengar",

    "잉어킹":"magikarp",
    "갸라도스":"gyarados",

    "라프라스":"lapras",

    "메타몽":"ditto",

    "이브이":"eevee",
    "샤미드":"vaporeon",
    "쥬피썬더":"jolteon",
    "부스터":"flareon",

    "잠만보":"snorlax",

    "프리져":"articuno",
    "썬더":"zapdos",
    "파이어":"moltres",

    "망나뇽":"dragonite",

    "뮤츠":"mewtwo",
    "뮤":"mew"
};

function searchPokemon(){

    const input =
    document
    .getElementById("pokemonInput")
    .value
    .trim();

    let englishName =
    pokemonMap[input];

    if(!englishName){

        const number =
        parseInt(input);

        if(number >= 1 && number <= 151){
            englishName = number;
        }
        else{
            alert(
            "포켓몬 이름 또는 도감번호(1~151)를 입력하세요."
            );
            return;
        }
    }

    localStorage.setItem(
        "pokemon",
        englishName
    );

    location.href =
    "result.html";
}

document
.getElementById("searchBtn")
.addEventListener(
    "click",
    searchPokemon
);

document
.getElementById("pokemonInput")
.addEventListener(
    "keydown",
    function(e){

        if(e.key === "Enter"){
            searchPokemon();
        }

    }
);