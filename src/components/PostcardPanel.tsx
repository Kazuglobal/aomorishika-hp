import { QRCodeSVG } from "qrcode.react";
import { eventPageContent } from "../data/eventPageContent";

export function PostcardPanel() {
  const { event, brand, rsvp, access, links } = eventPageContent;

  return (
    <section className="postcardSection" aria-label="総会案内ハガキ">
      <div className="postcardSectionHeader">
        <p className="postcardSectionEyebrow">POSTCARD DESIGN</p>
        <h2 className="postcardSectionTitle">総会案内ハガキ 文面</h2>
        <p className="postcardSectionSub">往復はがきの文面デザイン見本</p>
      </div>

      <div className="postcardStack">
        {/* ── 往信裏面（案内文） ── */}
        <div className="postcardCard postcardFront">
          <div className="postcardCornerMark">往信裏面</div>

          <div className="postcardBody">
            <p className="postcardSalutation">拝啓</p>
            <p className="postcardGreeting">
              秋色深まる候、皆さまにはますますご清祥のこととお慶び申し上げます。
            </p>
            <p className="postcardMain">
              さて、この度{brand.japaneseName}{brand.subheading}の総会を下記のとおり開催する運びとなりました。
              同窓生の皆さまと久しぶりにお顔を合わせ、近況をお伝え合える貴重な機会でございます。
              ご多用の折とは存じますが、万障お繰り合わせのうえ、ぜひご出席賜りますようご案内申し上げます。
            </p>
            <p className="postcardClosing">敬具</p>

            <div className="postcardKi">
              <p className="postcardKiMark">記</p>
              <dl className="postcardDetails">
                <div className="postcardDetailRow">
                  <dt>日　時</dt>
                  <dd>
                    {event.dateYear}年{event.date.replace(".", "月")}日（{event.weekday}）
                    <br />
                    <span className="postcardDetailSub">{event.time}</span>
                  </dd>
                </div>
                <div className="postcardDetailRow">
                  <dt>場　所</dt>
                  <dd>
                    {access.venueLabel}
                    <br />
                    <span className="postcardDetailSub">{access.address}</span>
                    <br />
                    <span className="postcardDetailSub">TEL {access.phone}</span>
                  </dd>
                </div>
                <div className="postcardDetailRow">
                  <dt>出　欠</dt>
                  <dd>
                    右記QRコードよりオンラインにてご回答ください
                    <br />
                    <span className="postcardDetailSub">
                      締切：{rsvp.deadline}
                    </span>
                  </dd>
                </div>
              </dl>
              <p className="postcardKiEnd">以上</p>
            </div>

            <div className="postcardOrg">
              <p>{brand.japaneseName}</p>
              <p>{brand.subheading}　会長</p>
            </div>
          </div>

          <div className="postcardDecorLine postcardDecorLineTop" aria-hidden="true" />
          <div className="postcardDecorLine postcardDecorLineBottom" aria-hidden="true" />
          <div className="postcardDecorLeaf postcardDecorLeafTR" aria-hidden="true">🍂</div>
          <div className="postcardDecorLeaf postcardDecorLeafBL" aria-hidden="true">🍁</div>
        </div>

        {/* ── 返信面（QRコード） ── */}
        <div className="postcardCard postcardReply">
          <div className="postcardCornerMark">出欠フォーム</div>

          <div className="postcardBody postcardQrBody">
            <p className="postcardReplyTitle">出欠のご回答はこちら</p>

            <div className="postcardQrCenter">
              <div className="postcardQrFrame">
                <QRCodeSVG
                  value={links.embedUrl}
                  size={160}
                  bgColor="#fefaf3"
                  fgColor="#7a4b22"
                  level="M"
                  style={{ display: "block" }}
                />
              </div>
              <p className="postcardQrCaption">QRコードを読み込んで<br />出欠フォームへ</p>
              <p className="postcardQrUrl">{links.label}</p>
            </div>

            <div className="postcardQrMeta">
              <div className="postcardQrMetaRow">
                <span className="postcardQrMetaLabel">回答締切</span>
                <span className="postcardQrMetaValue">{rsvp.deadline}</span>
              </div>
              <div className="postcardQrMetaRow">
                <span className="postcardQrMetaLabel">お問合せ</span>
                <span className="postcardQrMetaValue">{access.phone}</span>
              </div>
            </div>
          </div>

          <div className="postcardDecorLine postcardDecorLineTop" aria-hidden="true" />
          <div className="postcardDecorLine postcardDecorLineBottom" aria-hidden="true" />
          <div className="postcardDecorLeaf postcardDecorLeafTR" aria-hidden="true">🍂</div>
        </div>
      </div>

      {/* ── 往信表面（宛名面）プレビュー ── */}
      <div className="postcardAddressCard">
        <div className="postcardCornerMark">往信表面（宛名面）</div>
        <div className="postcardAddressBody">
          <div className="postcardAddressLeft">
            <div className="postcardStampBox" aria-label="切手貼付欄">
              <span className="postcardStampLabel">切手</span>
            </div>
            <div className="postcardPostalLine" />
          </div>
          <div className="postcardAddressCenter">
            <p className="postcardAddressTo">〇〇〇－〇〇〇〇</p>
            <p className="postcardAddressName">青森県　〇〇市　〇〇町　〇－〇－〇</p>
            <p className="postcardAddressNameBig">　　　　山田　花子　様</p>
          </div>
          <div className="postcardAddressRight">
            <p className="postcardAddressFrom">差出人</p>
            <p className="postcardAddressFromName">{brand.japaneseName}</p>
            <p className="postcardAddressFromName">{brand.subheading}</p>
            <p className="postcardAddressFromAddr">{access.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
