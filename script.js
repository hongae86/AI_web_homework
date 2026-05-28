/* ==================== 功能 1：平滑捲動 ==================== */
/* 說明：點擊導覽列時，頁面會平滑地捲動到對應的區塊 */

// 步驟 1：找到頁面上所有的導覽連結
const links = document.querySelectorAll('.nav-link');

// 步驟 2：為每個導覽連結添加「點擊事件」
links.forEach(link => {
    link.addEventListener('click', function(event) {
        // 步驟 2-1：阻止連結的預設行為（正常會直接跳轉）
        event.preventDefault();

        // 步驟 2-2：取得連結的目標位置
        // 例如：<a href="#home"> 的目標就是 "#home"
        const id = this.getAttribute('href');
        
        // 步驟 2-3：在頁面中找到對應 ID 的區塊
        // 例如：找到 <section id="home">...
        const section = document.querySelector(id);

        // 步驟 2-4：檢查是否找到目標，如果找到就捲動
        if (section) {
            section.scrollIntoView({
                behavior: 'smooth'  // 使用平滑捲動效果
            });
        }
    });
});

/* ==================== 功能 2：表單驗證和提交 ==================== */
/* 說明：檢查使用者輸入，並在提交時做出反應 */

// 步驟 1：找到頁面上的聯絡表單
const form = document.getElementById('contactForm');

// 步驟 2：當使用者點擊「提交」按鈕時執行以下程式碼
form.addEventListener('submit', function(event) {
    // 步驟 2-1：阻止表單的預設行為（否則頁面會重新整理）
    event.preventDefault();

    // 步驟 2-2：取得表單裡三個輸入欄位的值
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();

    // 步驟 2-3：檢查是否有空白欄位
    if (name === '' || email === '' || msg === '') {
        alert('⚠️ 請填寫所有欄位！');
        return;  // 停止程式，不執行後續程式碼
    }

    // 步驟 2-4：檢查信箱格式是否正確
    // 例如：test@example.com 是正確格式
    const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailCheck.test(email)) {
        alert('⚠️ 請輸入正確的信箱格式！');
        return;  // 停止程式
    }

        if (msg.length < 10) {
        alert('⚠️ 訊息內容至少需要 10 個字！');
        return;
    }

    // 步驟 2-5：所有檢查都通過，顯示成功訊息
    alert(`✅ 謝謝 ${name}！\n\n我會回覆到：${email}`);

    // 步驟 2-6：清空表單，讓使用者可以填寫新訊息
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
});

/* ==================== 功能 3：卡片載入動畫 ==================== */
/* 說明：頁面載入完成後，卡片會一個一個淡入 */

// 當頁面完全載入完成時執行
window.addEventListener('load', function() {
    // 步驟 1：找到頁面上所有的卡片
    const cards = document.querySelectorAll('.card');

    // 步驟 2：為每一個卡片添加動畫
    cards.forEach((card, index) => {
        // 步驟 2-1：一開始卡片是透明的，位置稍微向下
        card.style.opacity = '0';           // 透明度 = 0（完全透明）
        card.style.transform = 'translateY(20px)';  // 向下移動 20 像素

        // 步驟 2-2：過一段時間後，讓卡片漸漸出現
        setTimeout(() => {
            // 步驟 2-2-1：設定動畫時間（0.6 秒）
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            // 步驟 2-2-2：改變卡片狀態（變不透明，回到正常位置）
            card.style.opacity = '1';       // 透明度 = 1（完全不透明）
            card.style.transform = 'translateY(0)';  // 回到原位置
        }, index * 150);  // 每個卡片延遲 150 毫秒
        // 這樣會形成波浪效果：第1張卡片先出現，然後第2張，再第3張
    });
});

/* ==================== 本檔案的說明 ==================== */
/*
這個 JavaScript 檔案有三個主要工作：

功能 1：平滑捲動
- 當你點擊導覽列的連結時，頁面不會直接跳，而是平滑地捲動
- 這樣看起來更專業

功能 2：表單驗證
- 檢查使用者是否有填寫所有欄位
- 檢查信箱格式是否正確
- 如果有問題會提醒使用者

功能 3：卡片動畫
- 頁面剛載入時，卡片會一個一個淡入
- 讓頁面看起來更生動

初學者提示：
- 慢慢讀每一行，看看註解
- 試著改變數字（例如延遲時間），看看效果
- 不用怕改壞，因為這只是前端程式，不會影響任何資料
*/
