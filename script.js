// [] - declares a list

const database = [
    {
        question : "what is the best loadout?",
        options : ["primary loadout", "sniper loadout", "knife loadout", "pay-to-win"],
        answer : "primary loadout"
    },

    {
        question : "how to get a bug net skin?",
        options : ["wins","kills","loses","reporting bugs"],
        answer :"reporting bugs"
    },
    
    {
        question : "when was rivals created?",
        options : ["june24","june21","june28","june27"],
        answer : "june24"
    },

    {
        question : "who created rivals?",
        options :["nosiy","noiy","noziy","noaiy"],
        answer : "nosiy"
    },

    {
        question : "is sniper op?",
        options : ["no", "yes", "idk", "blank"],
        answer : "no"
    }
]
       

const startBtn = document.getElementById("btn")
const questionLabel = document.getElementById("question")
const optionBox = document.getElementById("option-box")
const timerLabel = document.getElementById("timer")
const scoreLabel = document.getElementById("score-label")
const feedbackLabel = document.getElementById("feedback-label")
const progressbarfill=document.getElementById("progressbarfill")
let timer
let score = 0
let message = ""
let questionNum=0

startBtn.addEventListener("click", StartQuiz)

function StartQuiz()
{
    if(questionNum < database.length)
    { 
        startBtn.style.display = 'none'   // to hide start button
        //update progressbar
        progressbarfill.style.width =`${((questionNum+1)/ database.length)*100}%`  

        timerLabel.textContent = 15
        const QuestionSet = database[questionNum]
        questionLabel.textContent = QuestionSet.question
        //remove privous option buttons
        optionBox.innerHTML ='';
        // create 4 option buttons for each question
        QuestionSet.options.forEach((item) => {
            const button = document.createElement('button')
            button.textContent = item
            button.classList.add('optionBtn')
            optionBox.appendChild(button)
            button.addEventListener('click', () => {
                DisableOptionButtons()
                CheckAnswer(item)
            });
        });
        // turn on the countdown timer
        timer = setInterval(() => {
            // reduce timer text by 1 for every 1 second lapsed
            timerLabel.textContent = parseInt(timerLabel.textContent) - 1
            
            if(parseInt(timerLabel.textContent) === 0)
            {
                // stop the timer when time has run out
                clearInterval(timer)
                DisableOptionButtons()
                CheckAnswer(null)
            }
        }, 1000);

    } else {
        EndQuiz()
    }
}

function EndQuiz()
{
    clearInterval(timer)
    questionLabel.textContent ="Yay! the quiz has ended!"
    feedbackLabel.style.display ="none"
    optionBox.style.display = "none"
    timerLabel.textContent ="🎉"
}

function DisableOptionButtons()
{
    const AllOptionButtons = document.querySelectorAll('.optionBtn')
    AllOptionButtons.forEach(button => {
        button.disabled = true;
    });
}

function CheckAnswer(userAnswer)
{
    // stop the timer
    clearInterval(timer)
    const actualAns = database[questionNum].answer
    if(userAnswer === actualAns)
    {
        score += 1
        message = "That's correct!"
   
    } else if (userAnswer === null)
    {
        message = "Time's up, you slow poke..."
    } else
    {
        message = "Incorrect, did you even try???"
    }
    feedbackLabel.textContent = message
    scoreLabel.textContent = `Score: ${score}`

    //it holds for 3 sec before it change the question
    setTimeout(() => {
        questionNum = questionNum+1
        StartQuiz()
    }, 3000);
}











