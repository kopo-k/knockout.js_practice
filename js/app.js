// ビューモデルの定義
function AppViewModel() {
  // 監視可能な変数（データ）を定義
  this.firstName = ko.observable('太郎');
  this.lastName = ko.observable('山田');

  // 監視可能な計算結果（fullNameはfirstNameとlastNameが変わると自動で更新される）
  this.fullName = ko.pureComputed(function() {
      return this.lastName() + ' ' + this.firstName();
  }, this);

  this.resetName = function() {
    // observableな変数に新しい値を設定する
    this.firstName('名無し');
    this.lastName(''); // 姓は空にしておきます
  }.bind(this); // コンテキスト（this）をViewModelに固定
}

// Knockoutを起動し、HTML要素にビューモデルを適用する
ko.applyBindings(new AppViewModel());