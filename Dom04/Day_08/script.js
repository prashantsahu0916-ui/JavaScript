// const reels = [ ... ]
// reels ek array hai, ismein 10 objects hain, har object ek reel hai.
// const ka matlab hai ye array baad mein dobara banaya nahi jayega,
// lekin uske andar ka data (jaise isLiked) badla ja sakta hai.
// Har object mein ek reel ki poori detail hai:
// username = kiski reel hai, likeCount = kitne likes,
// isLiked = tumne like kiya hai ya nahi (true/false),
// video = video file ka rasta, userProfile = profile photo ka link,
// isFollowed = tumne follow kiya hai ya nahi.
const reels = [
  {
    username: "rahul_verma",
    likeCount: 24500,
    isLiked: false, // false = like nahi kiya, true = like kiya
    commentCount: 342,
    caption: "Life is better when you explore new places 🌍✨",
    video: "./reels/firstReel.mp4",
    userProfile: "https://i.pravatar.cc/150?img=12",
    shareCount: 125,
    isFollowed: true, // true = Followed, false = Follow karna hai
  },
  {
    username: "priya_sharma",
    likeCount: 18200,
    isLiked: true,
    commentCount: 218,
    caption: "Little moments, big memories ❤️",
    video: "./reels/second.mp4",
    userProfile: "https://i.pravatar.cc/150?img=47",
    shareCount: 89,
    isFollowed: false,
  },
  {
    username: "tech_with_aman",
    likeCount: 45600,
    isLiked: false,
    commentCount: 567,
    caption: "5 coding habits every developer should follow 💻",
    video: "./reels/third.mp4",
    userProfile: "https://i.pravatar.cc/150?img=11",
    shareCount: 340,
    isFollowed: true,
  },
  {
    username: "sneha_fitness",
    likeCount: 32100,
    isLiked: true,
    commentCount: 412,
    caption: "Stay consistent. Results will follow 💪🔥",
    video: "./reels/four.mp4",
    userProfile: "https://i.pravatar.cc/150?img=44",
    shareCount: 210,
    isFollowed: false,
  },
  {
    username: "travel_diaries",
    likeCount: 67800,
    isLiked: false,
    commentCount: 890,
    caption: "Mountains are calling and I must go 🏔️",
    video: "./reels/fifth.mp4",
    userProfile: "https://i.pravatar.cc/150?img=33",
    shareCount: 560,
    isFollowed: true,
  },
  {
    username: "arjun_photography",
    likeCount: 12900,
    isLiked: false,
    commentCount: 156,
    caption: "Capturing moments that last forever 📸",
    video: "./reels/sixth.mp4",
    userProfile: "https://i.pravatar.cc/150?img=15",
    shareCount: 67,
    isFollowed: false,
  },
  {
    username: "neha_cooks",
    likeCount: 28900,
    isLiked: true,
    commentCount: 321,
    caption: "Quick and delicious homemade pasta 🍝",
    video: "./reels/seven.mp4",
    userProfile: "https://i.pravatar.cc/150?img=49",
    shareCount: 145,
    isFollowed: true,
  },
  {
    username: "dev_raj",
    likeCount: 19400,
    isLiked: false,
    commentCount: 187,
    caption: "Learning Java one day at a time ☕",
    video: "./reels/Nine.mp4",
    userProfile: "https://i.pravatar.cc/150?img=13",
    shareCount: 98,
    isFollowed: false,
  },
  {
    username: "riya_dance",
    likeCount: 52300,
    isLiked: true,
    commentCount: 645,
    caption: "Dance like nobody is watching 💃❤️",
    video: "./reels/eigth.mp4",
    userProfile: "https://i.pravatar.cc/150?img=45",
    shareCount: 420,
    isFollowed: true,
  },
  {
    username: "fitness_monk",
    likeCount: 38700,
    isLiked: false,
    commentCount: 498,
    caption: "Discipline is the bridge between goals and success 🔥",
    video: "./reels/ten.mp4",
    userProfile: "https://i.pravatar.cc/150?img=68",
    shareCount: 275,
    isFollowed: false,
  },
];

// sum ek khaali string hai, ye ek dibba hai jismein hum
// saare reels ka HTML ek-ek karke jodte jayenge.
// Shuru mein ye khaali hai, forEach chalte-chalte ye bhar jayega.
var sum = "";

// reels.forEach(function(elem){ ... })
// forEach array ke har item par ek-ek karke ye function chalata hai.
// Pehli baar elem = pehli reel (rahul_verma), dusri baar elem = dusri reel,
// aise 10 baar chalega. elem ka matlab hai "is baar wali reel".
reels.forEach(function (elem) {
  // sum = sum + `...`
  // Har baar is reel ka HTML bana kar purane sum ke peeche jod do.
  // ` ` (backtick) ke andar ${elem.username} likhne se us reel ka
  // asli username/data us jagah aa jata hai, isko template literal kehte hain.
  sum =
    sum +
    `   <div class="reel">
                       <video autoplay loop muted src="${elem.video}"></video>
                     <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}" alt="">
                            <h4>${elem.username}</h4>
                            <button>${elem.isFollowed ? "Unfollow" : "Follow"}</button>
                        </div>
                         <h3>${elem.caption}</h3>
                     </div>
                    <div class="right">
                       <div class="like">
                        <h4 class="like-icon"><i class="${elem.isLiked ? "ri-heart-fill" : "ri-heart-line"}" style="color: ${elem.isLiked ? "red" : "white"}"></i></h4>
                        <h6>${elem.likeCount}</h6>
                       </div>
                       <div class="comment">
                        <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
                        <h6>${elem.commentCount}</h6>
                       </div>
                        <div class="share">
                        <h4 class="share-icon"><i class="ri-send-ins-line"></i></h4>
                        <h6>${elem.shareCount}</h6>
                       </div>
                         <div class="menu">
                        <h4 class="menu-icon"><i class="ri-more-2-fill"></i></h4>
                       </div>
                    </div>
                </div>`;
});
// document.querySelector HTML mein se .all-reels wale div ko dhoondh kar laata hai.
// Ye wahi khaali div hai jo HTML file mein likha hai, jismein reels dikhni hain.
var allReels = document.querySelector(".all-reels");
// innerHTML ka matlab hai us div ke andar ka HTML.
// sum mein 10 reels ka poora HTML jama ho chuka hai, ab wo ek saath
// is div ke andar daal diya jata hai, aur screen par 10 reels dikhne lagti hain.
// Ye kaam ek baar mein hota hai, har reel ke liye alag se nahi.
allReels.innerHTML = sum;

// Like line ka matlab:
// <i class="${elem.isLiked ? "ri-heart-fill" : "ri-heart-line"}" style="color: ${elem.isLiked ? "red" : "white"}">
// ? : ko ternary kehte hain, matlab "agar ye hai to ye, nahi to wo".
// isLiked true hai to class banegi ri-heart-fill (bhara hua heart) aur color red,
// isLiked false hai to class banegi ri-heart-line (khaali heart) aur color white.
// Isliye liked reels ka heart poora laal dikhta hai, baaki ka khaali safed.
