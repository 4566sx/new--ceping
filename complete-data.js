// 完整的感统测试数据 - 包含所有86道题目
const SENSORY_TEST_DATA = {
    "Caregiver": [
        // 听觉处理 (1-8)
        { "象限": "AV", "題號": "1", "AUDITORY Processing": "My child reacts strongly to unexpected or loud noises (ex. Sirens, dog barking, hair dryer)", "__EMPTY": "孩子遇到突然或大声的噪音（例如，警报器、狗叫、吹风机）会做出激烈反应" },
        { "象限": "AV", "題號": "2", "AUDITORY Processing": "My child holds hands over ears to protect them from sound.", "__EMPTY": "孩子会用手捂住耳朵以保护它们免受声音干扰；" },
        { "象限": "SN", "題號": "3", "AUDITORY Processing": "My child struggles to complete tasks when music or TV on.", "__EMPTY": "当音乐或电视开启时，孩子难以完成工作学习；" },
        { "象限": "SN", "題號": "4", "AUDITORY Processing": "My child is distracted when there is a lot of noise around.", "__EMPTY": "当周围噪音很多时，孩子容易分心；" },
        { "象限": "AV", "題號": "5", "AUDITORY Processing": "My child becomes unproductive with background noise (ex. fan, refrigerator)", "__EMPTY": "当有背景噪音（例如，风扇、冰箱声）时，孩子会变得无法集中注意力；" },
        { "象限": "SN", "題號": "6", "AUDITORY Processing": "My child tunes me out or seems to ignore me.", "__EMPTY": "孩子会对我视而不见或似乎忽视我；" },
        { "象限": "SN", "題號": "7", "AUDITORY Processing": "My child seems not to hear when I call his or her name (even though hearing is OK.)", "__EMPTY": "即使听力正常，孩子似乎仍听不到我叫他或她的名字；" },
        { "象限": "RG", "題號": "8", "AUDITORY Processing": "My child enjoys strange noises or makes noise(s) for fun.", "__EMPTY": "孩子喜欢奇怪的声音或为了好玩而制造声音。" },

        // 视觉处理 (9-15)
        { "AUDITORY Processing": "VISUAL Processing" },
        { "題號": "9", "AUDITORY Processing": "My child prefers to play or work in low lighting.", "__EMPTY": "我的孩子喜欢在昏暗的光线下玩耍或工作；" },
        { "題號": "10", "AUDITORY Processing": "My child prefers bright colors or patterns for clothing.", "__EMPTY": "我的孩子喜欢穿着明亮颜色或花样的衣服；" },
        { "題號": "11", "AUDITORY Processing": "My child enjoys looking at visual details in objects.", "__EMPTY": "我的孩子喜欢看物体中的细节；" },
        { "象限": "RG", "題號": "12", "AUDITORY Processing": "My child needs help to find objects that are obvious to others.", "__EMPTY": "我的孩子需要帮助才能找到其他人轻易就能找到的物品；" },
        { "象限": "SN", "題號": "13", "AUDITORY Processing": "My child is more bothered by bright lights than other same-aged children.", "__EMPTY": "相比其他同龄孩子，我的孩子更容易受到强光的干扰；" },
        { "象限": "SK", "題號": "14", "AUDITORY Processing": "My child watches people as they move around the room.", "__EMPTY": "我的孩子会注视着人们在房间里的移动。" },
        { "象限": "AV", "題號": "15", "AUDITORY Processing": "My child is bothered by bright lights (ex. Hides from sunlight through car window.)", "__EMPTY": "我的孩子受到强光而干扰（例如，躲避透过汽车窗户的阳光）。" },

        // 触觉处理 (16-26)
        { "AUDITORY Processing": "TOUCH Processing" },
        { "象限": "SN", "題號": "16", "AUDITORY Processing": "My child shows distress during grooming (ex. Fights or cries during haircutting, face washing, fingernail cutting.)", "__EMPTY": "我的孩子在梳洗时表现出痛苦（例如，在理发、洗脸、剪指甲时打闹或哭泣）；" },
        { "題號": "17", "AUDITORY Processing": "My child becomes irritated by wearing shoes or socks.", "__EMPTY": "我的孩子对穿鞋或袜子感到不舒服；" },
        { "象限": "AV", "題號": "18", "AUDITORY Processing": "My child shows an emotional or aggressive response to being touched.", "__EMPTY": "我的孩子对被触摸表现出情绪化或攻击性反应；" },
        { "象限": "SN", "題號": "19", "AUDITORY Processing": "My child becomes anxious when standing close to others (ex. in a line).", "__EMPTY": "我的孩子站在他人附近时会感到焦虑（例如，排队时）；" },
        { "象限": "SN", "題號": "20", "AUDITORY Processing": "My child rubs or scratches a part of the body that has been touched.", "__EMPTY": "我的孩子会摩擦或抓挠被触摸过的身体部位；" },
        { "象限": "SK", "題號": "21", "AUDITORY Processing": "My child touches people or objects to the point of annoying others.", "__EMPTY": "我的孩子会触摸人或物品，甚至会让其他人感到烦恼；" },
        { "象限": "SK", "題號": "22", "AUDITORY Processing": "My child displays need to touch toys, surfaces, or textures (ex. Wants to get the feeling of everything).", "__EMPTY": "我的孩子常有需要触摸玩具、表面或材质的行为表现（例如，想要感受这些刺激的感觉）；" },
        { "象限": "RG", "題號": "23", "AUDITORY Processing": "My child seems unaware of pain.", "__EMPTY": "我的孩子似乎对疼痛无所感知；" },
        { "象限": "RG", "題號": "24", "AUDITORY Processing": "My child seems unaware of temperature changes.", "__EMPTY": "我的孩子似乎对温度变化无所感知；" },
        { "象限": "SK", "題號": "25", "AUDITORY Processing": "My child touches people and objects more than same-aged children.", "__EMPTY": "我的孩子比同龄孩子更喜欢触摸他人和物品；" },
        { "象限": "RG", "題號": "26", "AUDITORY Processing": "My child seems oblivious to messy hands or face.", "__EMPTY": "我的孩子似乎对手或脸弄脏毫不在意。" },

        // 动作处理 (27-34)
        { "AUDITORY Processing": "MOVEMENT Processing" },
        { "象限": "SK", "題號": "27", "AUDITORY Processing": "My child pursues movement to the point it interferes with daily routine (ex. Can't sit still, fidgets).", "__EMPTY": "我的孩子喜欢动，甚至到了干扰日常生活的程度（例如，坐不住，手脚不停）；" },
        { "象限": "SK", "題號": "28", "AUDITORY Processing": "My child rocks in chair, on floor, or while standing.", "__EMPTY": "我的孩子在椅子上、地板上或站立时喜欢摇晃；" },
        { "題號": "29", "AUDITORY Processing": "My child hesitates going up or down curbs or steps (ex. Is cautious, stops before moving).", "__EMPTY": "我的孩子在上下台阶或步行时犹豫不前（例如，小心翼翼，移动前停下来）；" },
        { "象限": "SK", "題號": "30", "AUDITORY Processing": "My child becomes excited during movement tasks.", "__EMPTY": "我的孩子运动时变得兴奋；" },
        { "象限": "SK", "題號": "31", "AUDITORY Processing": "My child takes movement or climbing risks that are unsafe.", "__EMPTY": "我的孩子喜欢进行有危险的运动或攀爬；" },
        { "象限": "SK", "題號": "32", "AUDITORY Processing": "My child looks for opportunities to fall with no regard for own safety (ex. Falls down on purpose).", "__EMPTY": "我的孩子会不顾自己的安全而故意跌倒（例如，故意摔倒）；" },
        { "象限": "RG", "題號": "33", "AUDITORY Processing": "My child loses balance unexpectedly when walking on an uneven surface.", "__EMPTY": "我的孩子在不平坦的地面行走时容易失去平衡；" },
        { "象限": "RG", "題號": "34", "AUDITORY Processing": "My child bumps into things, failing to notice objects or people in the way.", "__EMPTY": "我的孩子会撞到东西，没有注意到路上的物品或人。" },

        // 身体姿势 (35-42)
        { "AUDITORY Processing": "BODY POSITION Processing" },
        { "象限": "RG", "題號": "35", "AUDITORY Processing": "My child moves stiffly.", "__EMPTY": "我的孩子移动时显得僵硬；" },
        { "象限": "RG", "題號": "36", "AUDITORY Processing": "My child becomes tired easily, especially when standing or holding the body in one position.", "__EMPTY": "我的孩子容易感到疲倦，特别是站立或保持一个姿势时；" },
        { "象限": "RG", "題號": "37", "AUDITORY Processing": "My child seems to have weak muscles.", "__EMPTY": "我的孩子似乎肌力较弱；" },
        { "象限": "RG", "題號": "38", "AUDITORY Processing": "My child props to support self (ex. Holds head in hands, leans against a wall).", "__EMPTY": "我的孩子需要靠其他身体部位来支撑自己（例如，用手扶着头，靠在墙上）；" },
        { "象限": "RG", "題號": "39", "AUDITORY Processing": "My child clings to objects, walls, or banisters more than same-aged children.", "__EMPTY": "我的孩子比同龄孩子更多地依靠在物体、墙壁或栏杆；" },
        { "象限": "RG", "題號": "40", "AUDITORY Processing": "My child walks loudly as if feet are heavy.", "__EMPTY": "我的孩子走路时脚步声很大，好像脚很重；" },
        { "象限": "SK", "題號": "41", "AUDITORY Processing": "My child drapes self over furniture or on other people.", "__EMPTY": "我的孩子会倚靠在家具上或其他人身上；" },
        { "題號": "42", "AUDITORY Processing": "My child needs heavy blankets to sleep.", "__EMPTY": "我的孩子睡觉时需要盖上厚重的毯子。" },

        // 口腔感觉 (43-52)
        { "AUDITORY Processing": "ORAL SENSORY Processing" },
        { "題號": "43", "AUDITORY Processing": "My child gags easily from certain food textures or food utensils in mouth.", "__EMPTY": "我的孩子容易因为食物的质地或饮食工具（如汤匙）在口中而作呕；" },
        { "象限": "SN", "題號": "44", "AUDITORY Processing": "My child rejects certain tastes or food smells that are typically part of children's diets.", "__EMPTY": "我的孩子拒绝某些味道或食物气味，而这些味道通常是孩子们饮食中的一部分；" },
        { "象限": "SN", "題號": "45", "AUDITORY Processing": "My child eats only certain tastes (ex. Sweet, salty)", "__EMPTY": "我的孩子只吃某些味道（例如，甜的、咸的）；" },
        { "象限": "SN", "題號": "46", "AUDITORY Processing": "My child limits self to certain food textures.", "__EMPTY": "我的孩子限制自己只吃某些食物的质地；" },
        { "象限": "SN", "題號": "47", "AUDITORY Processing": "My child is a picky eater, especially about food textures.", "__EMPTY": "我的孩子是一个挑食者，尤其对食物的质地挑剔；" },
        { "象限": "SK", "題號": "48", "AUDITORY Processing": "My child smells non-food objects.", "__EMPTY": "我的孩子会闻一些非食物的物体；" },
        { "象限": "SK", "題號": "49", "AUDITORY Processing": "My child shows a strong preference for certain tastes.", "__EMPTY": "我的孩子对某些味道有很强的偏爱；" },
        { "象限": "SK", "題號": "50", "AUDITORY Processing": "My child craves certain foods, tastes, or smells.", "__EMPTY": "我的孩子渴望某些食物、味道或气味；" },
        { "象限": "SK", "題號": "51", "AUDITORY Processing": "My child puts objects in mouth (ex. Pencil, hands).", "__EMPTY": "我的孩子会把物体放进嘴里（例如，铅笔、手）；" },
        { "象限": "SN", "題號": "52", "AUDITORY Processing": "My child bites tongue or lips more than same-aged children.", "__EMPTY": "我的孩子咬舌头或嘴唇的频率比同龄孩子多。" },

        // 行为相关 (53-61)
        { "AUDITORY Processing": "CONDUCT Associated with Sensory Processing" },
        { "象限": "RG", "題號": "53", "AUDITORY Processing": "My child seems accident-prone.", "__EMPTY": "我的孩子似乎容易发生意外；" },
        { "象限": "RG", "題號": "54", "AUDITORY Processing": "My child rushes through coloring, writing, or drawing.", "__EMPTY": "我的孩子匆忙地涂色、写字或画画；" },
        { "象限": "SK", "題號": "55", "AUDITORY Processing": "My child takes excessive risks (ex. Climbs high into a tree, jumps off tall furniture) that compromise own safety.", "__EMPTY": "我的孩子冒险行为过多（例如，爬到树上高处、从高处的家具上跳下来），危及自己的安全；" },
        { "象限": "SK", "題號": "56", "AUDITORY Processing": "My child seems more active than same-aged children.", "__EMPTY": "我的孩子似乎比同龄孩子更活跃；" },
        { "象限": "RG", "題號": "57", "AUDITORY Processing": "My child does things in a harder way than is needed (ex. Wastes time, moves slowly).", "__EMPTY": "我的孩子做事情的方式看起来好像很困难（例如，浪费时间，动作迟缓）；" },
        { "象限": "AV", "題號": "58", "AUDITORY Processing": "My child can be stubborn and uncooperative.", "__EMPTY": "我的孩子固执、不合作；" },
        { "象限": "AV", "題號": "59", "AUDITORY Processing": "My child has temper tantrums.", "__EMPTY": "我的孩子会发脾气；" },
        { "象限": "SK", "題號": "60", "AUDITORY Processing": "My child appears to enjoy falling.", "__EMPTY": "我的孩子似乎喜欢摔倒的感觉；" },
        { "象限": "AV", "題號": "61", "AUDITORY Processing": "My child resists eye contact from me or others.", "__EMPTY": "我的孩子不喜欢与我或他人的眼神接触。" },

        // 社会情绪 (62-75)
        { "AUDITORY Processing": "SOCIAL EMOTION Response Associated With Sensory Processing" },
        { "象限": "RG", "題號": "62", "AUDITORY Processing": "My child seems to have low self-esteem (ex. Difficulty liking self).", "__EMPTY": "我的孩子似乎自尊心低（例如，难以喜欢自己）；" },
        { "象限": "AV", "題號": "63", "AUDITORY Processing": "My child needs positive support to return to challenging situations.", "__EMPTY": "我的孩子需要积极的支持来应对挑战性情况；" },
        { "象限": "AV", "題號": "64", "AUDITORY Processing": "My child is sensitive to criticisms.", "__EMPTY": "我的孩子对批评很敏感；" },
        { "象限": "AV", "題號": "65", "AUDITORY Processing": "My child has definite, predictable fears.", "__EMPTY": "我的孩子有明确、可预测的恐惧；" },
        { "象限": "AV", "題號": "66", "AUDITORY Processing": "My child expresses feeling like a failure.", "__EMPTY": "我的孩子在表达时感觉自己像个失败者；" },
        { "象限": "AV", "題號": "67", "AUDITORY Processing": "My child is too serious.", "__EMPTY": "我的孩子太过严肃；" },
        { "象限": "AV", "題號": "68", "AUDITORY Processing": "My child has strong emotional outbursts when unable to complete a task.", "__EMPTY": "我的孩子无法完成任务时会有强烈的情绪爆发；" },
        { "象限": "SN", "題號": "69", "AUDITORY Processing": "My child struggles to interpret body language or facial expression.", "__EMPTY": "我的孩子难以解读身体语言或面部表情；" },
        { "象限": "AV", "題號": "70", "AUDITORY Processing": "My child gets frustrated easily.", "__EMPTY": "我的孩子容易感到沮丧；" },
        { "象限": "AV", "題號": "71", "AUDITORY Processing": "My child has fears that interfere with daily routines.", "__EMPTY": "我的孩子有些恐惧会干扰日常生活；" },
        { "象限": "AV", "題號": "72", "AUDITORY Processing": "My child is distressed by changes in plans, routines, or expectations.", "__EMPTY": "我的孩子对计划、常规或期望的改变感到烦恼；" },
        { "象限": "SN", "題號": "73", "AUDITORY Processing": "My child needs more protection from life than same-aged children (ex. Defenseless physically or emotionally).", "__EMPTY": "我的孩子比同龄孩子更需要生活上的保护（例如，在身体或情感上较为脆弱）；" },
        { "象限": "AV", "題號": "74", "AUDITORY Processing": "My child interacts or participates in groups less than same-aged children.", "__EMPTY": "我的孩子与同龄孩子相比，参与团体互动或活动较少。" },
        { "象限": "AV", "題號": "75", "AUDITORY Processing": "My child has difficulty with friendships (ex. Making or keeping friends).", "__EMPTY": "我的孩子在维持友谊方面有困难（例如，交友或保持友谊）。" },

        // 注意相关 (76-86)
        { "AUDITORY Processing": "ATTENTIONAL Response Associated With Sensory Processing" },
        { "象限": "RG", "題號": "76", "AUDITORY Processing": "My child misses eye contact with me during everyday interactions.", "__EMPTY": "我的孩子在日常交流中错过了与我进行眼神接触；" },
        { "象限": "SN", "題號": "77", "AUDITORY Processing": "My child struggles to pay attention.", "__EMPTY": "我的孩子很难集中注意力；" },
        { "象限": "SN", "題號": "78", "AUDITORY Processing": "My child looks away from tasks to notice all actions in the room.", "__EMPTY": "我的孩子在工作时会看向房间中所有发生的活动；" },
        { "象限": "RG", "題號": "79", "AUDITORY Processing": "My child seems oblivious within an active environment (ex. Unaware of activity).", "__EMPTY": "我的孩子在活跃的环境中似乎对周围毫不在意（例如，对活动毫无察觉）；" },
        { "象限": "RG", "題號": "80", "AUDITORY Processing": "My child stares intensively at objects.", "__EMPTY": "我的孩子专注地盯着物体；" },
        { "象限": "AV", "題號": "81", "AUDITORY Processing": "My child stares intensively at people.", "__EMPTY": "我的孩子专注地盯着人；" },
        { "象限": "SK", "題號": "82", "AUDITORY Processing": "My child watches everyone when they move around the room.", "__EMPTY": "我的孩子会观察在房间里来回走动的人；" },
        { "象限": "SK", "題號": "83", "AUDITORY Processing": "My child jumps from one thing to another so that it interferes with activities.", "__EMPTY": "我的孩子经常跳来跳去，以至于影响到活动；" },
        { "象限": "SN", "題號": "84", "AUDITORY Processing": "My child gets lost easily.", "__EMPTY": "我的孩子很容易迷路；" },
        { "象限": "RG", "題號": "85", "AUDITORY Processing": "My child has a hard time finding objects in competing backgrounds (ex. Shoes in a messy room, pencil in \"junk drawer\").", "__EMPTY": "我的孩子很难在杂乱的背景中找到物品（例如，在凌乱的房间里找鞋子，在"杂物抽屉"里找铅笔）；" },
        { "象限": "RG", "題號": "86", "AUDITORY Processing": "My child seems unaware when people come into the room.", "__EMPTY": "我的孩子在有人进入房间时似乎毫不知情。" }
    ]
};

