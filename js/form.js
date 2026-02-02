class Form{
    constructor() {
        this.input = createInput("Name")
        this.button = createButton("Play")
        this.greeting = createElement("h2")
        this.title = createElement("h1")
        this.reset = createButton("Reset")
    }

    hide() {
        this.greeting.hide()
        this.button.hide()
        this.input.hide()
        this.title.hide()
    }

    display() {
        this.title.html("FRUIT CATCHER")
        this.title.position(250,50)
        this.title.style("font-size","70px")
        this.title.style("color","white")
        
        this.input.position(400,400)
        this.input.style("width","200px")
        this.input.style("height","30px")
        this.input.style("background","lightblue")
        this.input.style("font-weight","bold")

        this.button.position(400,500)
        this.button.style("width","150px")
        this.button.style("height","40px")
        this.button.style("background","lightpink")
        this.button.style("font-weight","bold")
        //this.button.style("font-size","15px")
        
        this.reset.position(900,550)
        this.reset.style("width","100px")
        this.reset.style("height","30px")
        this.reset.style("background","lightyellow")
        this.reset.style("font-weight","bold")

        this.button.mousePressed(()=>{
            this.input.hide()
            this.button.hide()
            player.name = this.input.value()
            playerCount += 1
            player.index = playerCount
            player.updateCount(playerCount)
            player.update()
            this.greeting.html("Hello "+ player.name +" 😄")
            this.greeting.position(400,250)
            this.greeting.style("color","orange")
            this.greeting.style("font-size","100px")
        })

        this.reset.mousePressed(()=>{
            player.updateCount(0)
            game.update(0)
            database.ref("/").update({
                playerAtEnd : 0
            })
            database.ref("players").remove()
        })
    }
}