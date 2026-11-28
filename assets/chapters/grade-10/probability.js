// Probability Calculator (P(E))
        document.getElementById('calculatePE').addEventListener('click', calculateMissing);
        
        function parseProbability(input) {
            if (!input || input.trim() === '') return NaN;
            input = input.trim();
            if (input.includes('/')) {
                const [numerator, denominator] = input.split('/').map(num => parseFloat(num.trim()));
                if (isNaN(numerator) || isNaN(denominator) || denominator === 0) return NaN;
                return numerator / denominator;
            }
            return parseFloat(input);
        }

        function calculateMissing() {
            const favorableInput = document.getElementById('favorable');
            const totalInput = document.getElementById('total');
            const probInput = document.getElementById('probability');
            const resultDiv = document.getElementById('resultPE');
            const output = document.getElementById('outputPE');
            const steps = document.getElementById('stepsPE');
            
            let favorable = parseFloat(favorableInput.value);
            let total = parseFloat(totalInput.value);
            let probability = parseProbability(probInput.value);
            
            const filledCount = [
                favorableInput.value.trim() !== '',
                totalInput.value.trim() !== '',
                !isNaN(probability)
            ].filter(Boolean).length;
            
            if (filledCount !== 2) {
                output.textContent = "Please fill exactly 2 fields with valid values";
                resultDiv.style.display = 'block';
                steps.style.display = 'none';
                document.getElementById('toggleStepsPE').textContent = 'Show Steps';
                return;
            }
            
            let calcSteps = [];
            if (isNaN(probability)) {
                if (total <= 0) {
                    output.textContent = "Total outcomes must be greater than 0";
                    resultDiv.style.display = 'block';
                    return;
                }
                if (favorable < 0) {
                    output.textContent = "Favorable outcomes cannot be negative";
                    resultDiv.style.display = 'block';
                    return;
                }
                if (favorable > total) {
                    output.textContent = "Favorable outcomes cannot exceed total outcomes";
                    resultDiv.style.display = 'block';
                    return;
                }
                probability = favorable / total;
                output.textContent = `P(E) = ${probability.toFixed(4)} or ${(probability * 100).toFixed(2)}%`;
                calcSteps = [
                    `P(E) = Favorable / Total`,
                    `P(E) = ${favorable} / ${total}`,
                    `P(E) = ${probability.toFixed(4)}`
                ];
                probInput.value = probability.toFixed(4);
            } else if (isNaN(favorable)) {
                if (probability < 0 || probability > 1) {
                    output.textContent = "Probability must be between 0 and 1";
                    resultDiv.style.display = 'block';
                    return;
                }
                if (total <= 0) {
                    output.textContent = "Total outcomes must be greater than 0";
                    resultDiv.style.display = 'block';
                    return;
                }
                favorable = probability * total;
                output.textContent = `Favorable = ${favorable.toFixed(2)}`;
                calcSteps = [
                    `P(E) = Favorable / Total`,
                    `${probability.toFixed(4)} = Favorable / ${total}`,
                    `Favorable = ${probability.toFixed(4)} × ${total}`,
                    `Favorable = ${favorable.toFixed(2)}`
                ];
                favorableInput.value = favorable.toFixed(2);
            } else if (isNaN(total)) {
                if (probability <= 0 || probability > 1) {
                    output.textContent = "Probability must be between 0 and 1";
                    resultDiv.style.display = 'block';
                    return;
                }
                if (favorable < 0) {
                    output.textContent = "Favorable outcomes cannot be negative";
                    resultDiv.style.display = 'block';
                    return;
                }
                total = favorable / probability;
                output.textContent = `Total = ${total.toFixed(2)}`;
                calcSteps = [
                    `P(E) = Favorable / Total`,
                    `${probability.toFixed(4)} = ${favorable} / Total`,
                    `Total = ${favorable} / ${probability.toFixed(4)}`,
                    `Total = ${total.toFixed(2)}`
                ];
                totalInput.value = total.toFixed(2);
            }
            
            resultDiv.style.display = 'block';
            steps.innerHTML = calcSteps.map(step => `<p>${step}</p>`).join('');
            document.getElementById('toggleStepsPE').style.display = 'block';
        }

        document.getElementById('toggleStepsPE').addEventListener('click', function() {
            const steps = document.getElementById('stepsPE');
            if (steps.style.display === 'block') {
                steps.style.display = 'none';
                this.textContent = 'Show Steps';
            } else {
                steps.style.display = 'block';
                this.textContent = 'Hide Steps';
            }
        });

        // Probability Complement Calculator
        document.getElementById('calculateComplement').addEventListener('click', calculateComplement);
        
        function calculateComplement() {
            const pEventInput = document.getElementById('pEvent');
            const pNotEventInput = document.getElementById('pNotEvent');
            const resultDiv = document.getElementById('resultComplement');
            const output = document.getElementById('outputComplement');
            const steps = document.getElementById('stepsComplement');
            
            let pEvent = parseProbability(pEventInput.value);
            let pNotEvent = parseProbability(pNotEventInput.value);
            
            const filledCount = [
                pEventInput.value.trim() !== '',
                pNotEventInput.value.trim() !== ''
            ].filter(Boolean).length;
            
            if (filledCount !== 1) {
                output.textContent = "Please fill exactly 1 field with a valid value";
                resultDiv.style.display = 'block';
                steps.style.display = 'none';
                document.getElementById('toggleStepsComplement').textContent = 'Show Steps';
                return;
            }
            
            let calcSteps = [];
            if (!isNaN(pEvent)) {
                if (pEvent < 0 || pEvent > 1) {
                    output.textContent = "P(E) must be between 0 and 1";
                    resultDiv.style.display = 'block';
                    return;
                }
                pNotEvent = 1 - pEvent;
                output.textContent = `P(not E) = ${pNotEvent.toFixed(4)} or ${(pNotEvent * 100).toFixed(2)}%`;
                calcSteps = [
                    `P(E) + P(not E) = 1`,
                    `${pEvent.toFixed(4)} + P(not E) = 1`,
                    `P(not E) = 1 - ${pEvent.toFixed(4)}`,
                    `P(not E) = ${pNotEvent.toFixed(4)}`
                ];
                pNotEventInput.value = pNotEvent.toFixed(4);
            } else if (!isNaN(pNotEvent)) {
                if (pNotEvent < 0 || pNotEvent > 1) {
                    output.textContent = "P(not E) must be between 0 and 1";
                    resultDiv.style.display = 'block';
                    return;
                }
                pEvent = 1 - pNotEvent;
                output.textContent = `P(E) = ${pEvent.toFixed(4)} or ${(pEvent * 100).toFixed(2)}%`;
                calcSteps = [
                    `P(E) + P(not E) = 1`,
                    `P(E) + ${pNotEvent.toFixed(4)} = 1`,
                    `P(E) = 1 - ${pNotEvent.toFixed(4)}`,
                    `P(E) = ${pEvent.toFixed(4)}`
                ];
                pEventInput.value = pEvent.toFixed(4);
            }
            
            resultDiv.style.display = 'block';
            steps.innerHTML = calcSteps.map(step => `<p>${step}</p>`).join('');
            document.getElementById('toggleStepsComplement').style.display = 'block';
        }

        document.getElementById('toggleStepsComplement').addEventListener('click', function() {
            const steps = document.getElementById('stepsComplement');
            if (steps.style.display === 'block') {
                steps.style.display = 'none';
                this.textContent = 'Show Steps';
            } else {
                steps.style.display = 'block';
                this.textContent = 'Hide Steps';
            }
        });

        // Coin Toss Probability Calculator
        const coinCalcOptions = {
            1: [
                { value: "heads", text: "Heads" },
                { value: "tails", text: "Tails" }
            ],
            2: [
                { value: "allHeads", text: "All Heads" },
                { value: "allTails", text: "All Tails" },
                { value: "exactlyHeads", text: "Exactly X Heads" },
                { value: "atLeastHeads", text: "At Least X Heads" },
                { value: "atMostHeads", text: "At Most X Heads" },
                { value: "exactlyTails", text: "Exactly X Tails" },
                { value: "atLeastTails", text: "At Least X Tails" },
                { value: "atMostTails", text: "At Most X Tails" }
            ],
            3: [
                { value: "allHeads", text: "All Heads" },
                { value: "allTails", text: "All Tails" },
                { value: "exactlyHeads", text: "Exactly X Heads" },
                { value: "atLeastHeads", text: "At Least X Heads" },
                { value: "atMostHeads", text: "At Most X Heads" },
                { value: "exactlyTails", text: "Exactly X Tails" },
                { value: "atLeastTails", text: "At Least X Tails" },
                { value: "atMostTails", text: "At Most X Tails" }
            ]
        };

        function updateCoinCalcOptions() {
            const coinCount = document.getElementById("coinCount").value;
            const calcTypeSelect = document.getElementById("coinCalcType");
            calcTypeSelect.innerHTML = "";
            coinCalcOptions[coinCount].forEach(option => {
                const opt = document.createElement("option");
                opt.value = option.value;
                opt.text = option.text;
                calcTypeSelect.appendChild(opt);
            });
            toggleCoinExtraInput();
        }

        function toggleCoinExtraInput() {
            const calcType = document.getElementById("coinCalcType").value;
            const extraInput = document.getElementById("coinExtraInput");
            const needsInput = ["exactlyHeads", "atLeastHeads", "atMostHeads", "exactlyTails", "atLeastTails", "atMostTails"];
            extraInput.style.display = needsInput.includes(calcType) ? "block" : "none";
            document.getElementById("coinExtraValue").value = "";
        }

        function generateCoinSampleSpace(coinCount, condition) {
            const sampleSpaceDiv = document.getElementById("sampleSpaceCoin");
            sampleSpaceDiv.innerHTML = "";
            const favorableOutcomes = [];
            const totalOutcomes = Math.pow(2, coinCount);

            const outcomes = [];
            for (let i = 0; i < totalOutcomes; i++) {
                const binary = i.toString(2).padStart(coinCount, "0");
                const toss = binary.split("").map(digit => digit === "1" ? "H" : "T").join(",");
                outcomes.push(toss);
            }

            outcomes.forEach(toss => {
                const headsCount = (toss.match(/H/g) || []).length;
                const tailsCount = coinCount - headsCount;
                const div = document.createElement("div");
                div.className = "sample-item";
                div.textContent = `(${toss})`;
                if (condition(headsCount, tailsCount)) {
                    div.classList.add("highlight");
                    favorableOutcomes.push(toss);
                }
                sampleSpaceDiv.appendChild(div);
            });

            return favorableOutcomes;
        }

        function calculateCoinProbability() {
            const coinCount = parseInt(document.getElementById("coinCount").value);
            const calcType = document.getElementById("coinCalcType").value;
            const extraValue = parseInt(document.getElementById("coinExtraValue").value) || 0;
            const totalOutcomes = Math.pow(2, coinCount);

            const needsExtra = ["exactlyHeads", "atLeastHeads", "atMostHeads", "exactlyTails", "atLeastTails", "atMostTails"];
            if (needsExtra.includes(calcType) && (extraValue < 0 || extraValue > coinCount)) {
                document.getElementById("resultCoin").innerHTML = `Please enter a number between 0 and ${coinCount}.`;
                document.getElementById("sampleSpaceCoin").innerHTML = "";
                return;
            }

            let condition;
            let resultTextPrefix;
            switch (calcType) {
                case "heads":
                    condition = (headsCount) => headsCount === 1;
                    resultTextPrefix = "heads";
                    break;
                case "tails":
                    condition = (headsCount) => headsCount === 0;
                    resultTextPrefix = "tails";
                    break;
                case "allHeads":
                    condition = (headsCount) => headsCount === coinCount;
                    resultTextPrefix = "all heads";
                    break;
                case "allTails":
                    condition = (headsCount) => headsCount === 0;
                    resultTextPrefix = "all tails";
                    break;
                case "exactlyHeads":
                    condition = (headsCount) => headsCount === extraValue;
                    resultTextPrefix = `exactly ${extraValue} heads`;
                    break;
                case "atLeastHeads":
                    condition = (headsCount) => headsCount >= extraValue;
                    resultTextPrefix = `at least ${extraValue} heads`;
                    break;
                case "atMostHeads":
                    condition = (headsCount) => headsCount <= extraValue;
                    resultTextPrefix = `at most ${extraValue} heads`;
                    break;
                case "exactlyTails":
                    condition = (headsCount, tailsCount) => tailsCount === extraValue;
                    resultTextPrefix = `exactly ${extraValue} tails`;
                    break;
                case "atLeastTails":
                    condition = (headsCount, tailsCount) => tailsCount >= extraValue;
                    resultTextPrefix = `at least ${extraValue} tails`;
                    break;
                case "atMostTails":
                    condition = (headsCount, tailsCount) => tailsCount <= extraValue;
                    resultTextPrefix = `at most ${extraValue} tails`;
                    break;
            }

            const favorableOutcomes = generateCoinSampleSpace(coinCount, condition);
            const count = favorableOutcomes.length;
            const probability = count / totalOutcomes;

            const resultText = `Probability of ${resultTextPrefix} is ${count}/${totalOutcomes} or approximately ${(probability).toFixed(4)}.`;
            document.getElementById("resultCoin").innerHTML = resultText;
        }

        updateCoinCalcOptions();

        // Dice Probability Calculator
        const diceCalcOptions = {
            1: [
                { value: "prime", text: "Prime Number" },
                { value: "square", text: "Square Number" },
                { value: "doublet", text: "Specific Number" },
                { value: "above", text: "Sum of Digits Above" },
                { value: "below", text: "Sum of Digits Below" },
                { value: "multiple", text: "Sum of Digits Multiple of" },
                { value: "equals", text: "Sum of Digits Equals" }
            ],
            2: [
                { value: "prime", text: "Prime Number Sum" },
                { value: "square", text: "Square Number Sum" },
                { value: "doublet", text: "Doublet" },
                { value: "above", text: "Sum of Digits Above" },
                { value: "below", text: "Sum of Digits Below" },
                { value: "multiple", text: "Sum of Digits Multiple of" },
                { value: "equals", text: "Sum of Digits Equals" }
            ]
        };

        function updateDiceCalcOptions() {
            const diceCount = document.getElementById("diceCount").value;
            const calcTypeSelect = document.getElementById("diceCalcType");
            calcTypeSelect.innerHTML = "";
            diceCalcOptions[diceCount].forEach(option => {
                const opt = document.createElement("option");
                opt.value = option.value;
                opt.text = option.text;
                calcTypeSelect.appendChild(opt);
            });
            toggleDiceExtraInput();
        }

        function toggleDiceExtraInput() {
            const diceCount = document.getElementById("diceCount").value;
            const calcType = document.getElementById("diceCalcType").value;
            const extraInput = document.getElementById("diceExtraInput");
            const needsInput = diceCount === "1" 
                ? ["doublet", "above", "below", "multiple", "equals"] 
                : ["above", "below", "multiple", "equals"];
            extraInput.style.display = needsInput.includes(calcType) ? "block" : "none";
            document.getElementById("diceExtraValue").value = "";
        }

        function generateDiceSampleSpace(diceCount, condition) {
            const sampleSpaceDiv = document.getElementById("sampleSpaceDice");
            sampleSpaceDiv.innerHTML = "";
            const favorableOutcomes = [];
            const totalOutcomes = diceCount === "1" ? 6 : 36;

            if (diceCount === "1") {
                for (let i = 1; i <= 6; i++) {
                    const digitSum = i;
                    const div = document.createElement("div");
                    div.className = "sample-item";
                    div.textContent = `(${i})`;
                    if (condition(i, null, i, digitSum)) {
                        div.classList.add("highlight");
                        favorableOutcomes.push(i);
                    }
                    sampleSpaceDiv.appendChild(div);
                }
            } else {
                for (let i = 1; i <= 6; i++) {
                    for (let j = 1; j <= 6; j++) {
                        const pairSum = i + j;
                        const digitSum = i + j > 9 ? Math.floor((i + j) / 10) + ((i + j) % 10) : i + j;
                        const div = document.createElement("div");
                        div.className = "sample-item";
                        div.textContent = `(${i},${j})`;
                        if (condition(i, j, pairSum, digitSum)) {
                            div.classList.add("highlight");
                            favorableOutcomes.push([i, j]);
                        }
                        sampleSpaceDiv.appendChild(div);
                    }
                }
            }
            return favorableOutcomes;
        }

        function calculateDiceProbability() {
            const diceCount = document.getElementById("diceCount").value;
            const calcType = document.getElementById("diceCalcType").value;
            const extraValue = parseInt(document.getElementById("diceExtraValue").value) || 0;
            const totalOutcomes = diceCount === "1" ? 6 : 36;
            let condition;

            switch (calcType) {
                case "prime":
                    condition = diceCount === "1" 
                        ? (i) => [2, 3, 5].includes(i) 
                        : (i, j, pairSum) => [2, 3, 5, 7, 11].includes(pairSum);
                    break;
                case "square":
                    condition = diceCount === "1" 
                        ? (i) => [1, 4].includes(i) 
                        : (i, j, pairSum) => [4, 9].includes(pairSum);
                    break;
                case "doublet":
                    if (diceCount === "1") {
                        if (isNaN(extraValue) || extraValue < 1 || extraValue > 6) {
                            document.getElementById("resultDice").innerHTML = "Please enter a number between 1 and 6.";
                            document.getElementById("sampleSpaceDice").innerHTML = "";
                            return;
                        }
                        condition = (i) => i === extraValue;
                    } else {
                        condition = (i, j) => i === j;
                    }
                    break;
                case "above":
                    condition = (i, j, pairSum, digitSum) => digitSum > extraValue;
                    break;
                case "below":
                    condition = (i, j, pairSum, digitSum) => digitSum < extraValue;
                    break;
                case "multiple":
                    if (extraValue === 0) {
                        document.getElementById("resultDice").innerHTML = "Please enter a non-zero value.";
                        document.getElementById("sampleSpaceDice").innerHTML = "";
                        return;
                    }
                    condition = (i, j, pairSum, digitSum) => digitSum % extraValue === 0;
                    break;
                case "equals":
                    if (diceCount === "1") {
                        condition = (i, j, pairSum, digitSum) => digitSum === extraValue;
                    } else {
                        condition = (i, j, pairSum) => pairSum === extraValue;
                    }
                    break;
            }

            const favorableOutcomes = generateDiceSampleSpace(diceCount, condition);
            const count = favorableOutcomes.length;
            const probability = count / totalOutcomes;

            let resultText = `Probability of ${calcType === "doublet" && diceCount === "1" ? "number " + extraValue : calcType.replace(/([A-Z])/g, ' $1').toLowerCase()}${calcType.match(/above|below|multiple|equals/) || (calcType === "doublet" && diceCount === "1") ? " " + extraValue : ""} is ${count}/${totalOutcomes} or approximately ${(probability).toFixed(4)}.`;
            document.getElementById("resultDice").innerHTML = resultText;
        }

        updateDiceCalcOptions();

        // Card Probability Calculator
        const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
        const suitSymbols = { "Hearts": "♥", "Diamonds": "♦", "Clubs": "♣", "Spades": "♠" };
        const suitTextToName = { "heart": "Hearts", "diamond": "Diamonds", "club": "Clubs", "spade": "Spades" };
        const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
        const totalCards = 52;

        function toggleRemoveCardsInput() {
            const removeCardsToggle = document.getElementById("removeCardsToggle").value;
            const removeCardsInput = document.getElementById("removeCardsInput");
            removeCardsInput.style.display = removeCardsToggle === "yes" ? "block" : "none";
            document.getElementById("cardsToRemove").value = "";
        }

        function toggleCardExtraInput() {
            const calcType = document.getElementById("cardCalcType").value;
            const extraInput = document.getElementById("cardExtraInput");
            const needsInput = ["suit", "number", "greater", "less"];
            extraInput.style.display = needsInput.includes(calcType) ? "block" : "none";
            document.getElementById("cardExtraValue").value = "";
            extraInput.querySelector("input").placeholder = calcType === "suit" ? "Enter suit (e.g., Hearts)" : "Enter number (1-13)";
        }

        function parseCardsToRemove() {
            const cardsToRemoveText = document.getElementById("cardsToRemove").value.trim();
            if (!cardsToRemoveText) return { removedCards: [], duplicates: [], invalid: [] };

            const cards = cardsToRemoveText.split("\n").map(card => card.trim()).filter(card => card);
            const removedCardsSet = new Set();
            const duplicates = [];
            const invalid = [];
            const validRanks = ranks;
            const validSuits = Object.keys(suitTextToName);

            for (let card of cards) {
                const match = card.match(/^([A2-9JQK10]+)\s*\((heart|diamond|club|spade)\)$/i);
                if (match) {
                    const rank = match[1].toUpperCase();
                    const suitText = match[2].toLowerCase();
                    if (validRanks.includes(rank) && validSuits.includes(suitText)) {
                        const suit = suitTextToName[suitText];
                        const cardStr = `${rank}${suitSymbols[suit]}`;
                        if (removedCardsSet.has(cardStr)) {
                            duplicates.push(cardStr);
                        } else {
                            removedCardsSet.add(cardStr);
                        }
                    } else {
                        invalid.push(card);
                    }
                } else {
                    invalid.push(card);
                }
            }

            return { 
                removedCards: Array.from(removedCardsSet), 
                duplicates: duplicates, 
                invalid: invalid 
            };
        }

        function generateCardSampleSpace(condition) {
            const sampleSpaceDiv = document.getElementById("sampleSpaceCard");
            sampleSpaceDiv.innerHTML = "";
            const { removedCards } = parseCardsToRemove();
            const favorableOutcomes = [];
            let totalRemainingCards = totalCards;

            for (let suit of suits) {
                for (let rank of ranks) {
                    const cardValue = rank === "A" ? 1 : 
                                     rank === "J" ? 11 : 
                                     rank === "Q" ? 12 : 
                                     rank === "K" ? 13 : 
                                     parseInt(rank);
                    const cardStr = `${rank}${suitSymbols[suit]}`;
                    const div = document.createElement("div");
                    div.className = "sample-item";
                    if (suit === "Hearts" || suit === "Diamonds") {
                        div.classList.add("red-suit");
                    } else {
                        div.classList.add("black-suit");
                    }
                    div.textContent = cardStr;

                    if (removedCards.includes(cardStr)) {
                        div.classList.add("removed");
                        totalRemainingCards--;
                        continue;
                    }

                    if (condition(suit, rank, cardValue)) {
                        div.classList.add("highlight");
                        favorableOutcomes.push(`${rank} of ${suit}`);
                    }
                    sampleSpaceDiv.appendChild(div);
                }
            }
            return { favorableOutcomes, totalRemainingCards };
        }

        function calculateCardProbability() {
            const calcType = document.getElementById("cardCalcType").value;
            const extraValue = document.getElementById("cardExtraValue").value.trim();
            const removeCardsToggle = document.getElementById("removeCardsToggle").value;
            let condition;

            switch (calcType) {
                case "suit":
                    if (!suits.includes(extraValue)) {
                        document.getElementById("resultCard").innerHTML = "Please enter a valid suit (Hearts, Diamonds, Clubs, Spades).";
                        document.getElementById("sampleSpaceCard").innerHTML = "";
                        return;
                    }
                    condition = (suit) => suit === extraValue;
                    break;
                case "face":
                    condition = (suit, rank) => ["J", "Q", "K"].includes(rank);
                    break;
                case "number":
                    const num = parseInt(extraValue);
                    if (isNaN(num) || num < 1 || num > 13) {
                        document.getElementById("resultCard").innerHTML = "Please enter a number between 1 and 13.";
                        document.getElementById("sampleSpaceCard").innerHTML = "";
                        return;
                    }
                    condition = (suit, rank, cardValue) => cardValue === num;
                    break;
                case "red":
                    condition = (suit) => ["Hearts", "Diamonds"].includes(suit);
                    break;
                case "black":
                    condition = (suit) => ["Clubs", "Spades"].includes(suit);
                    break;
                case "prime":
                    condition = (suit, rank, cardValue) => [2, 3, 5, 7, 11, 13].includes(cardValue);
                    break;
                case "greater":
                    const greaterThan = parseInt(extraValue);
                    if (isNaN(greaterThan) || greaterThan < 1 || greaterThan >= 13) {
                        document.getElementById("resultCard").innerHTML = "Please enter a number between 1 and 12.";
                        document.getElementById("sampleSpaceCard").innerHTML = "";
                        return;
                    }
                    condition = (suit, rank, cardValue) => cardValue > greaterThan;
                    break;
                case "less":
                    const lessThan = parseInt(extraValue);
                    if (isNaN(lessThan) || lessThan <= 1 || lessThan > 13) {
                        document.getElementById("resultCard").innerHTML = "Please enter a number between 2 and 13.";
                        document.getElementById("sampleSpaceCard").innerHTML = "";
                        return;
                    }
                    condition = (suit, rank, cardValue) => cardValue < lessThan;
                    break;
            }

            const { removedCards, duplicates, invalid } = parseCardsToRemove();
            const { favorableOutcomes, totalRemainingCards } = generateCardSampleSpace(condition);
            const count = favorableOutcomes.length;
            const probability = totalRemainingCards > 0 ? count / totalRemainingCards : 0;

            let resultText = "";
            if (totalRemainingCards <= 0) {
                resultText = `Error: All ${totalCards} cards have been removed from the deck. No cards remain to calculate P(E).`;
            } else {
                resultText = `P(E) = Number of favorable outcomes / Total outcomes<br>`;
                resultText += `Event E: ${calcType === "suit" || calcType === "number" || calcType === "greater" || calcType === "less" ? `${calcType} ${extraValue}` : calcType}<br>`;
                resultText += `Number of favorable outcomes: ${count}<br>`;
                resultText += `Total number of possible outcomes: ${totalRemainingCards}<br>`;
                resultText += `P(E) = ${count}/${totalRemainingCards} = ${(probability).toFixed(4)}`;
            }

            if (removeCardsToggle === "yes" && removedCards.length > 0) {
                resultText += `<br><br>Removed ${removedCards.length} card(s): ${removedCards.join(", ")}`;
            }
            if (duplicates.length > 0) {
                resultText += `<br><br>Warning: The following cards were listed multiple times and counted only once: ${duplicates.join(", ")}`;
            }
            if (invalid.length > 0) {
                resultText += `<br><br>Error: The following entries were invalid and ignored: ${invalid.join(", ")}`;
            }

            document.getElementById("resultCard").innerHTML = resultText;
        }

        toggleRemoveCardsInput();
        toggleCardExtraInput();

        // Days in a Year Probability Calculator
        function generateDaysSampleSpace(yearType, targetDay) {
            const sampleSpaceDiv = document.getElementById("sampleSpaceDays");
            sampleSpaceDiv.innerHTML = "";
            const daysInYear = yearType === "normal" ? 365 : 366;
            const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
            const favorableOutcomes = [];

            if (yearType === "normal") {
                for (let i = 0; i < 7; i++) {
                    const count = calculateDayCount(daysInYear, targetDay, i);
                    const div = document.createElement("div");
                    div.className = "sample-item";
                    div.textContent = `${daysOfWeek[i]}: ${count} ${daysOfWeek[targetDay]}s`;
                    if (count === 53) {
                        div.classList.add("highlight");
                        favorableOutcomes.push({ start: daysOfWeek[i], count });
                    }
                    sampleSpaceDiv.appendChild(div);
                }
            } else {
                const prevDay = (targetDay - 1 + 7) % 7;
                const nextDay = (targetDay + 1) % 7;
                const pairs = [
                    { start: prevDay, end: targetDay },
                    { start: targetDay, end: nextDay }
                ];

                pairs.forEach(pair => {
                    const count1 = calculateDayCount(daysInYear, targetDay, pair.start);
                    const count2 = calculateDayCount(daysInYear, targetDay, pair.end);
                    const div = document.createElement("div");
                    div.className = "sample-item";
                    div.textContent = `${daysOfWeek[pair.start]}-${daysOfWeek[pair.end]}: ${count1}-${count2} ${daysOfWeek[targetDay]}s`;
                    if (count1 === 53 || count2 === 53) {
                        div.classList.add("highlight");
                        favorableOutcomes.push({ startPair: `${daysOfWeek[pair.start]}-${daysOfWeek[pair.end]}`, count: Math.max(count1, count2) });
                    }
                    sampleSpaceDiv.appendChild(div);
                });
            }

            return favorableOutcomes;
        }

        function calculateDayCount(daysInYear, targetDay, startDay) {
            const weeks = Math.floor(daysInYear / 7);
            const extraDays = daysInYear % 7;
            let extraOccurrences = 0;

            for (let i = 0; i < extraDays; i++) {
                if ((startDay + i) % 7 === targetDay) {
                    extraOccurrences = 1;
                    break;
                }
            }

            return weeks + extraOccurrences;
        }

        function calculateDays() {
            const yearType = document.getElementById("yearType").value;
            const targetDay = parseInt(document.getElementById("dayOfWeek").value);
            const daysInYear = yearType === "normal" ? 365 : 366;
            const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            const weeks = Math.floor(daysInYear / 7);
            const extraDays = daysInYear % 7;

            const counts = [];
            for (let i = 0; i < 7; i++) {
                counts.push(calculateDayCount(daysInYear, targetDay, i));
            }
            const minCount = Math.min(...counts);
            const maxCount = Math.max(...counts);
            const favorable52 = counts.filter(c => c === 52).length;
            const favorable53 = counts.filter(c => c === 53).length;
            const totalOutcomes = 7;

            const prob52 = favorable52 / totalOutcomes;
            const prob53 = favorable53 / totalOutcomes;

            let explanation = `
                <strong>Result:</strong> In a ${yearType} year (${daysInYear} days), there are ${minCount} or ${maxCount} ${daysOfWeek[targetDay]}s depending on the starting day.<br><br>
                <strong>Formula:</strong> P(E) = Number of favorable outcomes / Total number of outcomes<br>
                - P(${daysOfWeek[targetDay]} occurs ${minCount} times) = ${favorable52}/${totalOutcomes} ≈ ${(prob52).toFixed(4)}<br>
                - P(${daysOfWeek[targetDay]} occurs ${maxCount} times) = ${favorable53}/${totalOutcomes} ≈ ${(prob53).toFixed(4)}<br><br>
                <strong>Step-by-Step Explanation:</strong><br>
                1. Total days in the year = ${daysInYear}.<br>
                2. Number of complete weeks = ${daysInYear} ÷ 7 = ${weeks} weeks (since ${weeks} × 7 = ${weeks * 7}).<br>
                3. Each week has 1 ${daysOfWeek[targetDay]}, so ${weeks} ${daysOfWeek[targetDay]}s are guaranteed.<br>
                4. Extra days = ${daysInYear} - (${weeks} × 7) = ${extraDays} days.<br>
                5. Total possible starting days (outcomes) = 7 (Sun, Mon, ..., Sat).<br>
                6. Calculate occurrences for each starting day:<br>`;

            for (let i = 0; i < 7; i++) {
                const count = calculateDayCount(daysInYear, targetDay, i);
                explanation += `   - If Jan 1 is ${daysOfWeek[i]}: ${count} ${daysOfWeek[targetDay]}s<br>`;
            }
            explanation += `7. Favorable outcomes:<br>
                - ${favorable52} starting days result in ${minCount} ${daysOfWeek[targetDay]}s (P = ${favorable52}/7).<br>
                - ${favorable53} starting days result in ${maxCount} ${daysOfWeek[targetDay]}s (P = ${favorable53}/7).<br>`;

            const favorableOutcomes = generateDaysSampleSpace(yearType, targetDay);
            document.getElementById("resultDays").innerHTML = explanation;
        }
