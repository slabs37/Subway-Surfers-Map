import * as rm from "https://deno.land/x/remapper@4.2.3/src/mod.ts"
import * as bundleInfo from '../bundleinfo.json' with { type: 'json' }

const pipeline = await rm.createPipeline({ bundleInfo })

const bundle = rm.loadBundle(bundleInfo)
const materials = bundle.materials
const prefabs = bundle.prefabs

// ----------- { SCRIPT } -----------

async function doMap(file: rm.DIFFICULTY_NAME, diff: number) {
    const map = await rm.readDifficultyV3(pipeline, file)

    map.difficultyInfo.requirements = [
        'Chroma',
        'Noodle Extensions',
        'Vivify',
    ]
    rm.environmentRemoval(map, ['Environment', 'GameCore'])

    map.difficultyInfo.settingsSetter = {
        graphics: {},
        chroma: {
            disableEnvironmentEnhancements: false,
        },
        playerOptions: {
            leftHanded: rm.BOOLEAN.False,
            reduceDebris: rm.BOOLEAN.False,
            adaptiveSfx: rm.BOOLEAN.False,
            automaticPlayerHeight: rm.BOOLEAN.False,
            playerHeight: 0.1,
        },
        modifiers: {
            noFailOn0Energy: rm.BOOLEAN.True
        },
        colors: {},
        environments: {},
    }

    rm.setRenderingSettings(map, {
        qualitySettings: {
            qualitySettings: {
            realtimeReflectionProbes: rm.BOOLEAN.False,
            shadows: rm.SHADOWS.HardOnly,
            shadowDistance: 128,
            shadowResolution: rm.SHADOW_RESOLUTION.VeryHigh,
        },
        renderSettings: {
            fog: rm.BOOLEAN.True,
            fogEndDistance: 64,
        },
    }})

	if (diff == 0) {
		const LetTheSunFadeOutAndAnotherOneRiseClimbingThroughTomorrowIllBeGone = prefabs.whyamidoingthis.instantiate(map, 0)
	} else {
		const PinkFluffyUnicornsDancingOnRainbows = prefabs.srslydunnowhy.instantiate(map, 0)
	}

    rm.assignObjectPrefab(map, {
        colorNotes: {
            track: 'Coin',
            asset: prefabs.toshowyouthepowerofflextape.path,
            debrisAsset: prefabs.isawedthiscoininhalf.path,
            anyDirectionAsset: prefabs.toshowyouthepowerofflextape.path,
        }
    })

    rm.assignPathAnimation(map, {
        track: 'DisDisDis',
        animation: {
            dissolve: [
                [0, 0]
            ]
        }
    })

    map.colorNotes.forEach(note => {
            note.track.add('Coin')
        })

    map.walls.forEach(wall => {
            wall.track.add('DisDisDis')
        })

}

await Promise.all([
    doMap('ExpertPlusStandard', 0),
	doMap('ExpertStandard', 1)
])

// ----------- { OUTPUT } -----------

pipeline.export({
    outputDirectory: '../OutputMaps/Subway Surfers'
})
