// --- COMPLETE EXAM DATA: 50 ORIGINAL + 50 REFRAMED ---
const allQuestions = [
    // MODULE 1: Data Cleaning (EXACT TEXT)
    { module: 1, question: "A retail store has missing customer phone numbers. What should be done first?", options: ["Delete the column", "Fill with zero", "Identify missing values", "Sort data"], answer: "Identify missing values" },
    { module: 1, question: "Duplicate sales invoices mainly cause", options: ["Faster processing", "Incorrect revenue totals", "Better accuracy", "More rows"], answer: "Incorrect revenue totals" },
    { module: 1, question: "Removing extra spaces in product names is", options: ["Visualization", "Data formatting", "Forecasting", "Regression"], answer: "Data formatting" },
    { module: 1, question: "Sales recorded as '₹10,000' and '10000' shows", options: ["Duplicate issue", "Formatting issue", "Missing value", "Outlier"], answer: "Formatting issue" },
    { module: 1, question: "Missing profit values should be handled to", options: ["Reduce size", "Improve accuracy", "Delete data", "Add rows"], answer: "Improve accuracy" },
    { module: 1, question: "An outlier in sales data is", options: ["Repeated value", "Extremely high or low value", "Blank cell", "Text value"], answer: "Extremely high or low value" },
    { module: 1, question: "A salary of ₹5,00,000 when others earn ₹30,000 is", options: ["Normal", "Duplicate", "Outlier", "Formatting error"], answer: "Outlier" },
    { module: 1, question: "Which R function checks missing values?", options: ["mean()", "sum()", "is.na()", "cor()"], answer: "is.na()" },
    { module: 1, question: "Removing blank rows improves", options: ["Marketing", "Data quality", "Advertising", "Sales"], answer: "Data quality" },
    { module: 1, question: "Changing 'jan', 'JAN' to 'Jan' is", options: ["Sorting", "Standardization", "Plotting", "Testing"], answer: "Standardization" },
    { module: 1, question: "Clean data helps businesses to", options: ["Increase staff", "Make correct decisions", "Reduce tax", "Print reports"], answer: "Make correct decisions" },
    { module: 1, question: "Sales amount should be stored as", options: ["Character", "Logical", "Numeric", "Factor"], answer: "Numeric" },
    { module: 1, question: "Removing duplicate customers improves", options: ["Profit", "Accuracy", "Graphics", "Coding"], answer: "Accuracy" },
    { module: 1, question: "Missing profit values affect", options: ["Advertising", "Analysis results", "Sales", "Customers"], answer: "Analysis results" },
    { module: 1, question: "Converting text to date format is", options: ["Cleaning", "Forecasting", "Plotting", "Testing"], answer: "Cleaning" },
    { module: 1, question: "Which R function removes NA values?", options: ["na.omit()", "sum()", "plot()", "cor()"], answer: "na.omit()" },
    { module: 1, question: "Data cleaning is done before", options: ["Analysis", "Marketing", "Sales", "Hiring"], answer: "Analysis" },
    { module: 1, question: "Wrong product codes cause", options: ["Higher sales", "Data errors", "Better reports", "Visualization"], answer: "Data errors" },
    { module: 1, question: "Checking negative sales values is part of", options: ["Cleaning", "Regression", "Charting", "Index"], answer: "Cleaning" },
    { module: 1, question: "Clean data leads to", options: ["Wrong decisions", "Confusion", "Reliable analysis", "Less profit"], answer: "Reliable analysis" },

    // MODULE 2: Data Visualization (EXACT TEXT)
    { module: 2, question: "Bar charts are best for comparing", options: ["Time", "Categories", "Trends", "Errors"], answer: "Categories" },
    { module: 2, question: "Line charts are best to show", options: ["Categories", "Time trends", "Profits", "Costs"], answer: "Time trends" },
    { module: 2, question: "A pie chart shows", options: ["Trend", "Proportion", "Error", "Mean"], answer: "Proportion" },
    { module: 2, question: "Best chart for monthly sales is", options: ["Pie", "Bar", "Line", "Histogram"], answer: "Line" },
    { module: 2, question: "Visuals help managers to", options: ["Code", "Understand data", "Print reports", "Type"], answer: "Understand data" },
    { module: 2, question: "Histogram shows", options: ["Trend", "Distribution", "Profit", "Cost"], answer: "Distribution" },
    { module: 2, question: "A dashboard displays", options: ["One value", "Multiple KPIs", "One chart", "One table"], answer: "Multiple KPIs" },
    { module: 2, question: "R function for bar chart is", options: ["barplot()", "cor()", "mean()", "ts()"], answer: "barplot()" },
    { module: 2, question: "Line chart is useful for", options: ["Monthly revenue", "Product names", "Cities", "Employees"], answer: "Monthly revenue" },
    { module: 2, question: "Visualization helps find", options: ["Errors", "Patterns", "Dates", "Names"], answer: "Patterns" },
    { module: 2, question: "Scatter plot shows", options: ["Categories", "Relationship", "Trend", "Cost"], answer: "Relationship" },
    { module: 2, question: "Visual reports are useful for", options: ["Teachers", "Analysts", "Managers", "All"], answer: "All" },
    { module: 2, question: "Charts are better than tables for", options: ["Storage", "Understanding", "Coding", "Printing"], answer: "Understanding" },
    { module: 2, question: "Best chart for market share is", options: ["Pie", "Line", "Scatter", "Bar"], answer: "Pie" },
    { module: 2, question: "plot() in R is used to", options: ["Clean data", "Draw charts", "Test data", "Import data"], answer: "Draw charts" },
    { module: 2, question: "Visualization supports", options: ["Guessing", "Decision-making", "Typing", "Coding"], answer: "Decision-making" },
    { module: 2, question: "Bar charts compare", options: ["Time", "Groups", "Errors", "Growth"], answer: "Groups" },
    { module: 2, question: "Visual trends help in", options: ["Strategy", "Cleaning", "Entry", "Printing"], answer: "Strategy" },
    { module: 2, question: "Scatter plot is used for", options: ["Sales", "Relationship", "Time", "Profit"], answer: "Relationship" },
    { module: 2, question: "Visualization turns data into", options: ["Stories", "Graphs", "Code", "Tables"], answer: "Stories" },

    // MODULE 3: Statistical Testing (Q41-Q50 EXACT, Q51-Q60 REFRAMED)
    { module: 3, question: "A t-test is used to compare", options: ["Two means", "Two profits", "Two charts", "Two indexes"], answer: "Two means" },
    { module: 3, question: "An F-test compares", options: ["Means", "Variances", "Prices", "Sales"], answer: "Variances" },
    { module: 3, question: "Mann-Whitney U test is used when data is", options: ["Normally distributed", "Not normally distributed", "Very large", "Time-based"], answer: "Not normally distributed" },
    { module: 3, question: "Chi-square test is used to study", options: ["Mean", "Relationship between categories", "Trend", "Growth"], answer: "Relationship between categories" },
    { module: 3, question: "Statistical tests help businesses to", options: ["Guess results", "Make data-based decisions", "Draw charts", "Clean data"], answer: "Make data-based decisions" },
    { module: 3, question: "A p-value shows", options: ["Price", "Probability", "Profit", "Plot"], answer: "Probability" },
    { module: 3, question: "If p-value < 0.05, the result is", options: ["Random", "Statistically significant", "Wrong", "Zero"], answer: "Statistically significant" },
    { module: 3, question: "Comparing average sales of two branches uses", options: ["t-test", "Pie chart", "Bar chart", "Index"], answer: "t-test" },
    { module: 3, question: "Chi-square test is suitable for", options: ["Salary data", "Survey data", "Trend data", "Profit"], answer: "Survey data" },
    { module: 3, question: "U test is preferred when data", options: ["Has trend", "Is not normally distributed", "Is very large", "Has index"], answer: "Is not normally distributed" },
    // --- START REFRAMED MODULE 3 ---
    { module: 3, question: "Which test evaluates the equality of variances between two groups?", options: ["Z-test", "F-test", "ANOVA", "Pearson"], answer: "F-test" },
    { module: 3, question: "In corporate strategy, what does a validated Hypothesis verify?", options: ["Executive intuition", "Business assumptions via data", "Software speed", "Printer settings"], answer: "Business assumptions via data" },
    { module: 3, question: "A researcher uses statistical testing primarily to decrease what?", options: ["Operational cost", "Decision-making risk", "Dataset volume", "Chart complexity"], answer: "Decision-making risk" },
    { module: 3, question: "What is the core assumption of a Null Hypothesis?", options: ["Total growth", "No significant difference", "Guaranteed profit", "Data error"], answer: "No significant difference" },
    { module: 3, question: "Which hypothesis suggests that an observed effect is real and not due to chance?", options: ["Secondary", "Alternative", "Static", "Void"], answer: "Alternative" },
    { module: 3, question: "To perform a t-test in R, which syntax is required?", options: ["t.test()", "ttest.do()", "compare.means()", "stats.t()"], answer: "t.test()" },
    { module: 3, question: "Identifying the association between two categorical variables requires which method?", options: ["Linear Regression", "Chi-square test", "Moving Average", "Logistics"], answer: "Chi-square test" },
    { module: 3, question: "Modern marketing teams use statistical inference to achieve what?", options: ["Faster typing", "Data-driven strategies", "Manual entry", "Paper reports"], answer: "Data-driven strategies" },
    { module: 3, question: "Analyzing loan default rates across different demographic groups is best done via:", options: ["Scatter plots", "Chi-square analysis", "Pie charts", "Word clouds"], answer: "Chi-square analysis" },
    { module: 3, question: "Utilizing statistical logic prevents which major business pitfall?", options: ["High electricity use", "Erroneous strategic decisions", "Too many charts", "Small datasets"], answer: "Erroneous strategic decisions" },

    // MODULE 4: Correlation & Covariance (REFRAMED Q61–Q80)
    { module: 4, question: "What does a correlation coefficient primarily describe?", options: ["Time passage", "Direction and strength of a relationship", "Net profit", "Individual unit price"], answer: "Direction and strength of a relationship" },
    { module: 4, question: "Covariance provides insight into which aspect of two variables?", options: ["Their joint direction", "Their absolute strength", "Long-term trend", "Baseline index"], answer: "Their joint direction" },
    { module: 4, question: "When two variables move in synchronization in the same direction, they show:", options: ["Inverse relation", "Positive correlation", "Random noise", "Zero bias"], answer: "Positive correlation" },
    { module: 4, question: "If sales volume rises consistently alongside advertising spend, the correlation is:", options: ["Negative", "Positive", "Non-existent", "Inverse"], answer: "Positive" },
    { module: 4, question: "Which visualization tool is essential for identifying correlation patterns?", options: ["Scatter Plot", "Box Plot", "Gantt Chart", "Circular Map"], answer: "Scatter Plot" },
    { module: 4, question: "In a gold-standard economy, gold and silver prices typically exhibit:", options: ["Negative correlation", "Positive correlation", "Independence", "Chaos"], answer: "Positive correlation" },
    { module: 4, question: "The mathematical range for a correlation coefficient is restricted to:", options: ["0 to 100", "-1 to +1", "Unlimited", "0 to 1"], answer: "-1 to +1" },
    { module: 4, question: "Unlike correlation, covariance is known for having:", options: ["A fixed scale", "No standardized range", "Only positive outputs", "Binary results"], answer: "No standardized range" },
    { module: 4, question: "Correlation can be defined as the standardized version of what?", options: ["Standard Deviation", "Covariance", "Variance", "Median"], answer: "Covariance" },
    { module: 4, question: "An upward-sloping cluster of points on a scatter graph indicates:", options: ["Negative linear relation", "Positive linear relation", "Curvilinear relation", "System failure"], answer: "Positive linear relation" },
    { module: 4, question: "The relationship between Product Price and Consumer Demand is usually:", options: ["Positive", "Negative", "Neutral", "Constant"], answer: "Negative" },
    { module: 4, question: "Why is correlation analysis vital for business intelligence?", options: ["Identifying dependencies", "Formatting spreadsheets", "Generating invoices", "Software updates"], answer: "Identifying dependencies" },
    { module: 4, question: "If one variable's growth leads to another's decline, the covariance is:", options: ["Neutral", "Negative", "Positive", "Undefined"], answer: "Negative" },
    { module: 4, question: "In the R environment, which command calculates correlation?", options: ["cor()", "correlation.calc()", "relate()", "get_cor()"], answer: "cor()" },
    { module: 4, question: "Which R function is used to compute the covariance matrix?", options: ["matrix.cov()", "cov()", "var_cov()", "stats_cov()"], answer: "cov()" },
    { module: 4, question: "Visualizing the 'tightness' of a relationship between variables is best done with a:", options: ["Pie Chart", "Scatter Plot", "Bar Graph", "Histogram"], answer: "Scatter Plot" },
    { module: 4, question: "In labor economics, Years of Experience and Annual Salary usually have a:", options: ["Negative link", "Positive link", "Zero link", "Static link"], answer: "Positive link" },
    { module: 4, question: "Understanding variable relationships through correlation allows managers to:", options: ["Predict outcomes", "Clean row data", "Enter manual logs", "Format text"], answer: "Predict outcomes" },
    { module: 4, question: "The primary limitation of covariance is that it lacks:", options: ["Directional data", "A measure of strength", "Mathematical proof", "Graphical support"], answer: "A measure of strength" },
    { module: 4, question: "Data scientists use Scatter Plots to confirm:", options: ["Correlation validity", "Server uptime", "Font size", "Row counts"], answer: "Correlation validity" },

    // MODULE 5: Time Series & Growth (REFRAMED Q81–Q100)
    { module: 5, question: "What defines a 'Time Series' dataset?", options: ["Categorical sorting", "Data points indexed in time order", "Random sampling", "Geographical mapping"], answer: "Data points indexed in time order" },
    { module: 5, question: "Tracking a company's revenue every month for 5 years creates a:", options: ["Cross-sectional study", "Time Series", "Factor analysis", "Pie hierarchy"], answer: "Time Series" },
    { module: 5, question: "In forecasting, a 'Trend' represents what?", options: ["Sudden spikes", "Long-term directional movement", "Random noise", "Index baseline"], answer: "Long-term directional movement" },
    { module: 5, question: "Patterns that repeat at regular intervals (e.g., weekly or annually) are called:", options: ["Cycles", "Seasonality", "Trends", "Randomness"], answer: "Seasonality" },
    { module: 5, question: "A surge in umbrella sales during the monsoon is an example of:", options: ["Secular trend", "Seasonality", "Cyclical error", "Stationarity"], answer: "Seasonality" },
    { module: 5, question: "What is the primary function of an Index Number?", options: ["Measuring absolute value", "Comparing current vs. base period performance", "Sorting names", "Calculating mean"], answer: "Comparing current vs. base period performance" },
    { module: 5, question: "The 'Growth Rate' is a metric used to determine:", options: ["Speed of change over time", "Total budget", "Database size", "Employee count"], answer: "Speed of change over time" },
    { module: 5, question: "In index calculations, the base year is conventionally assigned a value of:", options: ["0", "1", "100", "1000"], answer: "100" },
    { module: 5, question: "A steady, multi-year rise in stock prices is categorized as a:", options: ["Seasonal shift", "Trend", "Random walk", "Daily index"], answer: "Trend" },
    { module: 5, question: "Increased demand for heaters during winter months is a:", options: ["Trend line", "Seasonal pattern", "Growth spike", "Measurement error"], answer: "Seasonal pattern" },
    { module: 5, question: "Which R function converts a numeric vector into a time-series object?", options: ["timeseries()", "ts()", "make.time()", "as.series()"], answer: "ts()" },
    { module: 5, question: "Economists use Index Numbers mainly to:", options: ["Monitor performance relatively", "Delete old data", "Format charts", "Input raw text"], answer: "Monitor performance relatively" },
    { module: 5, question: "Growth percentage provides a direct measure of what?", options: ["Total units sold", "Rate of expansion or contraction", "Gross profit", "Operating cost"], answer: "Rate of expansion or contraction" },
    { module: 5, question: "The core purpose of Time Series Analysis is:", options: ["Predictive forecasting", "Data cleaning", "Record printing", "Manual entry"], answer: "Predictive forecasting" },
    { module: 5, question: "A dataset of daily exchange rates over the last decade is a:", options: ["Factor variable", "Time Series", "Nominal list", "Simple Index"], answer: "Time Series" },
    { module: 5, question: "Identifying long-term trends is crucial for which business function?", options: ["Strategic Planning", "Font selection", "Keyboard repair", "Data sanitization"], answer: "Strategic Planning" },
    { module: 5, question: "An Index value of 125 relative to a base of 100 indicates:", options: ["25% decline", "25% increase", "No change", "Total loss"], answer: "25% increase" },
    { module: 5, question: "If a company reports a 15% growth rate, it means:", options: ["They lost 15% value", "Revenue increased by 15%", "Static performance", "A data entry error"], answer: "Revenue increased by 15%" },
    { module: 5, question: "Forecasting models allow managers to:", options: ["Guess blindly", "Anticipate future demand", "Remove blank rows", "Format reports"], answer: "Anticipate future demand" },
    { module: 5, question: "Recognizing seasonal patterns helps businesses optimize:", options: ["Inventory and supply chain", "Row deletion", "Font colors", "Variable names"], answer: "Inventory and supply chain" }
];

