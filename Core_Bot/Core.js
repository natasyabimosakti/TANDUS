// babon_core.js
window.initBabonLogic = function (namagroup19, Comment19, comment19) {

    var PortServer =
        // --- 1. KEEP-ALIVE RINGAN (Tanpa memblokir focus/blur/addEventListener native Facebook) ---
        (function () {
            try {
                Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
                Object.defineProperty(document, 'hidden', { value: false, configurable: true });
            } catch (e) { }
        })();


    // --- SISTEM PENGUNCI MULTI-TAB SUPER CEPAT (< 0.1 ms) ---
    const MY_TAB_ID = Math.random().toString(36).substring(2, 10); // ID unik untuk tab ini

    // Fungsi dinamis untuk mendapatkan key grup tab ini berdasarkan nama grup bot dan ID grup dari URL Facebook
    function getGroupLockKeys() {
        const keys = [];
        // 1. Prioritas utama: nama grup yang di-resolve oleh bot untuk halaman ini (grouptToPost)
        if (typeof grouptToPost === 'string' && grouptToPost.trim() !== '') {
            keys.push("FB_WIN_LOCK_" + grouptToPost.trim().toLowerCase().replace(/\s+/g, '_'));
        }
        // 2. ID grup dari URL Facebook (prioritaskan cekurlutama / __wlsec karena menyimpan URL asli sebelum redirect ke www.facebook.com)
        let url = (typeof cekurlutama !== 'undefined' && cekurlutama.includes("group")) ? cekurlutama : "";
        if (!url) {
            try {
                const tw = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
                if (tw.__wlsec && tw.__wlsec.json_struct) {
                    const parsed = JSON.parse(tw.__wlsec.json_struct);
                    if (parsed?.requestedUrlFromWww && parsed.requestedUrlFromWww.includes("group")) {
                        url = parsed.requestedUrlFromWww;
                    }
                }
            } catch (e) { }
        }
        if (!url && typeof location !== 'undefined' && location.href.includes("group")) {
            url = location.href;
        }
        const match = url.match(/\/groups\/([^\/?#]+)/);
        if (match && match[1]) {
            const idKey = "FB_WIN_LOCK_" + match[1].toLowerCase().replace(/\s+/g, '_');
            if (!keys.includes(idKey)) keys.push(idKey);
        }
        return keys;
    }

    function markGroupDone() {
        const lockKeys = getGroupLockKeys();
        const now = Date.now();
        for (const key of lockKeys) {
            localStorage.setItem(key + "_DONE", `${MY_TAB_ID}|${now}`);
        }
    }

    function isWinnerTab() {
        const lockKeys = getGroupLockKeys();
        if (lockKeys.length === 0) return true; // Jika identitas grup belum terdefinisi, jangan matikan tab

        const primaryKey = lockKeys[0];
        const globalTimeMs = Date.now();
        const myToken = MY_TAB_ID + "|" + globalTimeMs + "|" + performance.now();
        const expMs = (typeof EXPIRATION_MS !== 'undefined' && EXPIRATION_MS) ? EXPIRATION_MS : 300000;

        // 1. Cek apakah ada tab lain di grup yang sama yang sudah selesai komentar (_DONE) atau sedang memegang lock
        for (const key of lockKeys) {
            const doneData = localStorage.getItem(key + "_DONE");
            if (doneData) {
                const parts = doneData.split("|");
                const ownerTab = parts[0];
                const doneTime = parseInt(parts[1]);
                if (ownerTab !== MY_TAB_ID && (globalTimeMs - doneTime < expMs)) {
                    console.log(`[Multi-Tab] Grup (${key}) sudah selesai dikomentari oleh tab ${ownerTab}. Tab ini keluar.`);
                    return false;
                }
            }

            const lockData = localStorage.getItem(key);
            if (lockData) {
                const parts = lockData.split("|");
                const ownerTab = parts[0];
                const lockTime = parseInt(parts[1]);

                // Jika tab ini adalah pemilik lock sebelumnya (misal eksekusi ulang), berarti aman
                if (ownerTab === MY_TAB_ID) {
                    return true;
                }

                // Mencegah deadlock: Jika lock masih valid (< 20 detik) dan dipegang tab lain, tab ini KALAH
                if (globalTimeMs - lockTime < 20000) {
                    console.log(`[Multi-Tab] Kalah lock pada grup (${key}) oleh tab: ${ownerTab}`);
                    return false; // Lock masih valid dan dipegang tab lain di grup yang sama, tab ini KALAH
                }
            }
        }

        // 2. Jika kosong atau lock basi, tab ini MENGAMBIL ALIH (< 0.02ms)
        for (const key of lockKeys) {
            localStorage.setItem(key, myToken);
        }

        // 3. Double check mikro-detik
        if (localStorage.getItem(primaryKey) !== myToken) {
            return false; // Kalah cepat dalam hitungan mikrodetik
        }

        return true; // Tab ini MENANG dan berhak komentar!
    }

    // Listener realtime antar-tab: jika ada tab lain di grup yang sama sudah mengambil lock atau berhasil komentar, segera tutup tab ini
    window.addEventListener('storage', (event) => {
        if (!event.key || commentDone) return;
        const lockKeys = getGroupLockKeys();
        const isMatch = lockKeys.some(key => event.key === key || event.key === (key + "_DONE"));
        if (isMatch && event.newValue) {
            const parts = event.newValue.split("|");
            const ownerTab = parts[0];
            if (ownerTab && ownerTab !== MY_TAB_ID) {
                console.log(`[Multi-Tab Realtime] Tab lain (${ownerTab}) di grup yang sama (${event.key}) sudah aktif/selesai komentar. Menutup tab ini...`);
                commentDone = true;
                if (botObserver) botObserver.disconnect();
                if (masterObserver) masterObserver.disconnect();
                if (myObservere) myObservere.disconnect();
                location.href = "about:blank";
            }
        }
    });
    // Menentukan URL berdasarkan variabel global pasar (dari @require)
    var baseURL = `http://127.0.0.1:8080/${Comment19}.json`;
    var URLGROUP = baseURL;

    if (typeof pasar !== 'undefined') {
        if (pasar === "SG") {
            URLGROUP = `http://127.0.0.1:8080/${Comment19}_SG.json`;
        } else if (pasar === "SD") {
            URLGROUP = `http://127.0.0.1:8080/${Comment19}_SD.json`;
        }
    }
    var nama_FB_Global = "Unknown"
    var keyword = ["●HONGKONG●", "ROM", "P4S4RAN", "P4S4RAN SGP", "PASARAN SDY", "T-BAK", "ROOM", "R**M", "𝗥𝗢𝗢𝗠", "LOMBA", "𝗟𝗢𝗠𝗕𝗔", "𝐋𝐎𝗠𝗕𝐀", "LIMBA", "ROM", "R00M", "login", "𝐑𝐎𝐎𝐌", "nemo", "l0mb4", "lomb4", "l0mba", "𝗥𝟬𝟬𝗠", "𝗟𝟬𝗠𝗕𝗔", "𝘙𝘖𝘖𝘔", "hatori", "klikh4tori001", "🅻🅾🅼🅱🅰"]
    var Backlist = ["pemenang lomba", "rekap", "natidulu", "room lomba freebet", "result", "juara lomba", "r3k4p", "r3kap", "rek4p", "undang"]
    const keywordLower = keyword.map(k => k.toLowerCase());
    const backlistLower = Backlist.map(b => b.toLowerCase());
    const MIN_BARU_RX = /\b(?:[0-9]|1[0-5])\s*menit\b/;
    var URLADMIN = "http://127.0.0.1:8080/Admin_group_Baru.json";
    var TELEGRAM_TOKEN = '8841941027:-qJTrFa4';
    var TELEGRAM_CHAT_ID = '-1002717306025';
    let adminList = [];
    let cleanedAdminList = [];
    let allowAllAdmins = false;
    var SCRIPT_NAME = Comment19
    let isAdminListReady = false; // Flag penanda kesiapan data
    var refresh = 280; // Interval cepat & bervariasi (~280-360ms) agar responsif tapi tetap wajar
    var refreshNonUser = 280;
    let commentDone = false; // Flag untuk menghentikan aksi jika bot sudah selesai bertugas
    let lastRefreshFeedState = "20"; // Menyimpan ID postingan terakhir untuk mendeteksi perubahan feed
    let lastObservedUrl = location.href;
    const LOCAL_KEY = "cachedAdminList";
    const VERSION_KEY = "cachedAdminVersion";
    let watchdogTimer = null; // Timer untuk mencegah bot macet jika refresh gagal
    var commentToPost = ""; // Dikosongkan agar tidak mengirim komentar default sebelum data siap
    let botObserver = null; // Observer utama untuk memantau feed
    var grouptToPost = '';
    var groupNames = [];
    var CommentList = [];
    let countA = 0;
    let sedangProses = false;
    let sedangKlikUrutkan = false;
    let lastMessageSent = "";
    var sudahkirim = false
    var observersudahjalam = false;
    var observers = null
    var groups = [];
    var ToastProfile = "";
    var skiper = false;
    var now = Date.now();
    var EXPIRATION_MS = 5 * 60 * 1000;
    var currentFeedState = "";
    var cekurlutama = ""
    var ceksimulasi = false;
    const fastOpts = { bubbles: true, cancelable: true };
    const mDown = new MouseEvent("mousedown", fastOpts);
    const mUp = new MouseEvent("mouseup", fastOpts);
    // 1. CACHE NATIVE SETTER: Pindahkan ke luar agar tidak dihitung dalam blok waktu komentari
    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set ||
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;

    // 2. OPTIMISASI GLOBAL (Safe Mode): Jangan matikan logger/telemetry & scheduler internal Facebook
    function Optimisasi() {
        // Dibiarkan aktif apa adanya agar telemetry interaksi Facebook tetap wajar & tidak memicu checkpoint
    }
    Optimisasi();
    // Gunakan unsafeWindow jika kamu bermain di Tampermonkey/Violentmonkey



    console.log(cekurlutama)
    let myObservere = null;
    let masterObserver = null;
    var obs3 = false;
    let masterCheckScheduled = false;
    let lastLogoutCheckTs = 0;
    function initMasterObserver() {
        if (obs3) return;
        obs3 = true;
        if (masterObserver) return;

        masterObserver = new MutationObserver((mutations) => {
            // 1. Cek Aktivitas Terbaru saja di jalur cepat
            let needCheckMasalah = false;
            for (const mutation of mutations) {
                for (const node of mutation.addedNodes) {
                    if (node.nodeType !== 1 && node.nodeType !== 3) continue;
                    needCheckMasalah = true;

                    if (!commentDone && cekurlutama.includes("group")) {
                        const text = node.textContent || "";
                        if (text.includes("Aktivitas terbaru") || text.includes("Aktivitas terkini")) {
                            const tombol = node.querySelectorAll?.("[role='button']");
                            if (tombol && tombol.length >= 2) {
                                tombol.forEach(btn => {
                                    if (countA < 3) {
                                        if (btn.textContent.includes("Postingan baru")) {
                                            btn.click();
                                            countA++;
                                        }
                                    } else {
                                        setTimeout(() => {
                                            if (btn.textContent.includes("Aktivitas terbaru") || btn.textContent.includes("Aktivitas terkini")) {
                                                btn.click();
                                                countA = 0;
                                            }
                                        }, 25);
                                    }
                                });
                            }
                        }
                    }
                }
            }

            // Defer pengecekan dialog/masalah agar tidak menyela prioritas BOTMODE() & komentari()
            if (needCheckMasalah && !masterCheckScheduled) {
                masterCheckScheduled = true;
                setTimeout(() => {
                    masterCheckScheduled = false;
                    const dialog = document.querySelector('[role="dialog"]');
                    const presentation = document.querySelector('[role="presentation"]');
                    const dialogVscroller = document.querySelector(".dialog-vscroller");
                    sedangKlikUrutkan = !!(presentation || dialogVscroller);
                    sedangProses = !!dialog;
                    cekMasalah();
                    cekMasalah2();
                    const nowTs = Date.now();
                    if (nowTs - lastLogoutCheckTs > 2000) {
                        lastLogoutCheckTs = nowTs;
                        cekLogout();
                    }
                }, 0);
            }
        });

        masterObserver.observe(document.body, { childList: true, subtree: true });
        console.log("🛠️ Master Observer diaktifkan.");

        // Observer Realtime khusus untuk mendeteksi snackbar sukses.
        // Berjalan independen dari masterObserver agar tidak terputus oleh cekMasalah()
        const snackbarObserver = new MutationObserver(() => {
            const snackbarGlobal = document.querySelector(".snackbar-container.show");
            if (snackbarGlobal) {
                const sbText = snackbarGlobal.textContent?.toLowerCase() || "";
                if (sbText.includes('diposting') || sbText.includes('berhasil')) {
                    commentDone = true;
                    markGroupDone();
                    snackbarObserver.disconnect();

                    getToastProfile();
                    let reportDone = Promise.resolve();
                    if (grouptToPost.length > 0 && ToastProfile !== "" && nama_FB_Global !== "Unknown") {
                        reportDone = kirimDataKeLokal({
                            "type": "Online",
                            "profile": ToastProfile,
                            "account": {
                                [SCRIPT_NAME]: nama_FB_Global
                            },
                            "group": grouptToPost,
                            "models": "Diposting",
                            "pasar": pasar
                        });
                        console.log("diposting Sudah Berhasil ______________________");
                    }
                    console.log("diposting Sudah Berhasil _____________REALTIME_SUCCESS_________");

                    Blockafter();
                    const closeDelay = 25000 + Math.floor(Math.random() * 20000);
                    setTimeout(() => {
                        if (masterObserver) masterObserver.disconnect();
                        location.href = "about:blank";
                    }, closeDelay);
                }
            }
        });

        // Memantau penambahan elemen, perubahan teks, dan penambahan class (seperti .show)
        snackbarObserver.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class'],
            characterData: true
        });
    }

    async function tungguGroupAsync() {
        const start = Date.now();
        while (Date.now() - start < 15000) { // 15 detik timeout
            const result = getCommentForGroup();
            if (result && result.comment && result.groupName) {
                commentToPost = Random(result.comment);
                grouptToPost = result.groupName;
                window.commentToPost = commentToPost; // Pastikan variabel global terupdate
                console.log("✅ Nama grup : " + grouptToPost + " | Comment : " + commentToPost);
                groups = groupNames.map(groupId => ({ groupId, defaultValue: false }));
                await manageGroups();

                return { commentToPost, grouptToPost };
            }
            await new Promise(r => setTimeout(r, 500));
        }
        console.warn("⚠️ Timeout tunggu grup.");
        return null;
    }

    function Random(comment) {
        const numberRegex = /\d{2}/g;
        const rawNumbers = [...comment.matchAll(numberRegex)];
        const validNumbers = rawNumbers.filter(match => {
            const i = match.index;
            const before = comment[i - 1] || '';
            const after = comment[i + 2] || '';
            return !(/[a-z0-9]/i.test(before)) && !(/[a-z]/i.test(after));
        });
        if (validNumbers.length < 2) return comment;
        const lastCount = Math.min(3, validNumbers.length);
        const lastNums = validNumbers.slice(-lastCount);
        const separators = [];
        for (let i = 0; i < lastCount - 1; i++) {
            separators.push(comment.slice(lastNums[i].index + 2, lastNums[i + 1].index));
        }
        const angka = lastNums.map(x => x[0]);
        function shuffleArray(arr) {
            const copy = [...arr];
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }
        const rotated = lastCount === 2 ? [angka[1], angka[0]] : shuffleArray(angka);
        const start = comment.slice(0, lastNums[0].index);
        const end = comment.slice(lastNums[lastCount - 1].index + 2);
        let result = start;
        for (let i = 0; i < lastCount; i++) {
            result += rotated[i];
            if (i < lastCount - 1) result += separators[i];
        }
        result += end;
        return result;
    }






    async function fetchGroupsFromGitHub() {
        return new Promise((resolve, reject) => {
            function loadGroup(urlToFetch) {
                GM_xmlhttpRequest({
                    method: "GET",
                    url: urlToFetch,
                    onload: function (response) {
                        // Cek HTTP status code untuk fallback (contoh: 404 Not Found)
                        if (response.status !== 200 && urlToFetch !== baseURL) {
                            console.log("⚠️ Fallback ke baseURL karena " + urlToFetch + " tidak ditemukan.");
                            return loadGroup(baseURL);
                        }

                        try {
                            const data = JSON.parse(response.responseText);

                            groupNames = [];
                            CommentList = [];

                            const validJsonItems = Array.isArray(data)
                                ? data.filter(item => item && item.group && item.comment)
                                : [];

                            const addGroup = (group, comment) => {
                                groupNames.push(normalizeToBasicLatin(group).toLowerCase());
                                CommentList.push(comment);
                            };

                            // 1. Masukkan item 1 sampai 18 otomatis dari JSON (indeks 0 s/d 17)
                            const first18 = validJsonItems.slice(0, 18);
                            first18.forEach(item => addGroup(item.group, item.comment));

                            // 2. Sisipkan urutan ke-19 dari variabel lokal (jika ada)
                            const targetComment19 = (typeof comment19 !== 'undefined' && comment19)
                                ? comment19
                                : ((typeof window !== 'undefined' && window.comment19) ? window.comment19 : Comment19);

                            if (namagroup19 && targetComment19) {
                                addGroup(namagroup19, targetComment19);
                            }

                            // 3. Masukkan sisa grup dari JSON mulai dari indeks 18 (otomatis menjadi urutan 20, 21, dst)
                            const remainingJson = validJsonItems.slice(18);
                            remainingJson.forEach(item => addGroup(item.group, item.comment));

                            console.log("✅ Group list berhasil diambil dari " + urlToFetch + ":", groupNames.length);
                            resolve();

                        } catch (e) {
                            if (urlToFetch !== baseURL) {
                                console.log("⚠️ JSON invalid dari " + urlToFetch + ", fallback ke baseURL.");
                                return loadGroup(baseURL);
                            }
                            console.error("❌ Gagal parse JSON grup:", e);
                            reject(e);
                        }
                    },
                    onerror: function (err) {
                        if (urlToFetch !== baseURL) {
                            console.log("⚠️ Error jaringan dari " + urlToFetch + ", fallback ke baseURL.");
                            return loadGroup(baseURL);
                        }
                        console.error("❌ Gagal ambil grup:", err);
                        reject(err);
                    }
                });
            }

            // Mulai fetch dari URL utama
            loadGroup(URLGROUP);
        });
    }










    function getCommentForGroup() {
        const commentMap = {};
        let ceknamagroup = "";
        let ceknamagroup1 = "";
        let ceknamagroup2 = "";
        let ceknamagroup3 = "";
        let ceknamagroup4 = "";
        let ceknamagroup5 = "";
        for (let i = 0; i < groupNames.length; i++) {
            commentMap[groupNames[i]] = normalizeToBasicLatin(CommentList[i]);
        }
        if (cekurlutama.includes("user")) {
            ceknamagroup = document.querySelectorAll("[data-action-id][role='link'][data-focusable='true']")[0]?.textContent || '';
            ceknamagroup1 = document.querySelectorAll("[data-action-id][role='link']")[0]?.textContent || '';
            ceknamagroup2 = document.querySelectorAll("[data-action-id][role='link'][data-focusable='true']")[1]?.textContent || '';
            ceknamagroup3 = document.querySelectorAll("[data-action-id][role='link'][data-focusable='true']")[2]?.textContent || '';
            ceknamagroup4 = document.querySelectorAll("[data-action-id][role='link'][data-focusable='true']")[3]?.textContent || '';
            ceknamagroup5 = document.querySelectorAll("[data-action-id][role='link'][data-focusable='true']")[4]?.textContent || '';

        } else {
            ceknamagroup = document.getElementsByClassName("fixed-container")[0]?.textContent || '';
            ceknamagroup1 = document.getElementsByClassName('native-text')[5]?.textContent || '';
            ceknamagroup2 = document.getElementsByClassName('native-text')[6]?.textContent || '';
            ceknamagroup3 = document.getElementsByClassName('native-text')[7]?.textContent || '';
            ceknamagroup4 = document.getElementsByClassName('native-text')[8]?.textContent || '';
            ceknamagroup5 = document.querySelectorAll("[data-action-id][role='link'][data-focusable='true']")[0]?.textContent || '';
        }


        const allGroups = [
            normalizeToBasicLatin(ceknamagroup).toLowerCase(),
            normalizeToBasicLatin(ceknamagroup1).toLowerCase(),
            normalizeToBasicLatin(ceknamagroup2).toLowerCase(),
            normalizeToBasicLatin(ceknamagroup3).toLowerCase(),
            normalizeToBasicLatin(ceknamagroup4).toLowerCase(),
            normalizeToBasicLatin(ceknamagroup5).toLowerCase()
        ];

        for (let groupName in commentMap) {
            if (allGroups.some(text => text.includes(groupName))) {

                return { groupName, comment: commentMap[groupName] };
            }
        }
        return null;
    }

    let cachedRefreshBtns = {};
    function klikTombolByText(teks) {
        let tombol = cachedRefreshBtns[teks];
        if (!tombol || !tombol.isConnected || tombol.textContent.trim() !== teks) {
            tombol = Array.from(document.querySelectorAll('[role="button"], [tabindex="0"]'))
                .find(el => el.textContent.trim() === teks);
            if (tombol) cachedRefreshBtns[teks] = tombol;
        }
        if (tombol) {
            currentFeedState = tombol.getAttribute("data-action-id")
            if (lastRefreshFeedState == currentFeedState) return;
            if (skiper || document.querySelector(".loading-overlay")) return;
            tombol.click();
            lastRefreshFeedState = currentFeedState
            return true;
        }
        return false;
    }

    function klikTombolRefreshBatch(ikonList) {
        if (skiper || document.querySelector(".loading-overlay")) return;
        for (const teks of ikonList) {
            const cached = cachedRefreshBtns[teks];
            if (cached && cached.isConnected && cached.textContent.trim() === teks) {
                currentFeedState = cached.getAttribute("data-action-id");
                if (lastRefreshFeedState == currentFeedState) return;
                cached.click();
                lastRefreshFeedState = currentFeedState;
                return;
            }
        }
        const candidates = document.querySelectorAll('[role="button"], [tabindex="0"]');
        for (const el of candidates) {
            const txt = el.textContent.trim();
            if (ikonList.includes(txt)) {
                cachedRefreshBtns[txt] = el;
                currentFeedState = el.getAttribute("data-action-id");
                if (lastRefreshFeedState == currentFeedState) return;
                el.click();
                lastRefreshFeedState = currentFeedState;
                return;
            }
        }
    }

    function normalizeToBasicLatin(str) {
        return str.replace(/[\u{1D400}-\u{1D7FF}]/gu, (ch) => {
            const boldA = 0x1D400;
            const normalA = 0x41; // ASCII A
            let code = ch.codePointAt(0);
            if (code >= boldA && code <= boldA + 25) {
                return String.fromCharCode(normalA + (code - boldA));
            }
            return ch;
        });
    }

    function fetchAdminListFromGitHub() {
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method: "GET",
                url: URLADMIN,
                headers: { "Cache-Control": "no-cache" },
                onload: function (response) {
                    try {
                        const data = JSON.parse(response.responseText);
                        const latestVersion = data.version;
                        const admins = data.admins;
                        const remoteSig = `${latestVersion}|${Array.isArray(admins) ? admins.length : 0}|${Array.isArray(admins) && admins.length > 0 ? String(admins[0]) : ""}`;

                        const currentVersion = localStorage.getItem(VERSION_KEY);
                        if (currentVersion !== remoteSig) {
                            console.log("⬆️ New admin list/version found:", remoteSig);
                            localStorage.setItem(LOCAL_KEY, JSON.stringify(admins));
                            localStorage.setItem(VERSION_KEY, remoteSig);
                            adminList = Array.isArray(admins) ? admins : [];
                        } else {
                            console.log("⏩ Admin list is up-to-date (version:", currentVersion + ")");
                            adminList = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
                        }

                        isAdminListReady = true; // Set ke true setelah data berhasil diolah
                        allowAllAdmins = Array.isArray(adminList) && adminList.some(a => typeof a === "string" && (a.trim() === "" || a.trim() === "*"));
                        cleanedAdminList = allowAllAdmins ? [] : adminList.map(a => cleanName(a)).filter(Boolean);
                        console.log("%c👥 Daftar Admin Berhasil Dimuat:", "color: #fffa77; font-weight: bold;", allowAllAdmins ? "ALL (wildcard spasi aktif)" : adminList.length);
                        resolve(adminList); // ✅ resolve setelah data siap
                    } catch (e) {
                        console.error("❌ Failed to parse remote admin list:", e);
                        reject(e);
                    }
                },
                onerror: function (err) {
                    console.error("❌ Failed to load admin list from GitHub:", err);
                    reject(err);
                }
            });
        });
    }






    function parsePost(artikels) {
        const texts = artikels.textContent || "";
        if (!texts) return false;
        if (!(texts.includes("Baru") || MIN_BARU_RX.test(texts))) return false;

        const lowerText = texts.toLowerCase();
        if (!CekKeyword(lowerText)) return false;
        if (CekBacklist(lowerText)) return false;

        const namafb = artikels.getElementsByTagName("span")[0];
        const author = namafb?.textContent || "";
        const isadminer = artikels.querySelector("[data-focusable]");
        const adminText = isadminer?.textContent?.toLowerCase() || "";
        const isAdmins = allowAllAdmins || isAdminFast(author) || adminText.includes("admin") || adminText.includes("moderator");
        if (!isAdmins) return false;

        window.focus();
        return true;
    }


    function parsePost2(artikels) {
        const texts = artikels.textContent || "";
        if (!texts) return false;
        if (!(texts.includes("Baru") || MIN_BARU_RX.test(texts))) return false;

        const lowerText = texts.toLowerCase();
        if (CekBacklist(lowerText)) {
            console.log("❌ ada Backlist")
            return false;
        }
        if (!CekKeyword(lowerText)) return false;

        window.focus();
        return true;
    }


    function CekBacklist(lowerText) {
        for (let i = 0; i < backlistLower.length; i++) {
            if (lowerText.includes(backlistLower[i])) {
                return true;
            }
        }
        return false;
    }

    function CekKeyword(lowerText) {
        for (let i = 0; i < keywordLower.length; i++) {
            if (lowerText.includes(keywordLower[i])) {
                return true;
            }
        }
        return false;
    }
    function cleanName(s) {
        return s
            .normalize("NFKD")
            .replace(/\p{Diacritic}/gu, '')
            .replace(/[\u200B-\u200F\u202A-\u202E]/g, '')
            .replace(/[\uE000-\uF8FF]/g, '')
            .replace(/\s+/g, '')
            .toLowerCase();
    }



    function isAdminFast(name) {
        if (allowAllAdmins) return true;
        if (!name) return false;
        const cleanedName = cleanName(name);
        if (cleanedAdminList.length > 0) {
            for (let i = 0; i < cleanedAdminList.length; i++) {
                if (cleanedName.includes(cleanedAdminList[i])) return true;
            }
            return false;
        }
        return adminList.some(a => cleanedName.includes(cleanName(a)));
    }


    function simulateHumanPullToRefresh(distance = 700) {

        if (skiper || document.querySelector(".loading-overlay") || ceksimulasi == true) return;
        ceksimulasi = true;
        if (document.hidden) {
            window.scrollTo(0, 0);
        } else {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        const _startX = Math.round((window.innerWidth / 2) + (Math.random() * 40 - 20));
        const _startY = 140 + Math.floor(Math.random() * 35);
        const _steps = 4 + Math.floor(Math.random() * 2);
        const _distance = distance + Math.floor(Math.random() * 60 - 30);
        const _identifier = Date.now() % 100000;

        const createTouchEvent = (type, x, y) => {
            const r = +(2.0 + Math.random() * 1.8).toFixed(2);
            const f = +(0.35 + Math.random() * 0.35).toFixed(2);
            const touchObj = new Touch({
                identifier: _identifier,
                target: document.body,
                clientX: x,
                clientY: y,
                pageY: y,
                radiusX: r,
                radiusY: r,
                force: f,
            });

            return new TouchEvent(type, {
                cancelable: true,
                bubbles: true,
                touches: type === 'touchend' ? [] : [touchObj],
                targetTouches: type === 'touchend' ? [] : [touchObj],
                changedTouches: [touchObj]
            });
        };

        document.dispatchEvent(createTouchEvent('touchstart', _startX, _startY));

        let _currentStep = 0;
        const stepLoop = () => {
            _currentStep++;
            const progress = _currentStep / _steps;
            const _curX = Math.round(_startX + (Math.random() * 6 - 3));
            const _currentY = Math.round(_startY + (_distance * progress));

            document.dispatchEvent(createTouchEvent('touchmove', _curX, _currentY));

            if (_currentStep < _steps) {
                setTimeout(stepLoop, 3 + Math.floor(Math.random() * 4));
            } else {
                setTimeout(() => {
                    document.dispatchEvent(createTouchEvent('touchend', _curX, _currentY));
                    ceksimulasi = false;
                    console.log("✅ Pull-to-Refresh Natural Selesai.");
                }, 4 + Math.floor(Math.random() * 4));
            }
        };

        setTimeout(stepLoop, 4 + Math.floor(Math.random() * 5));
    }





    var obs4 = false;

    function scanPostsNow() {
        if (commentDone || skiper) return false;

        const lainKali = document.querySelector('[aria-label="Lain kali"]');
        if (lainKali) lainKali.click();

        const descendants = document.querySelectorAll('[data-tracking-duration-id]');
        if (!descendants || descendants.length === 0) return false;

        const isUserPage = cekurlutama.includes("user");
        for (let i = 0, len = descendants.length; i < len; i++) {
            const el = descendants[i];
            if (commentDone || skiper) return true;
            const isValid = isUserPage ? parsePost2(el) : parsePost(el);
            if (isValid) {
                // Cek apakah tab ini yang pertama kali mendeteksi (< 0.1ms)
                if (!isWinnerTab()) {
                    commentDone = true; // Matikan observer di tab ini
                    location.href = "about:blank"; // Buang tab ini
                    return true; // Hentikan eksekusi secepat kilat
                }
                document.title = "Done";
                skiper = true;
                const textComponents = el.querySelectorAll('[data-type="text"]');
                if (textComponents.length > 0) {
                    const target = textComponents[textComponents.length - 1];
                    if (target) {
                        target.click();
                        trySubmitComment();
                        console.time("Data Ditemukan Sampai Prosess");
                    }
                }
                return true;
            }
        }
        return false;
    }

    function BOTMODE() {
        if (!obs4) {
            obs4 = true;
            if (!botObserver) {
                botObserver = new MutationObserver((mutationsList) => {
                    if (commentDone || skiper) return;

                    let hasRelevantNode = false;
                    for (let m = 0; m < mutationsList.length; m++) {
                        const added = mutationsList[m].addedNodes;
                        for (let n = 0; n < added.length; n++) {
                            const nt = added[n].nodeType;
                            if (nt === 1 || nt === 3) {
                                hasRelevantNode = true;
                                break;
                            }
                        }
                        if (hasRelevantNode) break;
                    }
                    if (!hasRelevantNode) return;

                    scanPostsNow();
                });

                botObserver.observe(document.body, { childList: true, subtree: true });
            }
        }
        // Scan langsung DOM yang sudah ada (menangkap post yang sudah muncul sebelum observer aktif)
        scanPostsNow();
    }

    // --- 2. BACKGROUND POLLER (Bypass Throttling) ---
    const pollerChannel = new MessageChannel();
    pollerChannel.port1.onmessage = () => { if (!commentDone) komentari(); };

    const TXT_SEL = ".multi-line-floating-textbox, .internal-input";
    const BTN_SEL = ".textbox-submit-button, [aria-label='Posting komentar']";


    function handlePostSuccess() {
        markGroupDone();
        Promise.all([
            GM.setValue("group_" + grouptToPost, true),
            GM.setValue("group_" + grouptToPost + "_expire", Date.now() + EXPIRATION_MS)
        ]).then(() => {
            console.log("✅ SESSION SAVED");
            setTimeout(() => {
                const statusElements = document.querySelectorAll(
                    '[aria-label*="posting" i], [aria-label*="mengirim" i], [aria-label*="ditolak" i], [aria-label*="menunggu" i]'
                );
                statusElements.forEach(statusEl => {
                    const commentContainer = statusEl.closest('[data-mcomponent="MContainer"]');
                    if (commentContainer) {
                        const nameContainer = commentContainer.querySelector('div[data-mcomponent="TextArea"]');
                        if (nameContainer) {
                            sendToTelegram(`💥 Nama:Memposting tok Ora Kelar2 nang ${grouptToPost}`)
                        }
                    }
                });
            }, 12000);

            const postCloseDelay = 25000 + Math.floor(Math.random() * 20000);
            setTimeout(() => {
                location.href = "about:blank";
            }, postCloseDelay);
        });

    }
    function trySubmitComment() {
        if (commentDone || !commentToPost) return false;
        const textarea = document.getElementsByClassName("multi-line-floating-textbox")[0] || document.querySelector(".internal-input");
        const sendBtn = document.getElementsByClassName("textbox-submit-button")[0] || document.querySelector("[aria-label='Posting komentar']");
        if (!textarea || !sendBtn) return false;

        commentDone = true;
        console.time("Kirim Komentar");
        textarea.focus();
        if (nativeSetter) nativeSetter.call(textarea, commentToPost);
        else textarea.value = commentToPost;
        sendBtn.disabled = false;
        sendBtn.dispatchEvent(mDown);
        sendBtn.click();
        console.timeEnd("Kirim Komentar");
        console.timeEnd("Data Ditemukan Sampai Prosess");

        if (myObservere) { myObservere.disconnect(); myObservere = null; }
        if (botObserver) botObserver.disconnect();

        setTimeout(() => {
            if (ToastProfile === "") {
                const toast = document.querySelector(".chrome-toast-profile") || document.querySelector(".toast-profile-selector");
                if (toast && toast.textContent) ToastProfile = toast.textContent.trim();
            }

            // Kirim status "Komentari" DULU sebelum handlePostSuccess agar langsung tercatat di /activity
            kirimDataKeLokal({
                "type": "Online",
                "profile": ToastProfile,
                "account": {
                    [SCRIPT_NAME]: nama_FB_Global
                },
                "group": grouptToPost,
                "models": "Komentari",
                "pasar": pasar
            });

            Blockafter();
            window.focus();
            handlePostSuccess();
        }, 0);

        return true;
    }

    var obs5 = false;
    function komentari() {
        if (obs5) return;
        obs5 = true;
        if (commentDone || !commentToPost) return;

        if (!myObservere) {
            myObservere = new MutationObserver((mutations) => {
                if (commentDone) return;

                let hasNewNodes = false;
                for (let m = 0; m < mutations.length; m++) {
                    const added = mutations[m].addedNodes;
                    for (let n = 0; n < added.length; n++) {
                        if (added[n].nodeType === 1) {
                            hasNewNodes = true;
                            break;
                        }
                    }
                    if (hasNewNodes) break;
                }

                if (hasNewNodes) {
                    trySubmitComment();
                }
            });
            myObservere.observe(document.body, { childList: true, subtree: true });
        }

        // --- HEARTBEAT BACKGROUND ---
        // MessageChannel melewati limitasi background throttling browser.
        // Ini memastikan bot tetap melakukan polling re-check meski tab tidak aktif.
        pollerChannel.port2.postMessage(null);
    }

    setInterval(async () => {
        if (cekurlutama !== lastObservedUrl) {
            const oldUrl = lastObservedUrl;
            lastObservedUrl = cekurlutama
            const isTargetPage = lastObservedUrl.includes("group") || lastObservedUrl.includes("user");
            const wasTargetPage = oldUrl.includes("group") || oldUrl.includes("user");

            if (isTargetPage) {
                console.log("%c🔄 URL Berubah: Mencocokkan ulang commentToPost...", "color: #00ffff; font-weight: bold;");
                await start()

            } else if (wasTargetPage && !isTargetPage) {
                // Jika meninggalkan halaman grup, hentikan aktivitas bot
                commentToPost = "";
                console.log("%c⏹️ Meninggalkan Halaman Target.", "color: #ff4444;");
            }
        }
    }, 1000); // Cek setiap 1 detik (sangat ringan dibandingkan per-packet)


    function MsgError(message) {
        const notif = document.createElement("div");
        notif.textContent = message;
        notif.style.position = "fixed";
        notif.style.bottom = "30px";
        notif.style.left = "4px";
        notif.style.padding = "10px 20px";
        notif.style.backgroundColor = "green";
        notif.style.color = "white";
        notif.style.borderRadius = "5px";
        notif.style.zIndex = 9999;
        notif.style.fontSize = "16px";
        document.body.appendChild(notif);
        ;
    }
    async function cekMasalah() {
        if (sudahkirim) return;
        let errorText = "";

        // 1. Cek SEMUA dialog (Karena FB sering punya dialog tersembunyi/loading)
        const dialogs = document.querySelectorAll("[role='dialog']");
        for (const dialog of dialogs) {
            const text = dialog.textContent ? dialog.textContent.toLowerCase() : "";
            if (text.includes("masalah") && text.includes("coba lagi")) {
                errorText = text;
                break;
            }
        }

        // 2. Fallback deteksi via H2 jika cara di atas gagal
        if (!errorText) {
            const errorHeaders = document.querySelectorAll("h2");
            for (const el of errorHeaders) {
                const text = el.textContent ? el.textContent.toLowerCase() : "";
                if (text.includes("ada masalah")) {
                    const parentText = el.parentElement ? el.parentElement.textContent.toLowerCase() : text;
                    if (parentText.includes("coba lagi")) {
                        errorText = parentText;
                        break;
                    }
                }
            }
        }

        if (!errorText) return;

        const cleanText = errorText.trim();

        MsgError(SCRIPT_NAME)
        if (masterObserver) masterObserver.disconnect();
        adamasalah(cleanText);
    }
    window.runBypassTurbo = function () {
        // Dinonaktifkan agar tidak mematikan WebLiteClientLogger/MarauderLogger/GWT internal Facebook
    };
    async function cekMasalah2() {
        if (sudahkirim) return;

        const elem = document.querySelectorAll("[data-long-click-action-id]");
        if (!elem || elem.length === 0) return;

        const targetEl = Array.from(elem).find(el => el.textContent?.includes("Menunggu"));

        if (targetEl) {
            sudahkirim = true;
            if (masterObserver) {
                masterObserver.disconnect();
            }

            const text = targetEl.textContent;
            const before = text.split("Menunggu")[0].trim() || "Seseorang";

            MsgError(SCRIPT_NAME);
            console.log(`⚠️ Masalah terdeteksi: Menunggu persetujuan ${before}`);
        }
    }
    async function cekLogout() {
        try {

            setTimeout(() => {
                if (document.getElementsByTagName("div").length < 10) {
                    sendToTelegram("?? Facebook BLANK.");
                }
            }, 2000)
        } catch (e) {
            console.warn("? Error saat cek logout:", e);
        }
    }
    function Blockafter() {

        const block = document.createElement('div');

        // 2. Beri gaya yang mencolok dan posisi melayang (fixed)
        block.style.width = '300px';
        block.style.height = '300px';
        block.style.backgroundColor = 'blue';
        block.id = "babon-blocker";
        block.style.position = 'fixed';
        block.style.top = '0px';
        block.style.left = '00px';
        block.style.zIndex = '9999'; // Agar selalu di depan

        // 3. Masukkan ke halaman
        document.body.appendChild(block);

    }

    function getFacebookName() {
        var targetId = "";

        // 1. Prioritas utama: ambil c_user langsung dari cookie (paling akurat & instan di m.facebook.com)
        const isValidUid = (id) => /^[1-9]\d{4,}$/.test(String(id || "").trim());
        const matchCookie = document.cookie.match(/(?:^|;\s*)c_user=(\d+)/);
        if (matchCookie && isValidUid(matchCookie[1])) {
            targetId = matchCookie[1];
        } else {
            // 2. Fallback: cari di HTML halaman (abaikan ID "0" saat belum login)
            const html = document.documentElement.innerHTML;
            const matchHtml = html.match(/"(?:userid|USER_ID|ACCOUNT_ID|actorID)"\s*:\s*"?([1-9]\d{4,})"?/i);
            if (matchHtml && isValidUid(matchHtml[1])) {
                targetId = matchHtml[1];
            }
        }

        if (targetId) {
            console.log(`%c[Otomatis] Berhasil menemukan User ID: ${targetId}`, 'color: #00ff00; font-weight: bold; font-size: 16px;');
        }

        const isValidFbName = (n) => {
            if (!n) return false;
            const clean = n.trim();
            const low = clean.toLowerCase();
            return clean.length >= 2 &&
                !/^id_\d+$/i.test(clean) &&
                low !== "facebook" &&
                low !== "beranda" &&
                low !== "home" &&
                !low.includes("log in") &&
                !low.includes("login") &&
                !low.includes("masuk") &&
                !low.includes("checkpoint") &&
                !low.includes("error");
        };

        const decodeFbName = (raw) => {
            if (!raw) return "";
            let s = raw;
            try {
                s = JSON.parse('"' + raw.replace(/"/g, '\\"') + '"');
            } catch (e) { }
            const tmp = document.createElement("textarea");
            tmp.innerHTML = s;
            return tmp.value
                .replace(/\s*\|\s*Facebook$/i, '')
                .replace(/\s*-\s*Facebook$/i, '')
                .trim();
        };

        const extractCurrentUserFromPage = (html) => {
            if (!html) return "";
            const m = html.match(/"CurrentUserInitialData"[\s\S]{0,600}?"NAME"\s*:\s*"([^"]+)"/);
            if (m && m[1]) {
                const candidate = decodeFbName(m[1]);
                if (isValidFbName(candidate)) return candidate;
            }
            return "";
        };

        const extractNameFromProfileHtml = (html) => {
            if (!html) return "";
            const patterns = [
                /"CurrentUserInitialData"[\s\S]{0,600}?"NAME"\s*:\s*"([^"]+)"/,
                /"__(?:isProfile|typename)"\s*:\s*"(?:User|Page)"\s*,\s*"name"\s*:\s*"([^"]+)"/,
                /"name"\s*:\s*"([^"]+)"\s*,\s*"__(?:isProfile|typename)"\s*:\s*"(?:User|Page)"/,
                /<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i,
                /<title>([\s\S]*?)<\/title>/i
            ];
            for (const rx of patterns) {
                const m = html.match(rx);
                if (m && m[1]) {
                    const candidate = decodeFbName(m[1]);
                    if (isValidFbName(candidate)) return candidate;
                }
            }
            return "";
        };

        return new Promise((resolve) => {
            if (window.top !== window.self || !targetId) {
                resolve("Unknown");
                return;
            }

            // 1. Cek cache localStorage per c_user (0 request tambahan ke Facebook)
            const cacheKey = `FB_ACCOUNT_NAME_${targetId}`;
            try {
                const cached = localStorage.getItem(cacheKey);
                if (isValidFbName(cached)) {
                    resolve(cached.trim());
                    return;
                }
            } catch (e) { }

            // 2. Cek CurrentUserInitialData langsung dari HTML halaman saat ini (tanpa request jaringan)
            try {
                const localName = extractCurrentUserFromPage(document.documentElement.innerHTML);
                if (isValidFbName(localName)) {
                    try { localStorage.setItem(cacheKey, localName); } catch (e) { }
                    resolve(localName);
                    return;
                }
            } catch (e) { }

            // 3. Ambil nama publik dari og:title TANPA cookie sesi akun (anonymous: true)
            //    supaya tidak pernah ada bentrok UA pada sesi akun login
            console.log(`[Script] 🔍 Mengambil nama akun publik (anonim, tanpa cookie) untuk ID: ${targetId}...`);
            GM_xmlhttpRequest({
                method: "GET",
                url: `https://www.facebook.com/profile.php?id=${targetId}`,
                withCredentials: false,
                anonymous: true,
                timeout: 6000,
                headers: {
                    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
                    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                    "Sec-Fetch-Mode": "navigate"
                },
                onload: function (response) {
                    if (response.status === 200) {
                        const userName = extractNameFromProfileHtml(response.responseText);
                        if (isValidFbName(userName)) {
                            try { localStorage.setItem(cacheKey, userName); } catch (e) { }
                            resolve(userName);
                            return;
                        }
                    }
                    resolve(`ID_${targetId}`);
                },
                onerror: function () {
                    resolve(`ID_${targetId}`);
                },
                ontimeout: function () {
                    resolve(`ID_${targetId}`);
                }
            });
        });
    }

    const LOCAL_MONITOR_URLS = [
        "http://localhost:3001/api/data",
        "http://localhost:3001/api/data"
    ];

    function getToastProfile() {
        if (ToastProfile) return ToastProfile;
        const toast = document.querySelector(".chrome-toast-profile") || document.querySelector(".toast-profile-selector");
        if (toast && toast.textContent && toast.textContent.trim()) {
            ToastProfile = toast.textContent.trim();
        }
        return ToastProfile;
    }

    function kirimDataKeLokal(payloadObj) {
        return new Promise((resolve) => {
            try {
                if (!payloadObj || !payloadObj.type || !payloadObj.account) {
                    resolve(false);
                    return;
                }
                if (!payloadObj.profile) {
                    payloadObj.profile = getToastProfile();
                }
                // Pastikan pasar selalu ada agar server.js tidak mengabaikan pembuatan activity card
                if (!payloadObj.pasar) {
                    payloadObj.pasar = typeof pasar !== 'undefined' && pasar ? pasar : "HK";
                }

                const serialized = JSON.stringify(payloadObj);
                const postUrl = (targetUrl) => new Promise((resUrl) => {
                    try {
                        GM_xmlhttpRequest({
                            method: "POST",
                            url: targetUrl,
                            headers: {
                                "Content-Type": "application/json"
                            },
                            data: serialized,
                            timeout: 3000,
                            onload: function (response) {
                                if (response.status >= 200 && response.status < 300) {
                                    console.log(`[kirimDataKeLokal] Terkirim ke ${targetUrl} | Status:`, response.status, "Respon:", response.responseText);
                                    resUrl(true);
                                } else {
                                    resUrl(false);
                                }
                            },
                            onerror: function () { resUrl(false); },
                            ontimeout: function () { resUrl(false); },
                            onabort: function () { resUrl(false); }
                        });
                    } catch (e) {
                        resUrl(false);
                    }
                });

                // Kirim paralel hanya ke localhost:3000 (PC 100) & localhost:3001 (PC 101) agar sinkron tanpa kebocoran antar-PC
                Promise.all(LOCAL_MONITOR_URLS.map(u => postUrl(u))).then((results) => {
                    resolve(results.some(Boolean));
                });
            } catch (e) {
                resolve(false);
            }
        });
    }

    async function sendToTelegram(message, forceAccountName = null) {
        var tekoprofile = ""
        if (document.querySelector(".chrome-toast-profile")) {
            tekoprofile = document.querySelector(".chrome-toast-profile").textContent || "";
        }

        if (sudahkirim) return;
        sudahkirim = true;

        let NamaFbku = forceAccountName || nama_FB_Global;
        if (!NamaFbku) {
            NamaFbku = await getFacebookName();
            nama_FB_Global = NamaFbku;
        }

        const fullMessage = `👤 [${tekoprofile || 'Unknown'}]\n👤 [${NamaFbku || 'Unknown'}]\n🤖 [${SCRIPT_NAME}]\n${message}`;
        const normalizedMessage = normalizeText(fullMessage);
        kirimDataKeLokal({
            "type": "Error",
            "profile": tekoprofile,
            "account": {
                [SCRIPT_NAME]: NamaFbku
            },
            "masalah": message
        });
        const lastSent = await GM.getValue("lastTelegramMessage", "");
        const normalizedLast = normalizeText(lastSent);

        const lastTime = await GM.getValue("lastTelegramTime", 0);
        const now = Date.now();
        const COOLDOWN = 5 * 60 * 1000;

        const distance = levenshtein(normalizedMessage, normalizedLast);
        const similarity = 1 - distance / Math.max(normalizedMessage.length, normalizedLast.length);

        const SIMILARITY_THRESHOLD = 0.95;

        if (similarity >= SIMILARITY_THRESHOLD && (now - lastTime < COOLDOWN)) {
            console.log("?? Duplikat dicegah (mirip & <5 menit):", similarity);
            return;
        }
        // Membuat tombol inline dengan status awal "Kosong" (⬜)
        const replyMarkup = JSON.stringify({
            inline_keyboard: [[{ text: "⬜ Tandai Selesai", callback_data: "mark_checked" }]]
        });

        GM_xmlhttpRequest({
            method: "GET",
            url: `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage?chat_id=${TELEGRAM_CHAT_ID}&text=${encodeURIComponent(fullMessage)}&reply_markup=${encodeURIComponent(replyMarkup)}`,
            onload: function (res) {
                const response = JSON.parse(res.responseText);
                if (response.ok) {
                    console.log("✅ Pesan terkirim ke Telegram.");
                    GM.setValue("lastTelegramMessage", fullMessage);
                    GM.setValue("lastTelegramTime", now);
                    GM.setValue("lastTelegramSame", now);
                }
            },
            onerror: function (err) {
                console.error("? Gagal kirim ke Telegram:", err);
            }
        });
    }


    function normalizeText(text) {
        return text
            .trim()
            .replace(/\s+/g, ' ')
            .toLowerCase();
    }

    function levenshtein(a, b) {
        const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
        for (let j = 1; j <= a.length; j++) matrix[0][j] = j;

        for (let i = 1; i <= b.length; i++) {
            for (let j = 1; j <= a.length; j++) {
                if (b[i - 1] === a[j - 1]) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
                }
            }
        }
        return matrix[b.length][a.length];
    }





    async function manageGroups() {
        if (window.isManaging) return;
        window.isManaging = true;
        const now = Date.now();
        for (const { groupId, defaultValue } of groups) {
            const key = `group_${groupId}`;
            const expireKey = `${key}_expire`;
            const expireAt = await GM.getValue(expireKey, 0);

            console.log(`🔹 Grup: ${groupId} | now: ${now} | expireAt: ${expireAt}`);

            if (now > expireAt) {
                await GM.setValue(key, defaultValue);
                await GM.setValue(expireKey, now + EXPIRATION_MS);
            }
        }

        const groupKey = `group_${grouptToPost}`;
        if (groupKey === "group_") {
            window.isManaging = false;
            return;
        }
        const sudahKomentar = await GM.getValue(groupKey, false);
        if (sudahKomentar) {
            window.isManaging = false;
            console.log(`Sudah Komentar  ${now}`)
            location.href = "about:blank";
            return;
        }
        window.isManaging = false;
    }







    async function start() {


        // Mencegah inisialisasi jika bukan halaman target
        if (!cekurlutama.includes("group") && !cekurlutama.includes("user")) return;

        console.log("%c📡 Memulai sinkronisasi data...", "color: #00ffff; font-weight: bold;");

        // Tunggu admin list dan group list (yang juga mengisi commentToPost) selesai
        // Promise.all memastikan kedua proses berjalan secara paralel namun kita menunggu keduanya selesai

        await Promise.all([
            fetchAdminListFromGitHub(),
            fetchGroupsFromGitHub(),
            tungguGroupAsync()

        ]);

        // --- VALIDASI KETAT: Tunggu commentToPost benar-benar terisi sebelum lanjut ---
        if (!commentToPost) {
            console.log("%c⏳ Menunggu identitas grup terdeteksi untuk mengisi commentToPost...", "color: #ffa500;");
            if (cekurlutama.includes("user")) {
                const baseUrl = cekurlutama.split('/user/')[0];
                document.location.href = baseUrl;
            }

            while (!commentToPost) {
                const res = getCommentForGroup();
                if (res) {
                    commentToPost = Random(res.comment);
                    grouptToPost = res.groupName;
                    window.commentToPost = commentToPost;
                    await manageGroups()
                    break;
                }
                await new Promise(r => setTimeout(r, 1000));
            }
        }

        console.log("%c✅ Inisialisasi Selesai. Data & Comment Siap: " + commentToPost, "color: #00ff00; font-weight: bold;");
        console.log("url adalah " + cekurlutama)
        // 1. Tunggu sampai document.body tersedia dan tidak dalam status 'loading'
        while (document.readyState === 'loading') {
            await new Promise(r => setTimeout(r, 50));
        }

        // Daftarkan BOTMODE() & komentari() DULU sebelum masterObserver agar selalu mendapat prioritas DOM mutasi pertama
        BOTMODE();
        komentari();
        initMasterObserver();
        MsgError(SCRIPT_NAME);

        // 2. Berikan jeda singkat agar binding internal Facebook siap sebelum memulai refresh loop
        await new Promise(r => setTimeout(r, 250));
        console.log("%c🚀 Memulai Trigger Awal (Refresh)...", "color: #00ff00; font-weight: bold;");

        const heartbeat = () => {
            // 1. Berhenti jika postingan ditemukan atau proses komentar sudah selesai
            if (commentDone || skiper) return;
            if (scanPostsNow()) return;

            // Cek apakah ada tab lain di grup yang sama yang sudah selesai komentar
            const lockKeys = getGroupLockKeys();
            for (const key of lockKeys) {
                const doneData = localStorage.getItem(key + "_DONE");
                if (doneData) {
                    const parts = doneData.split("|");
                    const ownerTab = parts[0];
                    const doneTime = parseInt(parts[1]);
                    const expMs = (typeof EXPIRATION_MS !== 'undefined' && EXPIRATION_MS) ? EXPIRATION_MS : 300000;
                    if (ownerTab !== MY_TAB_ID && (Date.now() - doneTime < expMs)) {
                        console.log(`[Multi-Tab Heartbeat] Grup (${key}) sudah selesai dikomentari tab lain (${ownerTab}). Menutup tab ini.`);
                        commentDone = true;
                        if (botObserver) botObserver.disconnect();
                        if (masterObserver) masterObserver.disconnect();
                        if (myObservere) myObservere.disconnect();
                        location.href = "about:blank";
                        return;
                    }
                }
            }

            if (Date.now() - now > 240000) {
                refresh = 1200;
                refreshNonUser = 1200;
            }

            const nextRefreshDelay = () => refreshNonUser + Math.floor(Math.random() * 80);

            // 2. Deteksi Perubahan: Cukup bandingkan ID postingan teratas.
            // Karena setiap refresh ID akan berubah, ini cara tercepat untuk mendeteksi pembaruan data.
            const isUserPage = cekurlutama.includes("user");
            if (isUserPage) {
                // Metode User: Pantau atribut postingan (berubah saat Pull-to-Refresh)
                const topPost1 = document.querySelector('[data-tracking-duration-id]');
                currentFeedState = topPost1?.querySelector("[data-fd-action]")?.getAttribute("data-fd-action");
                if (currentFeedState == lastRefreshFeedState) {
                    setTimeout(heartbeat, nextRefreshDelay());
                    return;
                }
            }

            if (document.querySelector(".loading-overlay")) {
                lastRefreshFeedState = "re"
                setTimeout(heartbeat, nextRefreshDelay());
                return;
            }
            if (!document.querySelector(".prevent-scrolling")) {
                if (isUserPage) {
                    simulateHumanPullToRefresh();
                } else {
                    klikTombolRefreshBatch(['\u{f1953}', '\u{f3159}', 'URUTKAN']);
                }
            }
            setTimeout(heartbeat, nextRefreshDelay());
        };
        heartbeat();
    }


    async function adamasalah(reason) {
        console.log("[Sistem] Mengirim laporan error 'Ada Masalah' ke Telegram...");

        // Eksekusi fungsi Telegram (sendToTelegram akan otomatis memanggil getFacebookName jika nama kosong)
        try {
            await sendToTelegram(`😫 Ada "Masalah Coba Lagi"`);
        } catch (telError) {
            console.error("[Telegram Error]", telError.message);
        }

        setTimeout(() => {
            location.href = "https://m.facebook.com/bookmarks/";
        }, 10000);
    }


    // --- 3. INITIALIZATION FLOW ---
    (async () => {
        const targetWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

        function ambilDataWlsec() {
            let targetUrl = "URL tidak ditemukan";

            try {
                if (targetWindow.__wlsec && targetWindow.__wlsec.json_struct) {
                    const jsonStruct = JSON.parse(targetWindow.__wlsec.json_struct);
                    targetUrl = jsonStruct?.requestedUrlFromWww || targetUrl;

                    cekurlutama = targetUrl

                    console.log("Berhasil mendapatkan URL:", cekurlutama);
                    // Tulis kode kamu selanjutnya di sini setelah URL berhasil didapat
                    // ...
                    start()

                    return true; // Hentikan perulangan jika berhasil
                }
            } catch (error) {
                // Kita silent saja karena kita tahu ini akan sering terjadi di awal loading
            }
            return false;
        }

        // Lakukan pengecekan berkala setiap 500ms sampai datanya muncul
        const intervalCek = setInterval(() => {
            const sukses = ambilDataWlsec();
            if (sukses) {
                clearInterval(intervalCek); // Stop ngecek jika sudah ketemu
            }
        }, 500);

        // Batasi pencarian maksimal 10 detik agar tidak membebani browser jika data memang tidak ada
        setTimeout(() => {
            clearInterval(intervalCek);
        }, 10000);
        nama_FB_Global = await getFacebookName();
        ToastProfile = "";

        // Kirim laporan Online awal secepatnya (termasuk di homepage m.facebook.com saat ganti sesi via Kiwi Extension)
        // tanpa menunggu grouptToPost, agar http://103.250.10.250:3000/ langsung update nama akun / status Unknown saat logout!
        let unknownReported = false;
        const reportLogoutUnknown = (prof, reason) => {
            if (!prof || unknownReported) return;
            unknownReported = true;
            nama_FB_Global = "Unknown";
            console.log(`⚠️ Belum Login / Logout Terdeteksi (${reason}): Profile=${prof} | Akun=Unknown`);
            kirimDataKeLokal({
                "type": "Online",
                "profile": prof,
                "account": {
                    [SCRIPT_NAME]: "Unknown"
                }
            });
        };

        (async () => {
            const startTime = Date.now();
            const deadline = startTime + 12000;
            while (Date.now() < deadline) {
                const curProfile = getToastProfile();
                const hasCUser = /(?:^|;\s*)c_user=\d+/.test(document.cookie);
                if (hasCUser && (!nama_FB_Global || nama_FB_Global === "Unknown")) {
                    nama_FB_Global = await getFacebookName();
                }
                if (curProfile && hasCUser && nama_FB_Global && nama_FB_Global !== "Unknown") {
                    unknownReported = false;
                    console.log(`✅ Online Awal Terkirim: Profile=${curProfile} | Akun=${nama_FB_Global}`);
                    kirimDataKeLokal({
                        "type": "Online",
                        "profile": curProfile,
                        "account": {
                            [SCRIPT_NAME]: nama_FB_Global
                        }
                    });
                    break;
                }
                const pathLow = location.pathname.toLowerCase();
                const searchLow = location.search.toLowerCase();
                const isLoginPage = pathLow.includes('/login') ||
                    pathLow.includes('/unified/login') ||
                    searchLow.includes('next=') ||
                    !!document.querySelector('input[name="email"], input[name="pass"], input[name="m_login_email"], input[type="password"]');
                if (curProfile && !hasCUser && (isLoginPage || (Date.now() - startTime >= 2500))) {
                    reportLogoutUnknown(curProfile, isLoginPage ? "halaman login" : "tanpa cookie c_user");
                    break;
                }
                await new Promise(r => setTimeout(r, 700));
            }
        })();

        // Pantau berkala jika akun tiba-tiba logout di tengah sesi (cookie c_user hilang)
        setInterval(() => {
            const curProfile = getToastProfile();
            const hasCUser = /(?:^|;\s*)c_user=\d+/.test(document.cookie);
            if (!hasCUser) {
                if (curProfile) reportLogoutUnknown(curProfile, "sesi logout");
            } else {
                unknownReported = false;
            }
        }, 10000);

        var kiriminterval = setInterval(async () => {
            // Selalu coba cari ToastProfile & nama akun jika masih kosong/Unknown
            const curProfile = getToastProfile();
            const hasCUser = /(?:^|;\s*)c_user=\d+/.test(document.cookie);
            if (!hasCUser) {
                if (curProfile) reportLogoutUnknown(curProfile, "menunggu standby tanpa c_user");
                return;
            }
            if (!nama_FB_Global || nama_FB_Global === "Unknown") {
                nama_FB_Global = await getFacebookName();
            }

            if (grouptToPost.length > 0 && ToastProfile !== "" && nama_FB_Global !== "Unknown") {
                unknownReported = false;
                console.log(`✅ Standby Siap & Terkirim: Profile=${ToastProfile} | Akun=${nama_FB_Global} | Grup=${grouptToPost}`);
                kirimDataKeLokal({
                    "type": "Online",
                    "profile": ToastProfile,
                    "account": {
                        [SCRIPT_NAME]: nama_FB_Global
                    },
                    "group": grouptToPost,
                    "models": "Standby",
                    "pasar": pasar
                });
                clearInterval(kiriminterval);
            } else {
                console.log(`⏳ Menunggu syarat Standby... Grup: "${grouptToPost}", Profile: "${ToastProfile}", Akun: "${nama_FB_Global}"`);
            }
        }, 3000);

        let attempts = 0;
        const interval = setInterval(() => {
            attempts++;

            if (location.href.toLowerCase().includes('/checkpoint')) {
                clearInterval(interval);
                const pesanError = `🔒 Checkpoint (${location.pathname})`;
                sendToTelegram(pesanError);
                return;
            }

            const button = Array.from(document.querySelectorAll('div[role="button"][aria-label]'))
                .find(el => {
                    const label = el.getAttribute('aria-label')?.toLowerCase() || "";
                    const isJoin = label.includes('gabung grup') || label.includes('join');
                    const isDisabled = el.getAttribute('aria-disabled') === 'true';
                    return isJoin && !label.includes('batalkan') && !isDisabled;
                });

            const keywords = ["permanent", "menangguhkan", "ajukan banding", "pelajari selengkapnya"];
            const elements = document.querySelectorAll('[aria-label]');
            let ditemukan = false;

            for (let i = 0; i < elements.length; i++) {
                const currentLabel = (elements[i].getAttribute('aria-label') || '').toLowerCase();
                if (keywords.some(kw => currentLabel.includes(kw))) {
                    ditemukan = true;
                    break;
                }
            }
            const isAgeRestricted = document.querySelector("[aria-label='Pelajari selengkapnya']");

            if (isAgeRestricted) {
                clearInterval(interval);
                const pesanError = `Batasan Usia 18+, Facebook ini Tidak dapat di gunakan`;
                sendToTelegram(pesanError);
                return;
            }

            if (ditemukan) {
                clearInterval(interval);
                const pesanError = `👉 Apes. Ajukan Banding atau 18+`;
                sendToTelegram(pesanError);
                return;
            }

           if (button && typeof button.click === 'function') {
               const btnText = (button.textContent || '').toLowerCase();
              if ((btnText.includes("gabung") || btnText.includes("join")) && !btnText.includes("batalkan")) {
                console.log('✅ Tombol Gabung Grup ditemukan, klik sekarang...');
                   button.click();
                   clearInterval(interval);
                  return;
               }
            }

            if (attempts >= 10) {
                clearInterval(interval);
            }
        }, 2000);
    })();
};
