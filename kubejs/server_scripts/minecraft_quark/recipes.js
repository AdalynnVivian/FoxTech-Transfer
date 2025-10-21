// priority: 1

import FoxTechAddon from "../addon.js"

ServerEvents.recipes(event => {
    var $ = FoxTechAddon(event)

    function cutter(id, inputs, outputs, lubeDuration, c) { //Register cutting recipes.
        var FLUIDS = ['1x #forge:lubricant', '3x #forge:distilled_water', '4x minecraft:water']
        var NAMES = ['', '_distilled_water', '_water'] 
        for(var i in FLUIDS) {
            $.cutter(id+NAMES[i], inputs, [FLUIDS[i]], outputs, [], (1+.5*i)*lubeDuration, 7, c)
        }
    }

    // Vanilla Ladder recipe
    function vanillaWood(material) { //Create the recipes for vanilla wood types
        event.remove('gtceu:lathe/strip_' + material + '_log') //Remove the stripped log recipe...
        event.recipes.gtceu.lathe('foxtech:stripped_' + material + '_log') //So we can add a version with a circuit. 
            .itemInputs('1x minecraft:' + material + '_log')
            .itemOutputs('1x minecraft:stripped_' + material + '_log', '1x gtceu:wood_dust')
            .duration(8*20)
            .EUt(7)
            .circuit(1)
        event.recipes.gtceu.lathe('foxtech:hollow_' + material + '_log') //Hollow log recipe
            .itemInputs('1x minecraft:' + material + '_log')
            .itemOutputs('1x quark:hollow_' + material + '_log', '1x gtceu:wood_dust')
            .duration(8*20)
            .EUt(7)
            .circuit(2)
        event.recipes.gtceu.lathe('foxtech:' + material + '_post_from_log') //Post recipe
            .itemInputs('1x minecraft:' + material + '_log')
            .itemOutputs('2x quark:' + material + '_post')
            .duration(8*20)
            .EUt(7)
            .circuit(3)

        event.remove('gtceu:lathe/strip_' + material + '_wood') //Remove the stripped wood recipe...
        event.recipes.gtceu.lathe('foxtech:stripped_' + material + '_wood') //So we can add a version with a circuit
            .itemInputs('1x minecraft:' + material + '_wood')
            .itemOutputs('1x minecraft:stripped_' + material + '_wood')
            .duration(8*20)
            .EUt(7)
            .circuit(1)
        event.recipes.gtceu.lathe('foxtech:' + material + '_post_from_wood') //Post recipe
            .itemInputs('1x minecraft:' + material + '_wood')
            .itemOutputs('1x minecraft:stripped_' + material + '_wood')
            .duration(8*20)
            .EUt(7)
            .circuit(3)

        //Remove plank recipes, add a circuit version (both normal, and vertical, planks)
        event.remove('gtceu:cutter/' + material + '_planks_distilled_water')
        event.remove('gtceu:cutter/' + material + '_planks_water')
        event.remove('gtceu:cutter/' + material + '_planks')
        cutter('foxtech:' + material + '_planks', ['1x minecraft:'+ material +'_log'], ['6x minecraft:' + material + '_planks', '2x gtceu:wood_dust'], 200, 1)
        cutter('foxtech:vertical_' + material + '_planks', ['1x minecraft:'+ material +'_log'], ['6x quark:vertical_' + material + '_planks', '2x gtceu:wood_dust'], 200, 2)

        event.recipes.gtceu.lathe('foxtech:stripped_' + material + '_post_from_post') //Quark stripped post from post
            .itemInputs('1x quark:' + material + '_post')
            .itemOutputs('1x quark:stripped_' + material + '_post', '1x gtceu:wood_dust')
            .duration(8*20)
            .EUt(7)
    
        event.remove('gtceu:lathe/lathe_stripped_' + material + '_wood') //Remove the recipes that produce long wood rods...
        event.remove('gtceu:lathe/lathe_stripped_' + material + '_log') //i.e. with stripped wood & logs as inputs

        event.recipes.gtceu.lathe('foxtech:long_wood_rod_from_' + material + 's_log') //So we can add a circuited version of the original
            .itemInputs('1x minecraft:stripped_' + material + '_log')
            .itemOutputs('4x gtceu:long_wood_rod', '1x gtceu:wood_dust')
            .duration(8*20)
            .EUt(7)
            .circuit(1)
        event.recipes.gtceu.lathe('foxtech:stripped_' + material + '_post_from_slog') // And recipes or producing stripped posts
            .itemInputs('1x minecraft:stripped_' + material + '_log')
            .itemOutputs('2x quark:stripped_' + material + '_post')
            .duration(8*20)
            .EUt(7)
            .circuit(3)
        event.recipes.gtceu.lathe('foxtech:long_wood_rod_from_' + material + '_slog')
            .itemInputs('1x minecraft:stripped_' + material + '_wood')
            .itemOutputs('4x gtceu:long_wood_rod', '1x gtceu:wood_dust')
            .duration(8*20)
            .EUt(7)
            .circuit(1)
        event.recipes.gtceu.lathe('foxtech:stripped_' + material + '_post_from_swood')
            .itemInputs('1x minecraft:stripped_' + material + '_wood')
            .itemOutputs('2x quark:stripped_' + material + '_post')
            .duration(8*20)
            .EUt(7)
            .circuit(3)
        
        event.remove('gtceu:cutter/' + material + '_slab_distilled_water') //Slbs, both vertical and horizontal
        event.remove('gtceu:cutter/' + material + '_slab_water')
        event.remove('gtceu:cutter/' + material + '_slab')
        cutter('foxtech:' + material + '_slab', ['1x minecraft:' + material + '_planks'], ['2x minecraft:' + material + '_slab'], 10*20, 1)
        cutter('foxtech:' + material + '_vertical_slab', ['1x minecraft:' + material + '_planks'], ['2x quark:' + material + '_vertical_slab'], 10*20, 2)

        var prefixQ = material == 'oak' ? 'minecraft:' : 'quark:' + material + '_'
        var prefixC = material == 'oak' ? 'minecraft:' : 'mctb:' + material + '_'
        event.recipes.gtceu.assembler('foxtech:' + material + '_chest') //Quark Chest
            .itemInputs('8x minecraft:' + material + '_planks')
            .itemOutputs('quark:' +  material + '_chest')
            .duration(20*5)
            .EUt(4)
            .circuit(8)
        //MI Chest
        event.recipes.gtceu.assembler('foxtech:' + material +  '_ladder_q') //Ladder.
            .itemInputs('6x #forge:rods/wooden', '1x minecraft:' + material + '_planks')
            .itemOutputs('4x ' + prefixQ + 'ladder')
            .duration(20*2)
            .EUt(4)
            .circuit(7)
        //Crafting table.
        //Bookshelf
        //Stripping Posts with MI
        //Stripping Posts with IE.
    }

    vanillaWood('oak')
    vanillaWood('spruce')
    vanillaWood('birch')
    vanillaWood('jungle')
    vanillaWood('acacia')
    vanillaWood('dark_oak')
    vanillaWood('mangrove')
    vanillaWood('cherry')

    event.remove('botania:mana_infusion/cherry_log_to_oak_log')
    function quarkWood(material) {

    }
    $.alchemy('foxtech:cherry_log_to_ancient_log', 'minecraft:cherry_log', 'quark:ancient_log', 40, "botania:log_cycle")
    $.alchemy('foxtech:ancient_log_to_azalea_log', 'quark:ancient_log', 'quark:azalea_log', 40, "botania:log_cycle")
    $.alchemy('foxtech:azalea_log_to_blossom_log', 'quark:azalea_log', 'quark:blossom_log', 40, "botania:log_cycle")

    event.recipes.gtceu.centrifuge('foxtech:soul_quartz_sand')
        .itemInputs('2x gtceu:soul_quartz_sand_dust')
        .itemOutputs('1x gtceu:quartz_sand_dust', '1x mysticalagriculture:nether_essence')
        .duration(60)
        .EUt(30)
    event.recipes.gtceu.centrifuge('foxtech:clay_loam')
        .itemInputs('3x gtceu:dirt_dust')
        .itemOutputs('3x gtceu:tiny_clay_dust', '1x minecraft:sand', '1x twigs:silt') //Todo: make these dusts
        .duration(80)
        .EUt(30)
    event.recipes.gtceu.centrifuge('foxtech:mud')
        .inputFluids(Fluid.of('gtceu:mud', 1000))
        .chancedOutput('minecraft:sand', 2500, 250)
        .chancedOutput('minecraft:gravel', 2500, 250)
        .chancedOutput('minecraft:clay', 2500, 250)
        .chancedOutput('gtceu:limestone_dust', 2500, 250)
        .duration(20)
        .EUt(30)
    event.recipes.gtceu.centrifuge('foxtech:dark_prismarine')
        .itemInputs('9x gtceu:dark_prismarine_dust')
        .itemOutputs('8x minecraft:prismarine_shard', '1x gtceu:chemical_black_dye')
        .duration(20)
        .EUt(30)
})