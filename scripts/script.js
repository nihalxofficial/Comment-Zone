document.getElementById("post-btn").addEventListener("click", function(){
    // console.log("Post button clicked");

    const now = new Date();
    const inputDate = new Date(); // you can change this if needed

    // Remove time part for correct comparison
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    inputDate.setHours(0, 0, 0, 0);

    let dayText;

    if (inputDate.getTime() === today.getTime()) {
    dayText = "Today";
    } else if (inputDate.getTime() === yesterday.getTime()) {
    dayText = "Yesterday";
    } else {
    dayText = inputDate.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

    // Time part
    const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
    });

    let commentElement = document.querySelector(".text-value");
    const comments = commentElement.value;
    let commentSection = document.getElementById("comment-section");
    // commentSection.innerHTML = "";
    let div = document.createElement("div");
    div.className = "flex gap-3 group";
    div.innerHTML = `
    <div class="w-9 h-9 rounded-full bg-blue-200 border-2 border-white shadow-sm shrink-0 flex items-center justify-center text-blue-700 font-semibold text-sm">JD</div>
                <div class="flex-1">
                    <div class="bg-white rounded-2xl p-4 shadow-sm border border-blue-100/80 group-hover:border-blue-200 transition">
                        <div class="flex items-center justify-between mb-1.5">
                            <div class="flex items-center gap-2">
                                <span class="font-medium text-slate-800 text-[0.95rem]">John Doe</span>
                                <span class="text-xs text-blue-300">·</span>
                                <span class="text-xs text-slate-400">${dayText} ${time}</span>
                            </div>
                            <!-- subtle like / reply placeholder (bluish) -->
                            <span class="text-blue-400 text-xs opacity-0 group-hover:opacity-100 transition">❤️ 3</span>
                        </div>
                        <p class="text-slate-600 text-sm leading-relaxed">${comments}</p>
                        <!-- tiny reply badge -->
                        <div class="flex gap-2 mt-2 text-xs text-blue-500">
                            <button class="hover:bg-blue-50 px-2 py-0.5 rounded-full transition">reply</button>
                            <button class="hover:bg-blue-50 px-2 py-0.5 rounded-full transition">like</button>
                        </div>
                    </div>
                </div>
    `

    commentSection.prepend(div);
    commentElement.value = "";
    
})