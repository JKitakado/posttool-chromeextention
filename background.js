const APP_URL = "https://post.example.com/";

// 将来、選択テキストやURLを渡すときにここへ追加する
function buildAppUrl(params = {}) {
  const url = new URL(APP_URL);

  if (params.text) {
    url.searchParams.set("text", params.text);
  }
  if (params.pageUrl) {
    url.searchParams.set("url", params.pageUrl);
  }

  return url.toString();
}

async function openPopup() {
  const url = buildAppUrl();

  try {
    await chrome.windows.create({
      url,
      type: "popup",
      width: 500,
      height: 400,
      focused: true
    });
  } catch (err) {
    console.error("ポップアップ起動に失敗しました", err);
  }
}

chrome.action.onClicked.addListener(() => {
  // 拡張アイコンのクリックをトリガーに起動する
  void openPopup();
});
