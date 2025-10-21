const links = [

        "https://www.youtube.com/shorts/9PGyaaxxvJg",
        "https://www.youtube.com/shorts/fJBtrDM0g4Y",
        "https://www.youtube.com/shorts/u4Ihnuo71SY",
        "https://www.youtube.com/shorts/qlVZzFg4ScI",
        "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1",
        "https://www.youtube.com/watch?v=IXdFA1eMAjA",
        "https://www.youtube.com/shorts/qhNC3OJ1PkY",
        "https://www.youtube.com/shorts/WuqGA1KCb0A",
        "https://www.youtube.com/watch?v=qbn6qoeUvzw",
        "https://www.youtube.com/shorts/53617M3Hp6g",
        "https://www.youtube.com/shorts/L8POZ15HLyY",
        "https://www.youtube.com/shorts/inpgmcijhbo"
        
        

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
