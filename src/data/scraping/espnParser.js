// Parse ESPN draft recap from pages like: https://fantasy.espn.com/football/league/draftrecap?leagueId=44169
const parseDraftRecap = () => {
    let results = {};
    let playerRows = document.querySelectorAll('.Table__TBODY tr')
    
    playerRows.forEach((row) => {
        const name = row.querySelector('td.Table__TD .Player .truncate').textContent;
        const position = row.querySelector('td.Table__TD .Player .fw-medium').textContent;
        const cost = row.querySelector('td:nth-child(3)').textContent;
    
        results[position] = results[position] ?? [];
        results[position].push([name, parseInt(cost.replace('$', ''), 10)]);
    });
    
    Object.keys(results).forEach(position => {
        // Sort the position results by cost
        results[position].sort(([,costA], [,costB]) => {
            return costB - costA
        });
    });

    return results;
};
parseDraftRecap();

// Parse a player table for certain columns, like: https://fantasy.espn.com/football/leaders?leagueId=44169
const parsePlayersTable = (onlyParseAvgPPG = false, onlyParseTotalPPG = true) => {
    const players = [];
    const playersTable = document.querySelector('div.players-table tbody.Table__TBODY');
    const playersTableRows = playersTable.querySelectorAll('tr.Table__TR');

    playersTableRows.forEach((row) => {
        const playerName = row.querySelector('div.player-column__athlete > span:nth-child(1)').textContent;
        players.push(playerName);
    });
    
    const scores = [];
    const scoresTable = document.querySelector('table.Table--fixed-right tbody.Table__TBODY');
    const scoresTableRows = scoresTable.querySelectorAll('tr.Table__TR');

    scoresTableRows.forEach((row) => {
        const totalPoints = row.querySelector('td.Table__TD:nth-child(1)').textContent;
        const adjustedAveragePoints = row.querySelector('td.Table__TD:nth-child(2)').textContent;

        scores.push([totalPoints, adjustedAveragePoints]);
    });

    // Combine the two
    const playersAndScores = players.map((playerName, index) => ({ name: playerName, totalPoints: parseFloat(scores[index][0]), avgPPG: parseFloat(scores[index][1]) }));
    const playersAndScoresSorted = playersAndScores.sort(({ avgPPG: avgPPGA, totalPoints: totalPointsA } , { avgPPG: avgPPGB, totalPoints: totalPointsB }) => onlyParseAvgPPG ? avgPPGB - avgPPGA : totalPointsB - totalPointsA);
    return playersAndScoresSorted;
};
parsePlayersTable();


