class Game{
    constructor() {} 
getState() {
    database.ref("gamestate").on("value",(data)=>{
        gamestate = data.val()
    })
}
 async start() {
if(gamestate === 0) {
    player = new Player()
    var playerCountRef = await database.ref("playerCount").once("value")
    if(playerCountRef.exists()) {
        playerCount = playerCountRef.val()
        player.getCount()
    }
    form = new Form()
    form.display()
}
player1 = createSprite(200,500)
player1.addImage(player_Img)
player2 = createSprite(800,500)
player2.addImage(player_Img)
players = [player1, player2]
obstacleGroup = new Group()
drawSprites()
 }

update(state) {
database.ref("/").update({
    gamestate : state
})
}

play() {
    form.hide()
    Player.getPlayerInfo()
    player.getPlayerAtEnd()
    image(back_Img,0,0,1000,800)
    var x = 100
    var y = 200
    var index = 0
    for(var plr in allPlayers){
        index += 1 
        x = 500 - allPlayers[plr].distance
        y = 500
        players[index-1].x = x
        players[index-1].y = y
        if(index === player.index) {
            fill(0)
            textSize(25)
            text(allplayers[plr].name, x-25, y+25)
        }
        textSize(25)
        fill(255)
        text("Player 1 : "+ allPlayers.player1.score, 50, 50)
        text("Player 2 : "+ allPlayers.player2.score, 50, 100)
    }

    if(player.score >= 5) {
        gamestate = 2
        player.rank += 1
        Player.updatePlayerAtEnd(player.rank)
        player.update()
        this.showRank()
    }

    if(keyIsDown(RIGHT_ARROW) && player.index !== null) {
        player.distance += 10
        player.update()
    }

    if(keyIsDown(LEFT_ARROW) && player.index !== null) {
        player.distance -= 10
        player.update()
    }

    if(frameCount %20 === 0) {
        fruits = createSprite(random(100,1000), 0)
        fruits.velocityY = 6
        var rand = Math.round(random(1,5))
        switch(rand) {
            case 1: fruits.addImage(fruit1_Img)
            break
            case 2: fruits.addImage(fruit2_Img)
            break
            case 3: fruits.addImage(fruit3_Img)
            break
            case 4: fruits.addImage(fruit4_Img)
            break
            case 5: fruits.addImage(fruit5_Img) 
        }
    fruitsGroup.add(fruits)
    }
    if(frameCount%40 === 0) {
        this.addObstacles()
    }

    if(player.index !== null) {
        for (var i = 0; i < fruitsGroup.length; i++) {
            if(fruitsGroup.get(i).isTouching(players)) {
                fruitsGroup.get(i).destroy()
                player.score += 1
                player.update()
            }
        }
    }


}

addObstacles() {
    var x, y 
    x = random(0,width-100)
    y = 0
    obstacle = createSprite(x, y)
    obstacle.addImage(obstacleImage)
    obstacle.velocityY = 4
    obstacleGroup.add(obstacle)
}

showRank(){
    alert("Awesome! You finished the game! Your rank is "+ player.rank)
}

gameOver() {
    textSize(40)
    fill(255)
    text("Game Over", displayWidth/2-400, displayHeight/2-200)
}

end() {
console.log("Game Ended")
console.log(player.rank)
this.gameOver()
}
}
