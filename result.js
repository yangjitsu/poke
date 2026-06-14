const pokemon =
localStorage.getItem("pokemon");

async function loadPokemon() {

    try {

        const pokemonRes =
        await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemon}`
        );

        const pokemonData =
        await pokemonRes.json();

        const speciesRes =
        await fetch(
        pokemonData.species.url
        );

        const speciesData =
        await speciesRes.json();

        const koreanName =
        speciesData.names.find(
            n => n.language.name === "ko"
        )?.name || pokemonData.name;

        const englishName =
        speciesData.names.find(
            n => n.language.name === "en"
        )?.name || pokemonData.name;

        const japaneseName =
        speciesData.names.find(
            n => n.language.name === "ja-Hrkt"
        )?.name || pokemonData.name;

        const koreanDescription =
        speciesData.flavor_text_entries.find(
            entry =>
            entry.language.name === "ko"
        )?.flavor_text
        ?.replace(/\n/g," ")
        ?.replace(/\f/g," ")
        || "도감 설명이 없습니다.";

        const totalStat =
        pokemonData.stats.reduce(
            (sum, stat) =>
            sum + stat.base_stat,
            0
        );

        const typeMap = {
            electric:"전기",
            fire:"불꽃",
            water:"물",
            grass:"풀",
            poison:"독",
            flying:"비행",
            psychic:"에스퍼",
            normal:"노말",
            bug:"벌레",
            rock:"바위",
            ghost:"고스트",
            dragon:"드래곤",
            ice:"얼음",
            fighting:"격투",
            ground:"땅"
        };

        const types =
        pokemonData.types.map(t => `
            <span class="type ${t.type.name}">
                ${typeMap[t.type.name] || t.type.name}
            </span>
        `).join("");

        document
        .getElementById("pokemonInfo")
        .innerHTML = `

        <div class="pokemon-card">

            <h1>
                ${koreanName}
            </h1>

            <p class="sub-name">
                English : ${englishName}
            </p>

            <p class="sub-name">
                日本語 : ${japaneseName}
            </p>

            <p class="number">
                No.${String(
                    pokemonData.id
                ).padStart(3,"0")}
            </p>

            <img
            class="pokemon-image"
            src="${
                pokemonData.sprites.other[
                "official-artwork"
                ].front_default
            }"
            alt="${koreanName}"
            >

            <div class="info-box">

                <h2>📋 기본 정보</h2>

                <p>
                    <strong>타입</strong>
                    <br><br>
                    ${types}
                </p>

                <p>
                    <strong>키</strong>
                    <br>
                    ${(pokemonData.height/10).toFixed(1)} m
                </p>

                <p>
                    <strong>몸무게</strong>
                    <br>
                    ${(pokemonData.weight/10).toFixed(1)} kg
                </p>

            </div>

            <div class="stats-box">

                <h2>📊 능력치</h2>

                <p>HP : ${pokemonData.stats[0].base_stat}</p>
                <p>공격 : ${pokemonData.stats[1].base_stat}</p>
                <p>방어 : ${pokemonData.stats[2].base_stat}</p>
                <p>특수공격 : ${pokemonData.stats[3].base_stat}</p>
                <p>특수방어 : ${pokemonData.stats[4].base_stat}</p>
                <p>스피드 : ${pokemonData.stats[5].base_stat}</p>

                <hr>

                <h3>
                    종족값 합계 :
                    ${totalStat}
                </h3>

            </div>

            <div class="description-box">

                <h2>📖 도감 설명</h2>

                <p>
                    ${koreanDescription}
                </p>

            </div>

        </div>

        `;

    }
    catch {

        document
        .getElementById("pokemonInfo")
        .innerHTML = `
            <h2>
                포켓몬 정보를 불러오지 못했습니다.
            </h2>
        `;
    }
}

loadPokemon();