// --- GAME LOGIC ---
let currentQs = [], qIndex = 0, score = 0, mistakes = [];
let totalTime = 1800; // 30 minutes
let globalTimerInterval;
let currentModule = 1;

function startFullExam() {
    currentModule = 1; score = 0; mistakes = []; totalTime = 1800;
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    document.getElementById('exam-timer-bar').classList.remove('hidden');
    startGlobalTimer();
    loadModule(currentModule);
}

function startGlobalTimer() {
    clearInterval(globalTimerInterval);
    const timerDisplay = document.getElementById('global-timer');
    globalTimerInterval = setInterval(() => {
        totalTime--;
        let mins = Math.floor(totalTime / 60);
        let secs = totalTime % 60;
        timerDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        if (totalTime <= 0) {
            clearInterval(globalTimerInterval);
            alert("TIME EXPIRED! The exam will now reset.");
            location.reload(); 
        }
    }, 1000);
}

function loadModule(modNum) {
    let filtered = allQuestions.filter(q => q.module === modNum);
    currentQs = filtered.sort(() => Math.random() - 0.5); 
    qIndex = 0;
    document.getElementById('module-indicator').innerText = "MODULE " + modNum;
    loadQuestion();
}

function loadQuestion() {
    const questionTextElement = document.getElementById('question-text');
    const answerContainer = document.getElementById('answer-buttons');
    const nextBtn = document.getElementById('next-btn');
    answerContainer.innerHTML = "";
    nextBtn.classList.add('hidden');
    
    let q = currentQs[qIndex];
    questionTextElement.innerText = q.question; 
    document.getElementById('question-number').innerText = `Progress: ${qIndex + 1} / ${currentQs.length}`;
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => checkAns(btn, q.answer);
        answerContainer.appendChild(btn);
    });
}

