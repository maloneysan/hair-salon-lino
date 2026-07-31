const menuItems = [
  { name: "カット", detail: "シャンプー・ブロー込み", price: "¥5,500" },
  { name: "カット＋カラー", detail: "透明感カラー・ケア込み", price: "¥11,800〜" },
  { name: "カット＋パーマ", detail: "髪質に合わせたやわらかな質感", price: "¥12,500〜" },
  { name: "ヘッドスパ", detail: "首・肩までほぐす30分コース", price: "¥4,400" },
];

const strengths = [
  ["01", "丁寧なカウンセリング", "髪質や暮らし方まで伺い、毎朝無理なく整うスタイルをご提案します。"],
  ["02", "一席ずつの穏やかな空間", "周りを気にせず過ごせる、静かで落ち着いた少人数制のサロンです。"],
  ["03", "髪と環境にやさしい薬剤", "刺激や負担を抑えた薬剤を選び、施術前後のケアも大切にしています。"],
];

export default function Home() {
  return (
    <main>
      <div className="demo-note">サンプル・試作品｜架空の美容室を想定した自主制作サイトです</div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Hair Salon Lino トップへ">
          <span className="brand-main">Lino</span>
          <span className="brand-sub">HAIR SALON</span>
        </a>
        <nav aria-label="メインメニュー">
          <a href="#concept">私たちについて</a>
          <a href="#menu">メニュー</a>
          <a href="#stylist">スタイリスト</a>
          <a href="#access">アクセス</a>
        </nav>
        <a className="header-reserve" href="#reserve">ご予約</a>
      </header>

      <section className="hero" id="top">
        <img
          className="hero-image"
          src="./salon-interior.png"
          alt="自然光が差し込む、木とアイボリーを基調とした美容室の店内"
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow light">HAIR, LIFE, AND YOU.</p>
          <h1>
            <span className="heading-line"><span className="heading-part">今日のわたしに、</span></span>
            <span className="heading-line"><span className="heading-part">ちょうどいい髪。</span></span>
          </h1>
          <p className="hero-lead">
            肩の力を抜いて、いつもの自分を少し好きになれる。
            <br />
            Linoは、暮らしに寄り添う小さなヘアサロンです。
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#reserve">空き状況を見て予約する</a>
            <a className="text-link light" href="#concept">Linoについて <span>→</span></a>
          </div>
        </div>
        <div className="hero-hours">
          <span>OPEN</span>
          <strong>10:00 — 19:00</strong>
          <small>火曜定休</small>
        </div>
      </section>

      <section className="intro section" id="concept">
        <div className="section-kicker">CONCEPT</div>
        <div className="intro-grid">
          <h2>
            <span className="heading-line"><span className="heading-part">きれいが続くと、</span></span>
            <span className="heading-line"><span className="heading-part">毎日はもっと</span><span className="heading-part">軽やかになる。</span></span>
          </h2>
          <div className="intro-body">
            <p>
              サロンを出た日だけではなく、次にお会いする日まで。
              髪質、骨格、普段のお手入れに合わせて、家でも扱いやすいスタイルを一緒につくります。
            </p>
            <p>
              ふと鏡を見たときに、少し気分が上がる。そんな小さな変化を、丁寧な対話と確かな技術でお届けします。
            </p>
            <a className="text-link" href="#strengths">Linoが大切にしていること <span>→</span></a>
          </div>
        </div>
      </section>

      <section className="strengths section" id="strengths">
        <div className="section-heading-row">
          <div>
            <div className="section-kicker">OUR PROMISE</div>
            <h2>
              <span className="heading-line"><span className="heading-part">心地よく過ごせる、</span></span>
              <span className="heading-line"><span className="heading-part">3つの約束。</span></span>
            </h2>
          </div>
          <p>初めての方にも安心していただけるよう、<br />一人ひとりに向き合う時間を大切にしています。</p>
        </div>
        <div className="promise-grid">
          {strengths.map(([number, title, text]) => (
            <article className="promise-card" key={number}>
              <span className="promise-number">{number}</span>
              <div className="promise-line" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="menu section" id="menu">
        <div className="menu-head">
          <div>
            <div className="section-kicker">MENU &amp; PRICE</div>
            <h2>
              <span className="heading-line"><span className="heading-part">あなたの毎日に</span><span className="heading-part">合わせた</span></span>
              <span className="heading-line"><span className="heading-part">メニューを</span><span className="heading-part">ご提案します。</span></span>
            </h2>
          </div>
          <p>表示価格はすべて税込です。髪の長さや状態により料金が変わる場合は、施術前にお伝えします。</p>
        </div>
        <div className="menu-list">
          {menuItems.map((item) => (
            <div className="menu-item" key={item.name}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </div>
              <strong>{item.price}</strong>
            </div>
          ))}
        </div>
        <p className="menu-note">※ ロング料金：肩下 +¥1,100／胸下 +¥2,200　※ 初回カウンセリングは施術時間に含まれます。</p>
      </section>

      <section className="stylist section" id="stylist">
        <div className="stylist-card">
          <div className="portrait-placeholder" aria-hidden="true">
            <span>LI</span>
            <small>STYLIST</small>
          </div>
          <div className="stylist-copy">
            <div className="section-kicker">STYLIST</div>
            <h2>
              <span className="heading-line"><span className="heading-part">髪のことも、</span></span>
              <span className="heading-line"><span className="heading-part">その先の毎日も。</span></span>
            </h2>
            <p className="stylist-name"><span>Owner stylist</span> 高橋 美咲</p>
            <p>
              都内サロンで10年間経験を積み、2022年にLinoをオープンしました。
              ナチュラルなボブと、髪の動きを活かしたショートスタイルが得意です。
            </p>
            <p>
              「うまく説明できない」という方も大歓迎です。会話の中から、今の気分に合うスタイルを一緒に見つけましょう。
            </p>
            <div className="stylist-tags"><span>ショート</span><span>ボブ</span><span>透明感カラー</span></div>
          </div>
        </div>
      </section>

      <section className="visit section" id="access">
        <div className="visit-grid">
          <div>
            <div className="section-kicker">ACCESS</div>
            <h2>
              <span className="heading-line"><span className="heading-part">お会いできることを、</span></span>
              <span className="heading-line"><span className="heading-part">楽しみにしています。</span></span>
            </h2>
            <dl className="info-list">
              <div><dt>住所</dt><dd>東京都渋谷区恵比寿西1-2-3 Linoビル 2F</dd></div>
              <div><dt>アクセス</dt><dd>恵比寿駅 西口より徒歩4分</dd></div>
              <div><dt>営業時間</dt><dd>10:00〜19:00（最終受付 18:00）</dd></div>
              <div><dt>定休日</dt><dd>毎週火曜日・第2水曜日</dd></div>
              <div><dt>電話番号</dt><dd>03-0000-0000</dd></div>
            </dl>
            <p className="fiction-note">※住所・電話番号はポートフォリオ用の架空情報です。</p>
          </div>
          <div className="map-card" role="img" aria-label="恵比寿駅から徒歩4分のアクセスを表した簡略地図">
            <div className="map-road road-one" />
            <div className="map-road road-two" />
            <div className="map-road road-three" />
            <div className="map-station">恵比寿駅</div>
            <div className="map-pin"><span>Lino</span></div>
            <p>WEST EXIT <span>→</span> 4 MIN WALK</p>
          </div>
        </div>
      </section>

      <section className="reserve" id="reserve">
        <div>
          <p className="eyebrow light">RESERVATION</p>
          <h2>
            <span className="heading-line"><span className="heading-part">髪を整える時間が、</span></span>
            <span className="heading-line"><span className="heading-part">心をほどく時間に</span><span className="heading-part">なりますように。</span></span>
          </h2>
          <p>ご予約はWebまたはお電話で承っています。</p>
        </div>
        <div className="reserve-actions">
          <a className="button button-light" href="mailto:example@example.com">Web予約へ進む</a>
          <p><span>お電話でのご予約</span><strong>03-0000-0000</strong></p>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-main">Lino</span>
          <span className="brand-sub">HAIR SALON</span>
        </a>
        <p>東京都渋谷区恵比寿西1-2-3 Linoビル 2F</p>
        <div className="footer-links"><a href="#menu">Menu</a><a href="#stylist">Stylist</a><a href="#access">Access</a></div>
        <small>© 2026 Hair Salon Lino — Portfolio concept work.</small>
      </footer>
    </main>
  );
}
