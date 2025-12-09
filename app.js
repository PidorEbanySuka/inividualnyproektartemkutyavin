document.getElementById("translateBtn").onclick = async () => {
    const text = document.getElementById("input").value;

    const res = await fetch("/api/translate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ text })
    });

    const data = await res.json();
    document.getElementById("output").value = data.translation;
};
