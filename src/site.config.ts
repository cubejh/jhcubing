// =====================================================
//  網站設定：大部分修改只需要改這個檔案
// =====================================================

export const site = {
  title: '方塊教室',
  subtitle: 'jhcubing',
  description: '方塊教室 jhcubing：魔術方塊解法、公式表、練習與工具。',
  author: 'jhcubing',
  // 首頁最上方的介紹文字
  intro: '這裡是首頁介紹文字，之後再改成你想說的話。',
};

// 「首頁」下拉選單的項目
export const homeMenu = [
  { label: '回到首頁', href: '/' },
  { label: '最近更新', href: '/#recent' },
  { label: '關於本站', href: '/about/' },
];

// 上方選單的五個分類（順序 = 選單順序）
//   key   ：對應資料夾 src/content/<key>/，也是網址 /<key>/
//   label ：選單上顯示的文字
//   description：分類頁上方的說明
//   links ：額外要放進下拉選單的連結（例如用程式寫的工具頁）
export const sections: {
  key: string;
  label: string;
  description: string;
  links?: { label: string; href: string; description?: string }[];
}[] = [
  { key: 'learn', label: '學解法', description: '分類說明文字，之後再改。' },
  { key: 'algs', label: '公式表', description: '分類說明文字，之後再改。' },
  { key: 'practice', label: '練習', description: '分類說明文字，之後再改。' },
  { key: 'research', label: '其他研究', description: '分類說明文字，之後再改。' },
  {
    key: 'tools',
    label: '其他工具',
    description: '分類說明文字，之後再改。',
    links: [
      { label: '打亂產生器', href: '/tools/scramble/', description: '產生三階隨機打亂。' },
      { label: '計時器', href: '/tools/timer/', description: '空白鍵計時，自動算平均。' },
    ],
  },
];
