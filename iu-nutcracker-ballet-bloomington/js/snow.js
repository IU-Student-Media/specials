for (let i = 0; i < 25; i++) {
    let el = `
        <div style="
            top: -${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            font-size: 32px;
            animation-duration: ${(Math.random() * 10) + 5}s;
        " class="snowflake">&#10052;</div>
    `
    document.querySelector(".snow-header").innerHTML += el
    document.querySelector(".snow").innerHTML += el
}