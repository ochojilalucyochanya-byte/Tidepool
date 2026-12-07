// ---- Snapshot data, pulled Dec 5, 2026 (DefiLlama + Horizon + company pages) ----
      var APPS = [
        {
          name: "Blend", initials: "Bl", cat: "Lending", tech: "Soroban",
          byline: "Blend Capital · lending protocol",
          desc: "Permissionless lending on Soroban: anyone can create a lending pool for Stellar assets, and a shared backstop pool absorbs bad debt. It is the engine inside several wallet “earn” features.",
          tvl: 97999068, vol: null, chg7: 3.4,
          url: "https://www.blend.capital",
          contracts: [
            { label: "BLND token", addr: "CD25MNVTZDL4Y3XBCPCJXGXATV5WUHHOWMYFF4YBEGU5FCPGMYTVG5JY" },
            { label: "Emitter", addr: "CCOQM6S7ICIUWA225O5PSJWUBEMXGFSSW2PQFO6FP4DQEKMS5DASRGRR" },
            { label: "Backstop", addr: "CAQQR5SWBXKIGZKPBZDH3KM5GQ5GUTPKB7JAFCINLZBC5WXPJKRG3IM7" },
            { label: "Pool Factory", addr: "CDSYOAVXFY7SM5S64IZPPPYB4GVGGLMQVFREPSQQEZVIWXX5R23G4QSU" },
            { label: "Fixed lending pool", addr: "CAJJZSGMMM3PD7N33TAPHGBUGTB43OC73HVIK2L2G6BNGGGYOSSYBXBD" }
          ]
        },
        {
          name: "Aquarius", initials: "Aq", cat: "Trading", tech: "Classic Stellar",
          byline: "Aqua Network · AMM & liquidity layer",
          desc: "An automated market maker layered over the built-in Stellar DEX. AQUA token holders vote on which trading pairs receive liquidity rewards, directing where depth builds on the network.",
          tvl: 32866978, vol: 2626628, chg7: -5.7,
          url: "https://aqua.network",
          contractNote: "Aquarius runs on classic Stellar — it has no Soroban contracts. Its token is a classic asset, identified by its issuer account (from aqua.network's own stellar.toml):",
          contracts: [
            { label: "AQUA token issuer", addr: "GBNZILSTVQZ4R7IKQDGHYGY2QXL5QOFJYQMXPKWRRM5PAV7Y4M67AQUA", href: "https://stellar.expert/explorer/public/asset/AQUA-GBNZILSTVQZ4R7IKQDGHYGY2QXL5QOFJYQMXPKWRRM5PAV7Y4M67AQUA" }
          ]
        },
        {
          name: "DeFindex", initials: "Df", cat: "Yield", tech: "Soroban",
          byline: "DeFindex · yield vault infrastructure",
          desc: "Yield vaults that other wallets and apps plug into, so their users earn on stablecoin balances without leaving the app they already use. Built for Latin American fintechs first.",
          tvl: 17654132, vol: null, chg7: -1.2,
          url: "https://www.defindex.io/",
          contracts: [
            { label: "Vault Factory", addr: "CDKFHFJIET3A73A2YN4KV7NSV32S6YGQMUFH3DNJXLBWL4SKEGVRNFKI" }
          ]
        },
        {
          name: "Sushi", initials: "Su", cat: "Trading", tech: "Soroban",
          byline: "SushiSwap · multichain DEX",
          desc: "The long-running multichain exchange's Soroban deployment: token swaps and liquidity pools for Stellar assets, run through the same interface Sushi users know from other chains.",
          tvl: 16164182, vol: 274469, chg7: -0.3,
          url: "https://sushi.com/",
          contractNote: "Sushi's contract addresses aren't shown here — they couldn't be verified against an official source.",
          docsUrl: "https://docs.sushi.com",
          docsLabel: "Sushi's official documentation"
        },
        {
          name: "Templar", initials: "Te", cat: "Lending", tech: "Soroban",
          byline: "Templar · Bitcoin-collateral lending",
          desc: "Borrow stablecoins against Bitcoin without giving up custody of the BTC, using privacy-preserving “Cypher Lending” pools. Stellar is its largest chain by value locked.",
          tvl: 12509437, vol: null, chg7: -7.1,
          url: "https://www.templarfi.org/",
          contractNote: "Templar's lending markets run on NEAR; its Stellar side is a set of curated vaults rather than one headline contract.",
          docsUrl: "https://docs.templarfi.org/guide/print.html",
          docsLabel: "Contract addresses in Templar's docs"
        },
        {
          name: "Stellar DEX (SDEX)", initials: "Sx", cat: "Trading", tech: "Built into Stellar",
          byline: "The network itself · on-chain order book",
          desc: "The exchange built into the Stellar protocol since day one: every account can place orders and trade any asset pair on the on-chain order book — no smart contract required. Still the network's busiest venue.",
          tvl: 9988747, vol: 3990707, chg7: -15.0,
          url: "https://developers.stellar.org/docs/learn/fundamentals/liquidity-on-stellar-sdex-liquidity-pools",
          contractNote: "The DEX itself is built into the protocol — no contract of its own. These are the Stellar Asset Contracts for the network's two most-traded assets:",
          contracts: [
            { label: "XLM asset contract", addr: "CAS3J7GYLGXMF6TDJBBYYSE3HQ6BBSMLNUQ34T6TZMYMW2EVH34XOWMA" },
            { label: "USDC asset contract", addr: "CCW67TSZV3SSS2HXMBQ5JFGCKJNXKZM7UQUWUZPUTHXSTZLEO7SJMI75" }
          ]
        },
        {
          name: "Stellar AMM", initials: "Am", cat: "Trading", tech: "Built into Stellar",
          byline: "The network itself · liquidity pools",
          desc: "Constant-product liquidity pools built into the protocol itself. They quote prices to the SDEX order book, so path payments can route through pool liquidity automatically.",
          tvl: 4364586, vol: 485670, chg7: -26.0,
          url: "https://developers.stellar.org/docs/learn/fundamentals/liquidity-on-stellar-sdex-liquidity-pools#automated-market-makers-amms",
          contractNote: "Built into the Stellar protocol itself — its liquidity pools have no Soroban contract address."
        },
        {
          name: "Huma", initials: "Hu", cat: "Payments & RWA", tech: "Soroban",
          byline: "Huma Finance · PayFi network",
          desc: "Finances real-world payment flows: businesses borrow against settlement receivables and lenders earn the yield. Its Stellar deployment plugs PayFi liquidity into Stellar's payment rails.",
          tvl: 2729245, vol: null, chg7: 4.8,
          url: "https://app.huma.finance",
          contractNote: "Huma hasn't published a mainnet Soroban contract address for its Stellar deployment.",
          docsUrl: "https://docs.huma.finance",
          docsLabel: "Huma's documentation"
        },
        {
          name: "Curve", initials: "Cu", cat: "Trading", tech: "Soroban",
          byline: "Curve Finance · stablecoin swaps",
          desc: "Curve's StableSwap pools deployed on Soroban: low-slippage swaps between pegged assets such as USDC and EURC, the kind of plumbing stablecoin payments quietly depend on.",
          tvl: 1498680, vol: 42466, chg7: 0.0,
          url: "https://stellar.curve.finance",
          contractNote: "Curve hasn't published the contract addresses for its Stellar StableSwap deployment yet.",
          docsUrl: "https://news.curve.finance/curve-is-live-on-stellar/",
          docsLabel: "Curve's Stellar launch post"
        },
        {
          name: "Soroswap", initials: "So", cat: "Trading", tech: "Soroban",
          byline: "Soroswap Finance · Soroban-native AMM",
          desc: "The first automated market maker built natively for Soroban, now with an aggregator that routes each swap across Stellar's liquidity sources to find a better price.",
          tvl: 941010, vol: 26810, chg7: -4.3,
          url: "https://soroswap.finance/",
          contracts: [
            { label: "Router", addr: "CAG5LRYQ5JVEUI5TEID72EYOVX44TTUJT5BQR2J6J77FH65PCCFAJDDH" },
            { label: "Factory", addr: "CA4HEQTL2WPEUYKYKCDOHCDNIV4QHNJ7EL4J4NQ6VADP7SYHVRYZ7AW2" },
            { label: "Aggregator v3", addr: "CARVQXFP4JF5ELLXUMQ6DALR346YVGBMQOHB4ENA7SSVXAYABXLBDDC4" }
          ]
        },
        {
          name: "Phoenix", initials: "Ph", cat: "Trading", tech: "Soroban",
          byline: "Phoenix DeFi Hub · DEX & liquidity",
          desc: "A community-built Soroban DeFi hub — DEX, liquidity pools and a multihop router — developed in the open as shared infrastructure for other Stellar apps to build on.",
          tvl: 49027, vol: null, chg7: 1.5,
          url: "https://www.phoenix-hub.io/",
          contractNote: "Phoenix doesn't publish one headline contract address — its factory, pools and multihop contracts are all open source.",
          docsUrl: "https://github.com/Phoenix-Protocol-Group/phoenix-contracts/releases",
          docsLabel: "Phoenix contracts repo"
        },
        {
          name: "Varial", initials: "Va", cat: "Wallets", tech: "Soroban-ready",
          byline: "Stellar Development Foundation · wallet",
          desc: "The Foundation's own non-custodial wallet — renamed from Freighter in October 2026. Browser extension and mobile apps, with a built-in Discover tab for finding Stellar apps and swaps inside the wallet.",
          tvl: null, vol: null, chg7: null,
          stats: [
            { label: "Built by", value: "Stellar Dev. Foundation", small: true },
            { label: "Platforms", value: "Browser · iOS · Android", small: true },
            { label: "Wallet fees", value: "$0", small: false }
          ],
          url: "https://varialwallet.com/",
          contractNote: "A wallet app — it has no Soroban contract of its own; it signs transactions to the contracts listed on the other cards."
        },
        {
          name: "LOBSTR", initials: "Lo", cat: "Wallets", tech: "Classic Stellar",
          byline: "Ultra Stellar · wallet",
          desc: "The most widely used consumer Stellar wallet: buy, hold, send and trade XLM and Stellar assets from your phone, with multisig protection through its LOBSTR Vault companion app.",
          tvl: null, vol: null, chg7: null,
          stats: [
            { label: "Users", value: "1M+", small: false },
            { label: "App rating", value: "4.6 · 22K reviews", small: true },
            { label: "Platforms", value: "iOS · Android · Web", small: true }
          ],
          statsNote: "Users figure is company-reported.",
          url: "https://play.google.com/store/apps/details?id=com.lobstr.client&hl=en&gl=US",
          contractNote: "A wallet app — it has no Soroban contract of its own; it signs transactions to the contracts listed on the other cards."
        },
        {
          name: "MoneyGram Ramps", initials: "Mg", cat: "Payments & Ramps", tech: "Stellar network",
          byline: "MoneyGram · cash on/off-ramp",
          desc: "Turns MoneyGram's retail counters into cash-in and cash-out points for USDC on Stellar: hand over cash in one country, and it lands in a wallet as digital dollars — no bank account needed.",
          tvl: null, vol: null, chg7: null,
          stats: [
            { label: "Locations", value: "480,000+", small: false },
            { label: "Cash-out", value: "170+ countries", small: true },
            { label: "Cash-in", value: "25+ countries", small: true }
          ],
          statsNote: "Figures from MoneyGram's Ramps site.",
          url: "https://xramps.moneygram.com/",
          contractNote: "A cash on/off-ramp service, not a smart-contract protocol — payouts settle as USDC on Stellar (its asset contract is on the Stellar DEX card)."
        }
      ];

      var CATEGORIES = ["All", "Trading", "Lending", "Yield", "Wallets", "Payments & RWA", "Payments & Ramps"];

      // ---- formatting ----
      function fmtMoney(n) {
        if (n === null || n === undefined) return "—";
        if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
        if (n >= 1e6) return "$" + (n / 1e6).toFixed(1) + "M";
        if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
        return "$" + Math.round(n);
      }
      function fmtInt(n) { return n.toLocaleString("en-US"); }

      // ---- TVL chart ----
      (function buildChart() {
        var rows = APPS.filter(function (a) { return a.tvl; })
          .sort(function (a, b) { return b.tvl - a.tvl; }).slice(0, 7);
        var max = rows[0].tvl;
        var html = "";
        rows.forEach(function (a) {
          var pct = Math.max(2, (a.tvl / max) * 100);
          html += '<div class="bar-row"><span class="bar-name">' + a.name + '</span>' +
            '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
            '<span class="bar-val">' + fmtMoney(a.tvl) + '</span></div>';
        });
        document.getElementById("tvlChart").innerHTML = html;
      })();

      // ---- cards ----
      var grid = document.getElementById("grid");
      var emptyMsg = document.getElementById("emptyMsg");
      var countLine = document.getElementById("countLine");
      var activeCat = "All";
      var query = "";
      var sortBy = "tvl";

      function statCell(label, valueHtml) {
        return '<div class="stat"><span class="s-label">' + label + '</span><span class="s-value">' + valueHtml + '</span></div>';
      }
      function chgHtml(v) {
        if (v === null || v === undefined) return "—";
        var cls = v > 0 ? "up" : (v < 0 ? "down" : "");
        var arrow = v > 0 ? "▲ " : (v < 0 ? "▼ " : "");
        return '<span class="' + cls + '">' + arrow + Math.abs(v).toFixed(1) + "%</span>";
      }
      function contractsHtml(a) {
        if (!a.contracts && !a.contractNote) return "";
        var rows = "";
        if (a.contracts) {
          rows = a.contracts.map(function (c) {
            var href = c.href || ("https://stellar.expert/explorer/public/contract/" + c.addr);
            var short = c.addr.slice(0, 6) + "…" + c.addr.slice(-6);
            return '<a class="c-row" href="' + href + '" target="_blank" rel="noopener" title="' + c.addr + ' — view on Stellar Expert">' +
              '<span class="c-label">' + c.label + '</span><span class="c-addr">' + short + "</span></a>";
          }).join("");
        }
        var note = a.contractNote ? '<p class="c-note">' + a.contractNote + "</p>" : "";
        var docs = a.docsUrl ? '<a class="c-docs" href="' + a.docsUrl + '" target="_blank" rel="noopener">' + a.docsLabel +
          ' <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a>' : "";
        return '<div class="contracts"><span class="c-head">On-chain · mainnet</span>' + rows + note + docs + "</div>";
      }
      function cardHtml(a) {
        var stats;
        if (a.stats) {
          stats = '<div class="stat-grid' + (a.stats.length === 2 ? " two" : "") + '">' +
            a.stats.map(function (s) {
              return '<div class="stat"><span class="s-label">' + s.label + '</span><span class="s-value' + (s.small ? " small" : "") + '">' + s.value + '</span></div>';
            }).join("") + "</div>" +
            (a.statsNote ? '<p class="byline" style="margin:0">' + a.statsNote + "</p>" : "");
        } else {
          stats = '<div class="stat-grid">' +
            statCell("Value locked", fmtMoney(a.tvl)) +
            statCell("Volume · 24h", fmtMoney(a.vol)) +
            statCell("TVL · 7 days", chgHtml(a.chg7)) +
            "</div>";
        }
        return '<article class="card">' +
          '<div class="mono-tile" aria-hidden="true">' + a.initials + '</div>' +
          '<p class="card-cat">' + a.cat + ' · ' + a.tech + '</p>' +
          '<h3>' + a.name + '</h3>' +
          '<p class="byline">' + a.byline + "</p>" +
          '<p class="desc">' + a.desc + "</p>" +
          stats +
          contractsHtml(a) +
          '<div class="card-links"><a class="visit" href="' + a.url + '" target="_blank" rel="noopener">Visit ' + a.name +
          ' <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></a></div>' +
          "</article>";
      }

      function render() {
        var list = APPS.filter(function (a) {
          var catOk = activeCat === "All" || a.cat === activeCat;
          var q = query.trim().toLowerCase();
          var qOk = !q || (a.name + " " + a.cat + " " + a.tech + " " + a.desc).toLowerCase().indexOf(q) !== -1;
          return catOk && qOk;
        });
        list.sort(function (a, b) {
          if (sortBy === "name") return a.name.localeCompare(b.name);
          var key = sortBy === "vol" ? "vol" : "tvl";
          var av = a[key] || 0, bv = b[key] || 0;
          return bv - av;
        });
        grid.innerHTML = list.map(cardHtml).join("");
        emptyMsg.hidden = list.length > 0;
        countLine.textContent = "Showing " + list.length + " of " + APPS.length + " apps" +
          (activeCat !== "All" ? " in " + activeCat : "") + " · per-app figures: Dec 5, 2026 snapshot";
      }

      // ---- chips ----
      var chipsEl = document.getElementById("chips");
      CATEGORIES.forEach(function (c) {
        var n = c === "All" ? APPS.length : APPS.filter(function (a) { return a.cat === c; }).length;
        if (n === 0) return;
        var b = document.createElement("button");
        b.className = "chip"; b.type = "button";
        b.setAttribute("aria-pressed", c === "All" ? "true" : "false");
        b.innerHTML = c + '<span class="cnt">' + n + "</span>";
        b.addEventListener("click", function () {
          activeCat = c;
          chipsEl.querySelectorAll(".chip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          render();
        });
        chipsEl.appendChild(b);
      });

      document.getElementById("searchInput").addEventListener("input", function (e) { query = e.target.value; render(); });
      document.getElementById("sortSelect").addEventListener("change", function (e) { sortBy = e.target.value; render(); });
      render();

      // ---- live refresh: Horizon + DefiLlama (falls back to the snapshot above) ----
      var USDC_URL = "https://horizon.stellar.org/assets?asset_code=USDC&asset_issuer=GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN";
      function markLive() {
        var now = new Date();
        document.getElementById("liveDot").classList.add("live");
        document.getElementById("liveStatus").textContent =
          "Live · network figures updated " + now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
      }
      function fetchJson(url) {
        return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
      }
      function refreshLedger() {
        fetchJson("https://horizon.stellar.org/ledgers?order=desc&limit=1").then(function (d) {
          var rec = d._embedded.records[0];
          document.getElementById("statLedger").textContent = "#" + fmtInt(rec.sequence);
          markLive();
        }).catch(function () { /* keep snapshot */ });
      }
      function refreshNetwork() {
        fetchJson("https://api.llama.fi/v2/chains").then(function (chains) {
          for (var i = 0; i < chains.length; i++) {
            if (chains[i].name === "Stellar") {
              document.getElementById("statTvl").textContent = fmtMoney(chains[i].tvl);
              break;
            }
          }
          markLive();
        }).catch(function () {});
        fetchJson("https://api.llama.fi/overview/dexs/Stellar?excludeTotalDataChart=true&excludeTotalDataChartBreakdown=true").then(function (d) {
          if (d.total24h) document.getElementById("statDexVol").textContent = fmtMoney(d.total24h);
          markLive();
        }).catch(function () {});
        fetchJson(USDC_URL).then(function (d) {
          var rec = d._embedded.records[0];
          document.getElementById("statUsdcHolders").textContent = fmtInt(rec.accounts.authorized);
          document.getElementById("statUsdcSupply").textContent = fmtMoney(parseFloat(rec.balances.authorized));
          markLive();
        }).catch(function () {});
      }
      refreshLedger();
      refreshNetwork();
      setInterval(refreshLedger, 20000);

      // ---- word-reveal headings, scroll progress, nav shade ----
      (function () {
        var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        function splitWords(el) {
          var idx = 0;
          Array.prototype.slice.call(el.childNodes).forEach(function (node) {
            if (node.nodeType === 3) {
              var frag = document.createDocumentFragment();
              node.textContent.split(/(\s+)/).forEach(function (part) {
                if (!part) return;
                if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
                var s = document.createElement("span");
                s.className = "w";
                s.textContent = part;
                s.style.transitionDelay = (idx++ * 55) + "ms";
                frag.appendChild(s);
              });
              el.replaceChild(frag, node);
            } else if (node.nodeType === 1) {
              var w = document.createElement("span");
              w.className = "w";
              w.style.transitionDelay = (idx++ * 55) + "ms";
              el.replaceChild(w, node);
              w.appendChild(node);
            }
          });
        }
        document.querySelectorAll(".anim-words").forEach(function (el) {
          splitWords(el);
          if (reduceMotion || !("IntersectionObserver" in window)) { el.classList.add("in"); return; }
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
            });
          }, { threshold: 0.15 });
          io.observe(el);
        });
        var fill = document.getElementById("progressFill");
        var nav = document.getElementById("topNav");
        function onScroll() {
          var h = document.documentElement;
          var max = h.scrollHeight - h.clientHeight;
          fill.style.transform = "scaleY(" + (max > 0 ? h.scrollTop / max : 0) + ")";
          nav.classList.toggle("scrolled", h.scrollTop > 24);
        }
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll();
      })();
