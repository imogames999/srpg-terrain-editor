/*--------------------------------------------------------------------------

  地形のカスタムパラメータで、戦闘背景を指定できるようにします。
  SRPG 地形エディタの .smap には、この指定が自動で入ります。

  使用方法:
  地形のカスタムパラメータに次のように書きます。id は戦闘背景の ID です。

  オリジナルの戦闘背景　 {battleBack: {isRuntime: false, id: 8}}
  ランタイムの戦闘背景　 {battleBack: {isRuntime: true, id: 0}}

  ほかのカスタムパラメータと並べて書けます。
  {stackType: 'castle', battleBack: {isRuntime: false, id: 32}}

  優先順位:
  1. マップに設定した固定の戦闘背景
  2. 地形効果の編集画面で設定した戦闘背景
  3. このカスタムパラメータ
  上の層のチップ（置物など）は、下の層のチップより先に見ます。

  画像はプロジェクトに登録済みのものを ID で探します。
  その ID がなければ、何も指定していないときと同じになります。

  作成者: imoGames
  Copyright (c) 2026 imoGames
  Released under the MIT License.

--------------------------------------------------------------------------*/

(function() {

// カスタムパラメータの指定から画像を探す。指定や画像がなければ null
var getCustomImage = function(terrain, colorIndex) {
	var back, handle, pic;

	if (!terrain || !terrain.custom) {
		return null;
	}
	back = terrain.custom.battleBack;
	if (!back || typeof back.id !== 'number') {
		return null;
	}
	handle = root.createResourceHandle(back.isRuntime === true, back.id, colorIndex, 0, 0);
	pic = GraphicsRenderer.getGraphics(handle, GraphicsType.BATTLEBACK);
	if (!pic && colorIndex !== 0) {
		// 朝や夜などの色違いがない背景は、元の色で出す
		handle = root.createResourceHandle(back.isRuntime === true, back.id, 0, 0, 0);
		pic = GraphicsRenderer.getGraphics(handle, GraphicsType.BATTLEBACK);
	}

	return pic ? pic : null;
};

var findImage = function(info) {
	var pic;
	var colorIndex = root.getCurrentSession().getCurrentMapInfo().getMapColorIndex();
	var layer = info.terrainLayer;

	if (layer && layer.getBattleBackgroundImage(colorIndex) !== null) {
		return info.picBackground;
	}
	pic = getCustomImage(layer, colorIndex);
	if (pic === null) {
		pic = info.picBackground;
	}
	if (pic === null) {
		pic = getCustomImage(info.terrain, colorIndex);
	}

	return pic;
};

var alias1 = UIBattleLayout._getBackgroundImage;
UIBattleLayout._getBackgroundImage = function() {
	var info = this._realBattle.getAttackInfo();

	// 毎コマ呼ばれるので、1回の戦闘につき1度だけ探す
	if (info && !info.isTerrainBackChecked) {
		info.isTerrainBackChecked = true;
		info.picBackground = findImage(info);
	}

	return alias1.call(this);
};

})();
