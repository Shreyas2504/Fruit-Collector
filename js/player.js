class Player {
constructor() {
   this.index = null
   this.name = null
   this.score = 0
   this.rank = null
   this.distance = 0
}
getCount() {
database.ref("playerCount").on("value",(data)=>{
    playerCount = data.val()
})
}
updateCount(count){
database.ref("/").update({
    playerCount : count
})
}
update() {
    var playerIndex = "players/player"+this.index
    database.ref(playerIndex).set({
        name : this.name,
        score : this.score,
        distance : this.distance
    })
}

static getPlayerInfo() {
    database.ref("players").on("value",(data)=>{
        allPlayers = data.val()
    })
}

getPlayerAtEnd() {
    database.ref("playerAtEnd").on("value", (data)=>{
        playerAtEnd = data.val()
    })
}

static updatePlayerAtEnd(rank) {
 database.ref("/").update({
    playerAtEnd : rank
 })
}
}