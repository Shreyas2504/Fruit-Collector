var database
var back_Img
var gamestate = 0
var playerCount = 0
var allPlayers
var score = 0
var form, player, game
var player1, player2
var players
var fruits
var fruitsGroup
var fruit1_Img, fruit2_Img, fruit3_Img, fruit4_Img, fruit5_Img
var player_Img
var player1Score = 0
var player2Score = 0
var obstacle, obstacleImage, obstacleGroup
var playerAtEnd

function preload() {
back_Img = loadImage("jungle.jpg")
fruit1_Img = loadImage("apple2.png")
fruit2_Img = loadImage("banana2.png")
fruit3_Img = loadImage("melon2.png")
fruit4_Img = loadImage("orange2.png")
fruit5_Img = loadImage("pineapple2.png")
obstacleImage = loadImage("mushroom.png")
player_Img = loadImage("basket2.png")
}

function setup() {
createCanvas(1000, 600)
database = firebase.database()
game = new Game()
game.getState()
game.start()
}

function draw() {
background(back_Img)
if(playerCount === 2) {
game.update(1)
}
if(gamestate === 1) {
clear()
game.play()
}
if(gamestate === 2) {
game.end()
}
}