function checkAns(btn, correct) {
    const allBtns = document.querySelectorAll('.vertical-options button');
    allBtns.forEach(b => b.disabled = true);
    if (btn.innerText === correct) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('incorrect');
        allBtns.forEach(b => { if (b.innerText === correct) b.classList.add('correct'); });
        mistakes.push({ q: currentQs[qIndex].question, correct: correct, mod: currentModule });
    }
    document.getElementById('score-display').innerText = `Total Score: ${score}`;
    document.getElementById('next-btn').classList.remove('hidden');
}

function handleNextClick() {
    qIndex++;
    if (qIndex < currentQs.length) {
        loadQuestion();
    } else {
        if (currentModule < 5) {
            showTransition(currentModule);
        } else {
            finishExam();
        }
    }
}

function showTransition(finishedMod) {
    const overlay = document.getElementById('transition-overlay');
    const title = document.getElementById('transition-title');
    document.getElementById('quiz-screen').classList.add('hidden');
    title.innerText = `Module ${finishedMod} Complete!`;
    overlay.classList.remove('hidden');
}

function closeTransition() {
    document.getElementById('transition-overlay').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    currentModule++;
    loadModule(currentModule);
}

function finishExam() {
    clearInterval(globalTimerInterval);
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('exam-timer-bar').classList.add('hidden');
    document.getElementById('overview-screen').classList.remove('hidden');
    const list = document.getElementById('wrong-list');
    list.innerHTML = `<h3>Final Score: ${score} / ${allQuestions.length}</h3>`;
    mistakes.forEach(m => {
        list.innerHTML += `<div class='review-item'><p><small>Mod ${m.mod}</small></p><p><b>Q:</b> ${m.q}</p><p style='color:#2ecc71'><b>Correct:</b> ${m.correct}</p></div>`;
    });
}