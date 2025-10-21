const links = [

        "https://www.youtube.com/watch?v=AOlJRwxTzj4",
        "https://www.youtube.com/watch?v=BmVaIrYQBcQ",
        "https://www.youtube.com/watch?v=xQhEUIysjqw",
        "https://www.youtube.com/watch?v=uLFsBsqwGI8",
        "https://www.youtube.com/shorts/9PGyaaxxvJg"

        ];

        function redirectRandom() {

            const idx = Math.floor(Math.random() * links.length);

            const target = links [idx];

            window.location.href = target;
            
        }

        document.addEventListener("DOMContentLoaded", () => {

            setTimeout(redirectRandom, 200);

        });

        document.addEventListener("click", (e) => {

            if(e.target.id === "manual") {

                e.preventDefault();
                redirectRandom();

            }

        });