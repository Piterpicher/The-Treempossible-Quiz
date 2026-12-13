addLayer("q", {
    name: "Quiz", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "Q", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
    }},
    color: "#4BDC13",
    requires: new Decimal(0), // Can be a function that takes requirement increases into account
    resource: "lives", // Name of prestige currency
    baseResource: "questions", // Name of resource prestige is based on
    baseAmount() {return player.part}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.5, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "q", description: "Q: Start this quiz!", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
	clickables: {
		switch (questions) {
  			case 1:
  				One
  				Two
  				Three \\correct
  				Four
  			break;
			case 2:
  				Hyperlink
  				Airplane
  				Business \\correct
  				Family
  			break;
			case 3:
  				Outback
  				Anywhere but here
  				Some kind of weird space
  				Nowhere, because it's a lie
  			break;
			case 4:
  				One
  				Two
  				Three \\correct
  				Four
  			break;
			case 5:
  				Click the odd one out.
  				upgrades: {
  					11: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
			        12: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					13: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					14: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					15: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					21: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					22: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					23: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					24: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					25: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},31: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					32: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					33: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					34: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					35: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					41: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					42: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					43: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					44: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					45: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					51: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					52: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					53: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					54: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
					55: {
						title: "Click me!"
				    	description: "Double your point gain.",
						cost: new Decimal(0),
					},
                },
  			break;
			case 6:
  				One
  				Two
  				Three \\correct
  				Four
  			break;
			case 7:
  				One
  				Two
  				Three \\correct
  				Four
  			break;
            default:
                Welcome to the Treempossible Quiz! This is a full quiz game made in The Modding Tree. A pile of painful questions, all meant to test your knowledge, problem-solving, patience, and maybe other skills.
                How to play: The basis of gameplay is simple. Click the answer you think is correct. If it's correct, you move on the next question. If it's wrong, you lose 1 life. Lose all 5 lives you start with, the game is over and you have to play again from the beginning. Note that some questions have very strange logic, obscure trivia, random elements, or may require thinking outside the box. Some of them aren't even really questions, but the name is kept for formality's sake. Just keep your mind sharp and you should be fine.
                Extra question mechanics: Some questions use an in-game keyboard. This means that mobile users should theoretically be able to play as well. Also, quite a few questions (especially later ones) have a timer that counts down and once it hits 0, it's game over regardless of lives!
                Power-ups: Two power-ups can be found in the questions. Infinity is able to skip an entire question, while Eternity stops the timer of a single question (yes, this is one game where Infinity is more powerful than Eternity). Since they're limited, I suggest leaving them for those specific questions you really aren't able to deal with normally.
                Prizes: TMT games aren't really known for their fancy end screens, are they? However, after you finish the last question, you will receive a grade based on your overall quiz performance. If you post a screenshot of your completion on my Discord server, you'll receive a special role that shows you've won. Also, if you manage to beat this quiz with the perfect grade and send a screenshot of that, you'll additionally receive an extra special role for completionists (the regular victor role is attainable regardless of grade). I really suggest keeping your results to my server, since galaxy.click does not like liveblogging in the comments.
                LET'S GO!;
}
    },
	 tabFormat: [
        "quizzing"
    ],
    layerShown(){return true}
})
