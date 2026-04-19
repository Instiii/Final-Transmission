class Start extends Scene {
    create() {
        this.engine.setTitle(this.engine.storyData.Title); // Title of the Game
        this.engine.addChoice("Begin Mission");
    }

    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData.InitialLocation); // First location once we begin the mission.
    }
}

class Location extends Scene {
    create(key) {

        if (key === "PowerOn") {
            this.engine.state.generatorOn = true;
        }

        if (key === "CryoRelease") {
            this.engine.state.hasMarble = true;
        }
        
        this.engine.currentLocation = key;

        let locationData = this.engine.storyData.Locations[key];
        this.engine.show("<div class ='scene-text'>" + locationData.Body + "</div>"); 
        
        if(locationData.Choices) { 
            for(let choice of locationData.Choices) { 
                this.engine.addChoice(choice.Text, choice.Target); 
                
            }
        } else {
            this.engine.addChoice("GAME OVER")
        }
    }   

    handleChoice(target) {

        //Engineering Station Lock
        if (target === "EngineeringStation" && !this.engine.state.generatorOn) {
            this.engine.show("The door is locked and cannot be pried open. It seems to require power from somewhere.");
            this.engine.addChoice("Go back", this.engine.currentLocation);
            return;
        }

        //Marble Lock
        if (target === "MarbleSecret" && !this.engine.state.hasMarble) {
            this.engine.show("It doesn't seem like you have a marble on you. This might be a secret that has been placed there intentionally.");
            this.engine.addChoice("Go back", this.engine.currentLocation);
            return;
        }

        if(!target) {
            //this.engine.show("&gt; "+choice.Text);
            this.engine.gotoScene(End);
        } else {
            this.engine.gotoScene(Location, target);
        }
    }
}


class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');