// 评分标准
const SCORING_STANDARDS = {
    systems: {
        auditory: { muchHigh: 32, high: 25, typical: 10, below: 3, muchBelow: 0 },
        visual: { muchHigh: 22, high: 18, typical: 9, below: 5, muchBelow: 0 },
        touch: { muchHigh: 29, high: 22, typical: 8, below: 1, muchBelow: 0 },
        movement: { muchHigh: 25, high: 19, typical: 7, below: 2, muchBelow: 0 },
        bodyPosition: { muchHigh: 20, high: 16, typical: 5, below: 1, muchBelow: 0 },
        oral: { muchHigh: 33, high: 25, typical: 8, below: 0, muchBelow: 0 },
        conduct: { muchHigh: 30, high: 23, typical: 9, below: 2, muchBelow: 0 },
        social: { muchHigh: 42, high: 32, typical: 13, below: 3, muchBelow: 0 },
        attention: { muchHigh: 32, high: 25, typical: 9, below: 1, muchBelow: 0 }
    },
    patterns: {
        seeking: { muchHigh: 61, high: 48, typical: 28, below: 7, muchBelow: 0 },
        avoiding: { muchHigh: 60, high: 47, typical: 21, below: 8, muchBelow: 0 },
        sensitivity: { muchHigh: 54, high: 43, typical: 18, below: 7, muchBelow: 0 },
        registration: { muchHigh: 56, high: 44, typical: 19, below: 7, muchBelow: 0 }
    }
};

console.log('完整数据加载成功，题目数量:', SENSORY_TEST_DATA.Caregiver.filter(q => q.題號).length);