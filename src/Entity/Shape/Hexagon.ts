import GameServer from "../../Game";
import AbstractShape from "./AbstractShape";

import { Color, EntityTags } from "../../Const/Enums";
import { shinyChance } from "../../config";

export default class Square extends AbstractShape {
    public constructor(game: GameServer, shiny=Math.random() < shinyChance) {
        super(game);

        this.nameData.values.name = "Hexagon";
        this.healthData.values.health = this.healthData.values.maxHealth = 1500;
        this.physicsData.values.size = 100 * Math.SQRT1_2;
        this.physicsData.values.sides = 6;
        this.styleData.values.color = shiny ? Color.Shiny : Color.EnemyHexagon;

        this.damagePerTick = 16;
        this.scoreReward = 1500;
        this.isShiny = shiny;

        if (shiny) {
            this.scoreReward *= 100;
            this.healthData.values.health = this.healthData.values.maxHealth *= 10;
            this.entityTags |= EntityTags.isShiny;
        }
        
        this.arenaMobID = "hexagon";
    }
}
