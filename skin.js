// Garden Gnome Software - Skin
// Pano2VR 7.1.12/21036
// Filename: starkautocenter.ggsk
// Generated 2026-06-09T05:22:54

function pano2vrSkin(player,base) {
	player.addVariable('opt_3d_preview', 2, true, { ignoreInState: 1  });
	player.addVariable('vis_menu', 2, false, { ignoreInState: 0  });
	player.addVariable('vis_location', 2, false, { ignoreInState: 0  });
	player.addVariable('vis_share', 2, false, { ignoreInState: 0  });
	player.addVariable('vis_budget', 2, false, { ignoreInState: 0  });
	player.addVariable('var_som', 2, false, { ignoreInState: 0  });
	var me=this;
	var skin=this;
	var flag=false;
	var hotspotTemplates={};
	var skinKeyPressedKey = 0;
	var skinKeyPressedText = '';
	this.player=player;
	player.setApiVersion(7);
	this.player.skinObj=this;
	this.divSkin=player.divSkin;
	this.ggUserdata=player.userdata;
	this.lastSize={ w: -1,h: -1 };
	var basePath="";
	var cssPrefix="";
	// auto detect base path
	if (base=='?') {
		var scripts = document.getElementsByTagName('script');
		for(var i=0;i<scripts.length;i++) {
			var src=scripts[i].src;
			if (src.indexOf('skin.js')>=0) {
				var p=src.lastIndexOf('/');
				if (p>=0) {
					basePath=src.substr(0,p+1);
				}
			}
		}
	} else
	if (base) {
		basePath=base;
	}
	this.elementMouseDown={};
	this.elementMouseOver={};
	var i;
	var hs,el,els,elo,ela,elHorScrollFg,elHorScrollBg,elVertScrollFg,elVertScrollBg,elCornerBg;
	var prefixes='Webkit,Moz,O,ms,Ms'.split(',');
	for(var i=0;i<prefixes.length;i++) {
		if (typeof document.body.style[prefixes[i] + 'Transform'] !== 'undefined') {
			cssPrefix='-' + prefixes[i].toLowerCase() + '-';
		}
	}
	
	player.setMargins(0,0,0,0);
	
	this.updateSize=function(startElement) {
		var stack=[];
		stack.push(startElement);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdatePosition) {
				e.ggUpdatePosition();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	
	player.addListener('changenode', function() { me.ggUserdata=player.userdata; });
	
	var parameterToTransform=function(p) {
		return p.def + 'translate(' + p.rx + 'px,' + p.ry + 'px) rotate(' + p.a + 'deg) scale(' + p.sx + ',' + p.sy + ')';
	}
	
	this.findElements=function(id,regex) {
		var r=[];
		var stack=[];
		var pat=new RegExp(id,'');
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (regex) {
				if (pat.test(e.ggId)) r.push(e);
			} else {
				if (e.ggId==id) r.push(e);
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
		return r;
	}
	
	this._=function(text, params) {
		return player._(text, params);
	}
	
	this.languageChanged=function() {
		var stack=[];
		stack.push(me.divSkin);
		while(stack.length>0) {
			var e=stack.pop();
			if (e.ggUpdateText) {
				e.ggUpdateText();
			}
			if (e.ggUpdateAria) {
				e.ggUpdateAria();
			}
			if (e.hasChildNodes()) {
				for(var i=0;i<e.childNodes.length;i++) {
					stack.push(e.childNodes[i]);
				}
			}
		}
	}
	player.addListener('sizechanged', function () { me.updateSize(me.divSkin);});
	player.addListener('languagechanged', this.languageChanged);
	
	this.addSkin=function() {
		var hs='';
		this.ggCurrentTime=new Date().getTime();
		el=me._grp_system=document.createElement('div');
		el.ggId="grp_system";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container ";
		el.ggType='container';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 190px;';
		hs+='position : absolute;';
		hs+='top : 97px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._grp_system.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._grp_system.ggUpdatePosition=function (useTransition) {
		}
		el=me._js_im_stark_styles=document.createElement('div');
		el.ggId="js_im_stark_styles";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_styles.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_styles.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_styles);
		el=me._js_im_stark_top_actions=document.createElement('div');
		el.ggId="js_im_stark_top_actions";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 277px;';
		hs+='position : absolute;';
		hs+='top : -20px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_top_actions.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_top_actions.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_top_actions);
		el=me._js_im_stark_location=document.createElement('div');
		el.ggId="js_im_stark_location";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : -53px;';
		hs+='position : absolute;';
		hs+='top : -10px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_location.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_location.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_location);
		el=me._js_im_stark_sidebar=document.createElement('div');
		el.ggId="js_im_stark_sidebar";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 84px;';
		hs+='position : absolute;';
		hs+='top : 12px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_sidebar.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_sidebar.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_sidebar);
		el=me._js_im_stark_hotspots=document.createElement('div');
		el.ggId="js_im_stark_hotspots";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : -146px;';
		hs+='position : absolute;';
		hs+='top : 45px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_hotspots.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_hotspots.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_hotspots);
		el=me._js_im_stark_access_hotspots=document.createElement('div');
		el.ggId="js_im_stark_access_hotspots";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 2px;';
		hs+='position : absolute;';
		hs+='top : -5px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_access_hotspots.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_access_hotspots.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_access_hotspots);
		el=me._js_im_stark_intro_screen=document.createElement('div');
		el.ggId="js_im_stark_intro_screen";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 242px;';
		hs+='position : absolute;';
		hs+='top : -8px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_intro_screen.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_intro_screen.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_intro_screen);
		el=me._js_im_stark_intro_screen_mobile=document.createElement('div');
		el.ggId="js_im_stark_intro_screen_mobile";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 41px;';
		hs+='position : absolute;';
		hs+='top : -48px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_intro_screen_mobile.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_intro_screen_mobile.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_intro_screen_mobile);
		el=me._js_im_stark_quick_actions=document.createElement('div');
		el.ggId="js_im_stark_quick_actions";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : 29px;';
		hs+='position : absolute;';
		hs+='top : -24px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_quick_actions.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_quick_actions.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_quick_actions);
		el=me._js_im_stark_share=document.createElement('div');
		el.ggId="js_im_stark_share";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_code ";
		el.ggType='code';
		hs ='';
		hs+='height : 20px;';
		hs+='left : -40px;';
		hs+='position : absolute;';
		hs+='top : -16px;';
		hs+='visibility : inherit;';
		hs+='width : 100px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._js_im_stark_share.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._js_im_stark_share.ggUpdatePosition=function (useTransition) {
		}
		me._grp_system.appendChild(me._js_im_stark_share);
		me.divSkin.appendChild(me._grp_system);
		el=me._logo=document.createElement('div');
		el.ggId="Logo";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=false;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='background : #171a1f;';
		hs+='border : 0px solid #000000;';
		hs+='border-radius : 20px;';
		hs+='height : 108px;';
		hs+='left : 20px;';
		hs+='position : absolute;';
		hs+='top : 20px;';
		hs+='visibility : hidden;';
		hs+='width : 270px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._logo.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._logo.logicBlock_visible = function() {
			var newLogicStateVisible;
			if (
				((player.getViewerSize(true).width > 1000))
			)
			{
				newLogicStateVisible = 0;
			}
			else {
				newLogicStateVisible = -1;
			}
			if (me._logo.ggCurrentLogicStateVisible != newLogicStateVisible) {
				me._logo.ggCurrentLogicStateVisible = newLogicStateVisible;
				me._logo.style.transition='';
				if (me._logo.ggCurrentLogicStateVisible == 0) {
					me._logo.style.visibility=(Number(me._logo.style.opacity)>0||!me._logo.style.opacity)?'inherit':'hidden';
					me._logo.ggVisible=true;
				}
				else {
					me._logo.style.visibility="hidden";
					me._logo.ggVisible=false;
				}
			}
		}
		me._logo.logicBlock_visible();
		me._logo.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_2=document.createElement('div');
		els=me._image_2__img=document.createElement('img');
		els.className='ggskin ggskin_image_2';
		hs=basePath + 'images/image_2.webp';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 2";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='height : 62px;';
		hs+='left : calc(50% - ((220px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((62px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 220px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_2.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return player.getCurrentNode();
		}
		me._image_2.ggUpdatePosition=function (useTransition) {
		}
		me._logo.appendChild(me._image_2);
		me.divSkin.appendChild(me._logo);
		el=me._whatsapp=document.createElement('div');
		els=me._whatsapp__img=document.createElement('img');
		els.className='ggskin ggskin_whatsapp';
		hs=basePath + 'images/whatsapp.gif';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="whatsapp";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 20px;';
		hs+='height : 80px;';
		hs+='position : absolute;';
		hs+='right : 10px;';
		hs+='visibility : inherit;';
		hs+='width : 80px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._whatsapp.ggIsActive=function() {
			return false;
		}
		el.ggElementNodeId=function() {
			return player.getCurrentNode();
		}
		me._whatsapp.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((player.getViewerSize(true).width > 900))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._whatsapp.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._whatsapp.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._whatsapp.style.transition='right 0s, bottom 0s, width 0s, height 0s';
				if (me._whatsapp.ggCurrentLogicStatePosition == 0) {
					me._whatsapp.style.right='15px';
					me._whatsapp.style.bottom='25px';
				}
				else {
					me._whatsapp.style.right='10px';
					me._whatsapp.style.bottom='20px';
				}
			}
		}
		me._whatsapp.logicBlock_position();
		me._whatsapp.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((player.getViewerSize(true).width > 900))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._whatsapp.ggCurrentLogicStateSize != newLogicStateSize) {
				me._whatsapp.ggCurrentLogicStateSize = newLogicStateSize;
				me._whatsapp.style.transition='right 0s, bottom 0s, width 0s, height 0s';
				if (me._whatsapp.ggCurrentLogicStateSize == 0) {
					me._whatsapp.style.width='110px';
					me._whatsapp.style.height='110px';
					skin.updateSize(me._whatsapp);
				}
				else {
					me._whatsapp.style.width='80px';
					me._whatsapp.style.height='80px';
					skin.updateSize(me._whatsapp);
				}
			}
		}
		me._whatsapp.logicBlock_size();
		me._whatsapp.onclick=function (e) {
			player.openUrl("https:\/\/wa.me\/5511985096933?text=Ol%C3%A1%2C%20vim%20pelo%20tour%20virtual%20360%20da%20Stark%20Auto%20Center%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.","_blank");
		}
		me._whatsapp.ggUpdatePosition=function (useTransition) {
		}
		me.divSkin.appendChild(me._whatsapp);
		el = me._js_im_stark_styles;
		(function () {
  "use strict";

  var STYLE_ID = "im-stark-auto-center-styles";

  if (document.getElementById(STYLE_ID)) {
    return;
  }

  var css = `
    @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;600;650;700&display=swap");

    :root {
      --im-color-primary: #F04A16;
      --im-color-primary-hover: #FF5A22;
      --im-color-primary-dark: #B8320E;

      --im-color-bg-dark: #050707;
      --im-color-bg-panel: rgba(8, 12, 13, 0.78);
      --im-color-bg-panel-strong: rgba(8, 12, 13, 0.92);
      --im-color-bg-card: rgba(255, 255, 255, 0.035);
      --im-color-bg-card-hover: rgba(240, 74, 22, 0.10);

      --im-color-text: #FFFFFF;
      --im-color-text-soft: rgba(255, 255, 255, 0.74);
      --im-color-text-muted: rgba(255, 255, 255, 0.52);

      --im-color-border: rgba(255, 255, 255, 0.12);
      --im-color-border-strong: rgba(255, 255, 255, 0.18);
      --im-color-border-primary: rgba(240, 74, 22, 0.44);

      --im-font-family: "Inter", Arial, Helvetica, sans-serif;

      --im-sidebar-width: 430px;
      --im-sidebar-left: 24px;
      --im-sidebar-top: 16px;
      --im-sidebar-bottom: 24px;
      --im-sidebar-radius: 26px;
      --im-sidebar-padding: 34px;

      --im-top-actions-top: 32px;
      --im-top-actions-right: 38px;
      --im-top-pill-height: 76px;
      --im-top-pill-radius: 22px;

      --im-budget-width: 340px;
      --im-budget-height: 72px;
      --im-budget-radius: 12px;

      --im-modal-width: 760px;
      --im-modal-radius: 24px;

      --im-glass-blur: 22px;
      --im-shadow-panel: 0 28px 90px rgba(0, 0, 0, 0.44);
      --im-shadow-button: 0 16px 36px rgba(240, 74, 22, 0.28);

      --im-transition-fast: 180ms ease;
      --im-transition-medium: 320ms ease;
      --im-transition-slow: 520ms ease;

      --im-z-sidebar: 2500;
      --im-z-top-actions: 2600;
      --im-z-floating: 2550;
      --im-z-overlay: 6000;
      --im-z-modal: 6100;
      --im-z-hotspot: 2000;
    }

    html,
    body {
      font-family: var(--im-font-family);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: geometricPrecision;
    }

    .im-stark-ui,
    .im-stark-ui *,
    .im-stark-ui *::before,
    .im-stark-ui *::after {
      box-sizing: border-box;
      font-family: var(--im-font-family);
    }

    .im-stark-ui button,
    .im-stark-ui a,
    .im-stark-ui span,
    .im-stark-ui strong,
    .im-stark-ui div {
      font-family: var(--im-font-family);
    }

    .im-glass-panel {
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.018)),
        var(--im-color-bg-panel);
      border: 1px solid var(--im-color-border);
      box-shadow: var(--im-shadow-panel);
      backdrop-filter: blur(var(--im-glass-blur));
      -webkit-backdrop-filter: blur(var(--im-glass-blur));
    }

    .im-glass-card {
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.018)),
        var(--im-color-bg-card);
      border: 1px solid var(--im-color-border);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
    }

    .im-btn-reset {
      appearance: none;
      -webkit-appearance: none;
      border: 0;
      outline: 0;
      background: transparent;
      color: inherit;
      padding: 0;
      margin: 0;
      cursor: pointer;
      font-family: var(--im-font-family);
      -webkit-tap-highlight-color: transparent;
    }

    .im-primary-button {
      min-height: var(--im-budget-height);
      border-radius: var(--im-budget-radius);
      border: 1px solid rgba(255, 255, 255, 0.10);
      background:
        linear-gradient(135deg, #FF5A22 0%, var(--im-color-primary) 48%, #E63F0E 100%);
      color: var(--im-color-text);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 0 26px;
      font-size: 16px;
      font-weight: 650;
      letter-spacing: -0.01em;
      text-decoration: none;
      box-shadow: var(--im-shadow-button);
      transition:
        transform var(--im-transition-fast),
        filter var(--im-transition-fast),
        box-shadow var(--im-transition-fast);
    }

    .im-primary-button:hover {
      transform: translateY(-1px);
      filter: brightness(1.06);
      box-shadow: 0 20px 46px rgba(240, 74, 22, 0.34);
    }

    .im-primary-button:active {
      transform: translateY(0) scale(0.99);
    }

    .im-secondary-button {
      min-height: 64px;
      border-radius: 12px;
      border: 1px solid var(--im-color-border-strong);
      background: rgba(255, 255, 255, 0.055);
      color: var(--im-color-text);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      padding: 0 24px;
      font-size: 16px;
      font-weight: 500;
      text-decoration: none;
      transition:
        background var(--im-transition-fast),
        border-color var(--im-transition-fast),
        transform var(--im-transition-fast);
    }

    .im-secondary-button:hover {
      background: rgba(255, 255, 255, 0.085);
      border-color: rgba(255, 255, 255, 0.28);
      transform: translateY(-1px);
    }

    .im-icon-orange {
      color: var(--im-color-primary);
      stroke: var(--im-color-primary);
    }

    .im-stark-sidebar {
      position: fixed;
      z-index: var(--im-z-sidebar);
      left: var(--im-sidebar-left);
      top: var(--im-sidebar-top);
      bottom: var(--im-sidebar-bottom);
      width: var(--im-sidebar-width);
      border-radius: var(--im-sidebar-radius);
      padding: var(--im-sidebar-padding);
      color: var(--im-color-text);
      overflow: hidden;
    }

    .im-stark-sidebar-scroll {
      width: 100%;
      height: 100%;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .im-stark-logo {
      width: 100%;
      max-width: 300px;
      height: auto;
      display: block;
      margin: 0 auto 40px;
      object-fit: contain;
    }

    .im-section-title {
      color: var(--im-color-text);
      font-size: 14px;
      line-height: 1;
      font-weight: 700;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      margin: 0 0 14px;
    }

    .im-services-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      margin-bottom: 28px;
    }

    .im-service-card {
      min-height: 84px;
      border-radius: 10px;
      color: var(--im-color-text);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-align: center;
      transition:
        background var(--im-transition-fast),
        border-color var(--im-transition-fast),
        transform var(--im-transition-fast);
    }

    .im-service-card:hover {
      background: var(--im-color-bg-card-hover);
      border-color: var(--im-color-border-primary);
      transform: translateY(-1px);
    }

    .im-service-card svg {
      width: 30px;
      height: 30px;
      stroke: var(--im-color-primary);
    }

    .im-service-card span {
      font-size: 13px;
      line-height: 1.18;
      font-weight: 650;
      color: var(--im-color-text);
    }

    .im-env-list {
      display: flex;
      flex-direction: column;
      border-top: 1px solid rgba(255, 255, 255, 0.10);
      margin-bottom: 26px;
    }

    .im-env-item {
      min-height: 61px;
      width: 100%;
      display: grid;
      grid-template-columns: 78px 1fr 22px;
      align-items: center;
      gap: 14px;
      color: var(--im-color-text);
      border-bottom: 1px solid rgba(255, 255, 255, 0.10);
      text-decoration: none;
      transition:
        background var(--im-transition-fast),
        color var(--im-transition-fast);
    }

    .im-env-item:hover {
      background: rgba(240, 74, 22, 0.08);
    }

    .im-env-thumb {
      width: 72px;
      height: 46px;
      border-radius: 8px;
      object-fit: cover;
      border: 1px solid rgba(255, 255, 255, 0.14);
      overflow: hidden;
    }

    .im-env-name {
      font-size: 15px;
      line-height: 1.2;
      font-weight: 600;
      color: var(--im-color-text);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .im-env-arrow {
      width: 20px;
      height: 20px;
      opacity: 0.9;
    }

    .im-quick-actions {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 0;
      margin-top: auto;
      margin-bottom: 22px;
    }

    .im-quick-action {
      min-height: 60px;
      color: var(--im-color-text-soft);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-decoration: none;
      border-right: 1px solid rgba(255, 255, 255, 0.10);
      transition:
        color var(--im-transition-fast),
        transform var(--im-transition-fast);
    }

    .im-quick-action:last-child {
      border-right: 0;
    }

    .im-quick-action:hover {
      color: var(--im-color-text);
      transform: translateY(-1px);
    }

    .im-quick-action svg {
      width: 27px;
      height: 27px;
      stroke-width: 1.9;
    }

    .im-quick-action span {
      font-size: 11px;
      line-height: 1;
      font-weight: 450;
    }

    .im-stark-top-actions {
      position: fixed;
      z-index: var(--im-z-top-actions);
      right: var(--im-top-actions-right);
      top: var(--im-top-actions-top);
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--im-color-text);
    }

    .im-top-location {
      height: var(--im-top-pill-height);
      min-width: 320px;
      border-radius: var(--im-top-pill-radius);
      padding: 0 26px;
      display: flex;
      align-items: center;
      gap: 16px;
      color: var(--im-color-text);
      text-decoration: none;
      transition:
        background var(--im-transition-fast),
        border-color var(--im-transition-fast),
        transform var(--im-transition-fast);
    }

    .im-top-location:hover {
      background: rgba(255, 255, 255, 0.085);
      border-color: rgba(255, 255, 255, 0.22);
      transform: translateY(-1px);
    }

    .im-top-location-icon {
      width: 34px;
      height: 34px;
      flex: 0 0 auto;
    }

    .im-top-location-text {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }

    .im-top-location-title {
      font-size: 15px;
      line-height: 1.1;
      font-weight: 700;
      letter-spacing: 0.01em;
      text-transform: uppercase;
    }

    .im-top-location-subtitle {
      font-size: 14px;
      line-height: 1.1;
      font-weight: 400;
      color: var(--im-color-text-soft);
    }

    .im-top-menu {
      height: var(--im-top-pill-height);
      min-width: 142px;
      border-radius: var(--im-top-pill-radius);
      padding: 0 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      color: var(--im-color-text);
      transition:
        background var(--im-transition-fast),
        border-color var(--im-transition-fast),
        transform var(--im-transition-fast);
    }

    .im-top-menu:hover {
      background: rgba(255, 255, 255, 0.085);
      border-color: rgba(255, 255, 255, 0.22);
      transform: translateY(-1px);
    }

    .im-top-menu svg {
      width: 28px;
      height: 28px;
    }

    .im-top-menu span {
      font-size: 17px;
      font-weight: 500;
    }

    .im-floating-budget {
      position: fixed;
      z-index: var(--im-z-floating);
      right: 48px;
      bottom: 34px;
      width: var(--im-budget-width);
      height: var(--im-budget-height);
    }

    .im-stark-overlay {
      position: fixed;
      z-index: var(--im-z-overlay);
      inset: 0;
      background: rgba(0, 0, 0, 0.58);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      opacity: 0;
      pointer-events: none;
      transition: opacity var(--im-transition-medium);
    }

    .im-stark-overlay.im-is-visible {
      opacity: 1;
      pointer-events: auto;
    }

    .im-stark-modal {
      position: fixed;
      z-index: var(--im-z-modal);
      left: 50%;
      top: 50%;
      width: min(var(--im-modal-width), calc(100vw - 48px));
      max-height: calc(100dvh - 80px);
      transform: translate(-50%, -50%) scale(0.96);
      opacity: 0;
      pointer-events: none;
      border-radius: var(--im-modal-radius);
      padding: 42px;
      color: var(--im-color-text);
      overflow: auto;
      transition:
        opacity var(--im-transition-medium),
        transform var(--im-transition-medium);
    }

    .im-stark-modal.im-is-visible {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, -50%) scale(1);
    }

    .im-modal-close {
      position: absolute;
      top: 26px;
      right: 26px;
      width: 48px;
      height: 48px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.10);
      border: 1px solid rgba(255, 255, 255, 0.10);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--im-color-text);
      transition:
        background var(--im-transition-fast),
        transform var(--im-transition-fast);
    }

    .im-modal-close:hover {
      background: rgba(255, 255, 255, 0.16);
      transform: scale(1.03);
    }

    .im-modal-title {
      margin: 0 56px 26px 0;
      font-size: 32px;
      line-height: 1.08;
      font-weight: 700;
      letter-spacing: -0.03em;
      color: var(--im-color-text);
    }

    .im-modal-info-list {
      display: flex;
      flex-direction: column;
      gap: 18px;
      margin-bottom: 28px;
    }

    .im-modal-info-item {
      display: grid;
      grid-template-columns: 34px 1fr;
      gap: 15px;
      align-items: start;
      color: var(--im-color-text);
      font-size: 18px;
      line-height: 1.35;
      font-weight: 400;
    }

    .im-modal-info-item svg {
      width: 30px;
      height: 30px;
      stroke: var(--im-color-primary);
      color: var(--im-color-primary);
      margin-top: 2px;
    }

    .im-modal-divider {
      height: 1px;
      width: 100%;
      background: rgba(255, 255, 255, 0.10);
      margin: 24px 0;
    }

    .im-map-frame {
      width: 100%;
      height: 330px;
      border: 0;
      border-radius: 16px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.08);
    }

    .im-modal-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
      margin-top: 22px;
    }

    .im-hotspot-stark {
      position: relative;
      width: 58px;
      height: 58px;
      border-radius: 999px;
      background: rgba(240, 74, 22, 0.92);
      border: 2px solid rgba(255, 255, 255, 0.78);
      box-shadow:
        0 0 0 8px rgba(240, 74, 22, 0.22),
        0 0 0 20px rgba(240, 74, 22, 0.10),
        0 18px 42px rgba(240, 74, 22, 0.32);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FFFFFF;
    }

    .im-hotspot-stark::before,
    .im-hotspot-stark::after {
      content: "";
      position: absolute;
      inset: -10px;
      border-radius: inherit;
      border: 1px solid rgba(240, 74, 22, 0.58);
      animation: imStarkPulse 1.9s ease-out infinite;
      pointer-events: none;
    }

    .im-hotspot-stark::after {
      animation-delay: 0.65s;
    }

    .im-hotspot-stark-dot {
      width: 16px;
      height: 16px;
      border-radius: 999px;
      background: #FFFFFF;
      box-shadow: 0 0 0 6px rgba(255, 255, 255, 0.16);
    }

    @keyframes imStarkPulse {
      0% {
        transform: scale(0.72);
        opacity: 0.72;
      }

      100% {
        transform: scale(1.34);
        opacity: 0;
      }
    }

    @media (max-width: 1180px) {
      :root {
        --im-sidebar-width: 390px;
        --im-sidebar-padding: 28px;
        --im-top-actions-right: 28px;
      }

      .im-floating-budget {
        right: 32px;
      }
    }

    @media (max-width: 900px) {
      :root {
        --im-sidebar-left: 28px;
        --im-sidebar-top: 150px;
        --im-sidebar-bottom: 28px;
        --im-sidebar-width: calc(100vw - 56px);
        --im-sidebar-padding: 34px;
        --im-sidebar-radius: 24px;

        --im-top-actions-top: 38px;
        --im-top-actions-right: 28px;
        --im-top-pill-height: 72px;
        --im-budget-width: calc(100vw - 56px);
      }

      .im-stark-top-actions {
        left: 28px;
        right: 28px;
        justify-content: space-between;
      }

      .im-top-location {
        min-width: 0;
        width: auto;
        flex: 1;
        max-width: 360px;
      }

      .im-top-menu {
        min-width: 146px;
        flex: 0 0 auto;
      }

      .im-stark-sidebar {
        display: none;
        top: 150px;
        height: calc(100dvh - 178px);
        bottom: auto;
        overflow: hidden;
      }

      .im-stark-sidebar.im-is-visible {
        display: block;
      }

      .im-stark-sidebar-scroll {
        overflow: auto;
        padding-right: 2px;
      }

      .im-stark-logo {
        display: none;
      }

      .im-section-title {
        font-size: 25px;
        margin-bottom: 22px;
      }

      .im-services-grid {
        gap: 14px;
        margin-bottom: 46px;
      }

      .im-service-card {
        min-height: 112px;
        border-radius: 12px;
        flex-direction: row;
        justify-content: center;
        gap: 18px;
      }

      .im-service-card svg {
        width: 40px;
        height: 40px;
      }

      .im-service-card span {
        font-size: 21px;
        font-weight: 450;
      }

      .im-env-list {
        margin-bottom: 42px;
      }

      .im-env-item {
        min-height: 92px;
        grid-template-columns: 136px 1fr 30px;
        gap: 22px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.10);
        margin-bottom: 12px;
        padding: 0 18px 0 0;
      }

      .im-env-thumb {
        width: 136px;
        height: 78px;
        border-radius: 10px;
        margin-left: 0;
      }

      .im-env-name {
        font-size: 22px;
        font-weight: 400;
      }

      .im-quick-actions {
        margin-bottom: 34px;
      }

      .im-quick-action {
        min-height: 86px;
      }

      .im-quick-action svg {
        width: 39px;
        height: 39px;
      }

      .im-quick-action span {
        font-size: 18px;
      }

      .im-floating-budget {
        right: 28px;
        bottom: 34px;
        width: var(--im-budget-width);
      }

      .im-stark-modal {
        width: calc(100vw - 36px);
        max-height: calc(100dvh - 44px);
        padding: 32px 24px 26px;
        border-radius: 24px;
      }

      .im-modal-title {
        font-size: 30px;
      }

      .im-modal-info-item {
        font-size: 17px;
      }

      .im-map-frame {
        height: 300px;
      }

      .im-modal-actions {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 560px) {
      :root {
        --im-sidebar-left: 16px;
        --im-sidebar-top: 118px;
        --im-sidebar-width: calc(100vw - 32px);
        --im-sidebar-padding: 24px;
        --im-sidebar-radius: 22px;

        --im-top-actions-top: 24px;
        --im-top-actions-right: 16px;
        --im-top-pill-height: 58px;
        --im-budget-width: calc(100vw - 32px);
      }

      .im-stark-top-actions {
        left: 16px;
        right: 16px;
        gap: 10px;
      }

      .im-top-location {
        height: 58px;
        padding: 0 16px;
        gap: 10px;
        border-radius: 18px;
      }

      .im-top-location-icon {
        width: 28px;
        height: 28px;
      }

      .im-top-location-title {
        font-size: 12px;
      }

      .im-top-location-subtitle {
        font-size: 12px;
      }

      .im-top-menu {
        height: 58px;
        min-width: 112px;
        padding: 0 16px;
        gap: 10px;
        border-radius: 18px;
      }

      .im-top-menu svg {
        width: 24px;
        height: 24px;
      }

      .im-top-menu span {
        font-size: 15px;
      }

      .im-stark-sidebar {
        top: 112px;
        height: calc(100dvh - 128px);
      }

      .im-section-title {
        font-size: 20px;
      }

      .im-services-grid {
        gap: 10px;
        margin-bottom: 32px;
      }

      .im-service-card {
        min-height: 82px;
        gap: 12px;
      }

      .im-service-card svg {
        width: 32px;
        height: 32px;
      }

      .im-service-card span {
        font-size: 15px;
      }

      .im-env-item {
        min-height: 78px;
        grid-template-columns: 96px 1fr 24px;
        gap: 16px;
      }

      .im-env-thumb {
        width: 96px;
        height: 58px;
      }

      .im-env-name {
        font-size: 17px;
      }

      .im-quick-action svg {
        width: 31px;
        height: 31px;
      }

      .im-quick-action span {
        font-size: 13px;
      }

      .im-floating-budget {
        right: 16px;
        bottom: 24px;
      }

      .im-primary-button {
        min-height: 64px;
        font-size: 18px;
      }

      .im-modal-title {
        font-size: 27px;
      }

      .im-map-frame {
        height: 260px;
      }
    }
  `;

  var style = document.createElement("style");
  style.id = STYLE_ID;
  style.type = "text/css";
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);
})();
		el = me._js_im_stark_top_actions;
		(function () {
  "use strict";

  var MODULE_ID = "im-stark-top-actions";
  var STYLE_ID = "im-stark-top-actions-extra-style";

  var CONFIG = {
    logoUrl: "assets/stark-logo.png",

    locationTitle: "STARK AUTO CENTER",
    locationSubtitle: "Mooca, São Paulo - SP",

    variableMenu: "vis_menu",
    variableLocation: "vis_location",

    closeOtherPanelsOnLocation: true,
    closeOtherPanelsOnMenu: true
  };

  function getPlayer() {
    if (typeof player !== "undefined" && player) {
      return player;
    }

    if (window.player) {
      return window.player;
    }

    return null;
  }

  function getVariable(name) {
    var p = getPlayer();

    if (!p || !name) {
      return false;
    }

    try {
      if (typeof p.getVariableValue === "function") {
        return !!p.getVariableValue(name);
      }
    } catch (error) {}

    return false;
  }

  function setVariable(name, value) {
    var p = getPlayer();

    if (!p || !name) {
      return;
    }

    try {
      if (typeof p.setVariableValue === "function") {
        p.setVariableValue(name, !!value);
      }
    } catch (error) {}
  }

  function toggleVariable(name) {
    setVariable(name, !getVariable(name));
  }

  function closeOtherPanels(exceptName) {
    var variables = [
      CONFIG.variableMenu,
      CONFIG.variableLocation,
      "vis_share",
      "vis_budget"
    ];

    variables.forEach(function (name) {
      if (!name || name === exceptName) {
        return;
      }

      setVariable(name, false);
    });
  }

  function iconLocation() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M12 21s7-5.12 7-11.2C19 5.48 15.87 2 12 2S5 5.48 5 9.8C5 15.88 12 21 12 21Z" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/>'
      + '<path d="M12 12.2a2.35 2.35 0 1 0 0-4.7 2.35 2.35 0 0 0 0 4.7Z" stroke="currentColor" stroke-width="1.85"/>'
      + '</svg>';
  }

  function iconMenu() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M4.5 7.5h15M4.5 12h15M4.5 16.5h15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconClose() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M7 7 17 17M17 7 7 17" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
      + '</svg>';
  }

  function injectExtraStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
      .im-stark-mobile-logo {
        position: fixed;
        z-index: 2480;
        left: 28px;
        top: 22px;
               width: 250px;
        height: auto;
        display: none;
        pointer-events: none;
      }

      .im-stark-mobile-logo img {
        display: block;
        width: 100%;
        height: auto;
 border-radius: 20px;
        object-fit: contain;
      }

      .im-stark-top-actions {
        position: fixed;
        z-index: var(--im-z-top-actions);
        top: 20px;
        right: 20px;
        display: flex;
        align-items: center;
        gap: 14px;
        color: #FFFFFF;
      }

      .im-stark-top-pill {
        appearance: none;
        -webkit-appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.12);
        outline: none;
        background:
          linear-gradient(180deg, rgba(20, 24, 27, 0.90), rgba(10, 12, 14, 0.84));
        color: #FFFFFF;
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        box-shadow:
          0 10px 28px rgba(0, 0, 0, 0.34),
          inset 0 1px 0 rgba(255, 255, 255, 0.04);
        transition:
          background 180ms ease,
          border-color 180ms ease,
          transform 180ms ease,
          box-shadow 180ms ease;
      }

      .im-stark-top-pill:hover {
        transform: translateY(-1px);
        background:
          linear-gradient(180deg, rgba(24, 29, 32, 0.92), rgba(11, 13, 15, 0.86));
        border-color: rgba(255, 255, 255, 0.16);
      }

      .im-stark-top-pill.im-is-active {
        border-color: rgba(240, 74, 22, 0.38);
        background:
          linear-gradient(180deg, rgba(30, 22, 18, 0.92), rgba(15, 12, 10, 0.88));
        box-shadow:
          0 12px 30px rgba(0, 0, 0, 0.38),
          0 0 0 1px rgba(240, 74, 22, 0.06);
      }

.im-top-location,
.im-top-menu {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

      .im-top-location {
        min-width: 270px;
        height: 80px;
        border-radius: 24px;
        padding: 0 22px 0 18px;
        display: flex;
        align-items: center;
        gap: 14px;
        text-align: left;
      }

      .im-top-menu {
        min-width: 150px;
        height: 80px;
        border-radius: 999px;
        padding: 0 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
      }

      .im-top-pill-icon-shell {
        width: 44px;
        height: 44px;
        border-radius: 999px;
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
      }

      .im-top-pill-icon-shell svg {
        width: 23px;
        height: 23px;
        display: block;
        color: #FFFFFF;
      }

      .im-top-location-text {
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 3px;
      }

      .im-top-location-title {
        display: block;
        font-size: 15px;
        line-height: 1.05;
        font-weight: 650;
        letter-spacing: 0.01em;
        color: #FFFFFF;
        margin: 0;
      }

      .im-top-location-subtitle {
        display: block;
        font-size: 14px;
        line-height: 1.1;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.78);
        margin: 0;
      }

      .im-top-menu-label {
        font-size: 15px;
        line-height: 1;
        font-weight: 500;
        color: #FFFFFF;
        white-space: nowrap;
      }

      @media (max-width: 900px) {
        .im-stark-mobile-logo {
          display: block;
        }

        .im-stark-top-actions {
          left: auto;
          right: 26px;
          top: 24px;
          gap: 12px;
        }

        .im-top-location {
          min-width: 300px;
          height: 72px;
          border-radius: 22px;
          padding: 0 18px 0 16px;
        }

        .im-top-menu {
          min-width: 140px;
          height: 72px;
          border-radius: 22px;
          padding: 0 16px;
        }

        .im-top-pill-icon-shell {
          width: 40px;
          height: 40px;
        }

        .im-top-pill-icon-shell svg {
          width: 21px;
          height: 21px;
        }

        .im-top-location-title {
          font-size: 14px;
        }

        .im-top-location-subtitle {
          font-size: 13px;
        }

        .im-top-menu-label {
          font-size: 14px;
        }
      }

      @media (max-width: 720px) {
        .im-stark-mobile-logo {
          left: 22px;
          top: 18px;
          width: 220px;
        }

        .im-stark-top-actions {
          left: 16px;
          right: 16px;
          top: 18px;
          justify-content: space-between;
        }

        .im-top-location {
          min-width: 0;
          width: calc(100vw - 170px);
          max-width: none;
          height: 62px;
          border-radius: 20px;
          padding: 0 16px 0 12px;
          gap: 10px;
        }

        .im-top-menu {
          min-width: 128px;
          height: 62px;
          border-radius: 20px;
          padding: 0 14px;
          gap: 10px;
        }

        .im-top-pill-icon-shell {
          width: 34px;
          height: 34px;
        }

        .im-top-pill-icon-shell svg {
          width: 18px;
          height: 18px;
        }

        .im-top-location-title {
          font-size: 12px;
        }

        .im-top-location-subtitle {
          font-size: 12px;
        }

        .im-top-menu-label {
          font-size: 14px;
        }
      }

      @media (max-width: 560px) {
  .im-stark-mobile-logo {
    left: 16px;
    top: 18px;
    width: 150px;
  }

  .im-stark-top-actions {
    left: auto;
    right: 14px;
    top: 18px;
    width: auto;
    gap: 9px;
  }

  .im-top-location,
  .im-top-menu {
display: inline-flex;
  align-items: center;
  justify-content: center;
    width: 54px;
    min-width: 54px;
    height: 54px;
    border-radius: 999px;
    padding: 0;
    gap: 0;
  }

  .im-top-location-text,
  .im-top-menu-label {
    display: none;
  }

.im-top-pill-icon-shell {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.im-top-pill-icon-shell svg {
  width: 29px;
  height: 29px;
  display: block;
}

.im-top-location .im-top-pill-icon-shell svg {
  transform: translateY(0.5px);
}
}
    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function createMobileLogo() {
    var existing = document.querySelector(".im-stark-mobile-logo");

    if (existing) {
      return existing;
    }

    var logo = document.createElement("div");
    logo.className = "im-stark-ui im-stark-mobile-logo";
    logo.innerHTML = '<img src="' + CONFIG.logoUrl + '" alt="Stark Auto Center">';
    document.body.appendChild(logo);

    return logo;
  }

  function createTopActions() {
    var existing = document.getElementById(MODULE_ID);

    if (existing) {
      return existing;
    }

    var root = document.createElement("div");
    root.id = MODULE_ID;
    root.className = "im-stark-ui im-stark-top-actions";

    root.innerHTML = ''
      + '<button type="button" class="im-btn-reset im-stark-top-pill im-top-location" data-im-action="location" aria-label="Abrir localização">'
      + '  <span class="im-top-pill-icon-shell">' + iconLocation() + '</span>'
      + '  <span class="im-top-location-text">'
      + '    <strong class="im-top-location-title">' + CONFIG.locationTitle + '</strong>'
      + '    <span class="im-top-location-subtitle">' + CONFIG.locationSubtitle + '</span>'
      + '  </span>'
      + '</button>'

      + '<button type="button" class="im-btn-reset im-stark-top-pill im-top-menu" data-im-action="menu" aria-label="Abrir menu">'
      + '  <span class="im-top-pill-icon-shell" data-im-menu-icon-shell>'
      + '    <span data-im-menu-icon>' + iconMenu() + '</span>'
      + '  </span>'
      + '  <span class="im-top-menu-label" data-im-menu-label>Menu</span>'
      + '</button>';

    document.body.appendChild(root);

    return root;
  }

  function bindEvents(root) {
    if (!root || root.getAttribute("data-im-bound") === "true") {
      return;
    }

    root.setAttribute("data-im-bound", "true");

    root.addEventListener("click", function (event) {
      var actionElement = event.target.closest("[data-im-action]");

      if (!actionElement) {
        return;
      }

      var action = actionElement.getAttribute("data-im-action");

      if (action === "location") {
        if (CONFIG.closeOtherPanelsOnLocation) {
          closeOtherPanels(CONFIG.variableLocation);
        }

        toggleVariable(CONFIG.variableLocation);
        syncState();
      }

      if (action === "menu") {
        if (CONFIG.closeOtherPanelsOnMenu) {
          closeOtherPanels(CONFIG.variableMenu);
        }

        toggleVariable(CONFIG.variableMenu);
        syncState();
      }
    });
  }

  function syncState() {
    var root = document.getElementById(MODULE_ID);

    if (!root) {
      return;
    }

    var locationButton = root.querySelector('[data-im-action="location"]');
    var menuButton = root.querySelector('[data-im-action="menu"]');
    var menuIcon = root.querySelector("[data-im-menu-icon]");
    var menuLabel = root.querySelector("[data-im-menu-label]");

    var isLocationOpen = getVariable(CONFIG.variableLocation);
    var isMenuOpen = getVariable(CONFIG.variableMenu);

    if (locationButton) {
      locationButton.classList.toggle("im-is-active", isLocationOpen);
    }

    if (menuButton) {
      menuButton.classList.toggle("im-is-active", isMenuOpen);
      menuButton.setAttribute("aria-label", isMenuOpen ? "Fechar menu" : "Abrir menu");
    }

    if (menuIcon) {
      menuIcon.innerHTML = isMenuOpen ? iconClose() : iconMenu();
    }

    if (menuLabel) {
      menuLabel.textContent = isMenuOpen ? "Fechar" : "Menu";
    }
  }

  function installVariableListeners() {
    var p = getPlayer();

    if (p && typeof p.on === "function") {
      try {
        p.on("varchanged_" + CONFIG.variableMenu, syncState);
        p.on("varchanged_" + CONFIG.variableLocation, syncState);
      } catch (error) {}
    }

    if (p && typeof p.addListener === "function") {
      try {
        p.addListener("varchanged_" + CONFIG.variableMenu, syncState);
        p.addListener("varchanged_" + CONFIG.variableLocation, syncState);
      } catch (error) {}
    }

    var lastMenu = getVariable(CONFIG.variableMenu);
    var lastLocation = getVariable(CONFIG.variableLocation);

    window.setInterval(function () {
      var currentMenu = getVariable(CONFIG.variableMenu);
      var currentLocation = getVariable(CONFIG.variableLocation);

      if (currentMenu !== lastMenu || currentLocation !== lastLocation) {
        lastMenu = currentMenu;
        lastLocation = currentLocation;
        syncState();
      }
    }, 250);
  }

  function init() {
    injectExtraStyle();
    createMobileLogo();

    var root = createTopActions();
    bindEvents(root);
    installVariableListeners();
    syncState();
  }

  init();
})();
		el = me._js_im_stark_location;
		(function () {
  "use strict";

  var MODULE_ID = "im-stark-location-modal";
  var OVERLAY_ID = "im-stark-location-overlay";
  var STYLE_ID = "im-stark-location-style";

  var CONFIG = {
    variableLocation: "vis_location",

    title: "Localização",

    addressLine1: "Rua dos Trilhos, 1462 – Alto da Mooca",
    addressLine2: "São Paulo – SP, 03168-000, Brasil",

    email: "comercial@starkautocenter.com",
    phoneLabel: "(11) 9 8509 6933",

    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua%20dos%20Trilhos%201462%20Alto%20da%20Mooca%20S%C3%A3o%20Paulo%20SP",
    whatsappUrl: "https://wa.me/5511985096933",
    mapEmbedUrl: "https://www.google.com/maps?q=Rua%20dos%20Trilhos%201462%20Alto%20da%20Mooca%20S%C3%A3o%20Paulo%20SP&output=embed"
  };

  function getPlayer() {
    if (typeof player !== "undefined" && player) {
      return player;
    }

    if (window.player) {
      return window.player;
    }

    return null;
  }

  function getVariable(name) {
    var p = getPlayer();

    if (!p || !name) {
      return false;
    }

    try {
      if (typeof p.getVariableValue === "function") {
        return !!p.getVariableValue(name);
      }
    } catch (error) {}

    return false;
  }

  function setVariable(name, value) {
    var p = getPlayer();

    if (!p || !name) {
      return;
    }

    try {
      if (typeof p.setVariableValue === "function") {
        p.setVariableValue(name, !!value);
      }
    } catch (error) {}
  }

  function iconClose() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconPin() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M12 21s7-5.12 7-11.2C19 5.48 15.87 2 12 2S5 5.48 5 9.8C5 15.88 12 21 12 21Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>'
      + '<path d="M12 12.25a2.45 2.45 0 1 0 0-4.9 2.45 2.45 0 0 0 0 4.9Z" stroke="currentColor" stroke-width="1.9"/>'
      + '</svg>';
  }

  function iconMail() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M4 6.5h16v11H4v-11Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>'
      + '<path d="m4.8 7.2 7.2 5.65 7.2-5.65" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
      + '</svg>';
  }

  function iconWhatsapp() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M8.05 19.75 4 20.9l1.18-3.92A8.1 8.1 0 1 1 8.05 19.75Z" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="M9.15 8.35c.18-.38.36-.39.53-.39h.45c.14 0 .35.05.53.41.18.36.62 1.47.67 1.58.05.11.09.24.02.38-.07.15-.11.24-.22.36-.11.13-.23.28-.33.38-.11.11-.22.23-.1.45.12.22.55.9 1.17 1.46.8.71 1.48.94 1.7 1.05.22.11.35.09.48-.05.13-.15.55-.64.7-.86.15-.22.29-.18.49-.11.2.07 1.27.6 1.49.71.22.11.36.16.42.25.05.09.05.53-.13 1.04-.18.51-1.05.98-1.47 1.01-.38.03-.86.04-1.39-.09-.32-.08-.73-.24-1.25-.47-2.2-.95-3.64-3.17-3.75-3.32-.11-.15-.9-1.2-.9-2.29 0-1.09.57-1.62.77-1.84.2-.22.44-.28.59-.28Z" fill="currentColor"/>'
      + '</svg>';
  }

  function iconExternal() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M9 5h10v10" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="M19 5 8.5 15.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
      + '<path d="M18 18.5H5.5V6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
      + '</svg>';
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
      .im-stark-location-overlay {
        position: fixed;
        z-index: var(--im-z-overlay);
        inset: 0;
        background: rgba(0, 0, 0, 0.58);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        opacity: 0;
        pointer-events: none;
        transition: opacity 320ms ease;
      }

      .im-stark-location-overlay.im-is-visible {
        opacity: 1;
        pointer-events: auto;
      }

      .im-stark-location-modal {
        position: fixed;
        z-index: var(--im-z-modal);
        left: 50%;
        top: 50%;
        width: min(760px, calc(100vw - 48px));
        max-height: calc(100dvh - 80px);
        transform: translate(-50%, -50%) scale(0.96);
        opacity: 0;
        pointer-events: none;
        border-radius: 24px;
        padding: 42px;
        color: #FFFFFF;
        overflow: auto;
        background:
          linear-gradient(145deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.018)),
          rgba(8, 12, 13, 0.90);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 28px 90px rgba(0, 0, 0, 0.48);
        backdrop-filter: blur(22px);
        -webkit-backdrop-filter: blur(22px);
        transition:
          opacity 320ms ease,
          transform 320ms ease;
      }

      .im-stark-location-modal.im-is-visible {
        opacity: 1;
        pointer-events: auto;
        transform: translate(-50%, -50%) scale(1);
      }

      .im-stark-location-close {
        position: absolute;
        top: 26px;
        right: 26px;
        width: 50px;
        height: 50px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.10);
        border: 1px solid rgba(255, 255, 255, 0.10);
        color: #FFFFFF;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition:
          background 180ms ease,
          transform 180ms ease;
      }

      .im-stark-location-close:hover {
        background: rgba(255, 255, 255, 0.16);
        transform: scale(1.03);
      }

      .im-stark-location-close svg {
        width: 25px;
        height: 25px;
        display: block;
      }

      .im-stark-location-title {
        margin: 0 62px 28px 0;
        font-size: 32px;
        line-height: 1.08;
        font-weight: 700;
        letter-spacing: -0.03em;
        color: #FFFFFF;
      }

      .im-stark-location-info {
        display: flex;
        flex-direction: column;
        gap: 18px;
        margin-bottom: 26px;
      }

      .im-stark-location-row {
        display: grid;
        grid-template-columns: 34px 1fr;
        align-items: start;
        gap: 16px;
        color: #FFFFFF;
        font-size: 18px;
        line-height: 1.34;
        font-weight: 400;
      }

      .im-stark-location-row-icon {
        width: 34px;
        height: 34px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--im-color-primary, #F04A16);
      }

      .im-stark-location-row-icon svg {
        width: 31px;
        height: 31px;
        display: block;
      }

      .im-stark-location-row-text {
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1px;
      }

      .im-stark-location-row-text span {
        display: block;
      }

      .im-stark-location-divider {
        width: 100%;
        height: 1px;
        margin: 24px 0;
        background: rgba(255, 255, 255, 0.10);
      }

      .im-stark-map-wrap {
        width: 100%;
        height: 330px;
        border-radius: 16px;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.10);
      }

      .im-stark-map-wrap iframe {
        width: 100%;
        height: 100%;
        display: block;
        border: 0;
      }

      .im-stark-location-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 18px;
        margin-top: 22px;
      }

      .im-stark-location-action {
        min-height: 64px;
        border-radius: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
        text-decoration: none;
        font-size: 16px;
        line-height: 1;
        font-weight: 600;
        color: #FFFFFF;
        transition:
          transform 180ms ease,
          filter 180ms ease,
          background 180ms ease,
          border-color 180ms ease;
      }

      .im-stark-location-action svg {
        width: 26px;
        height: 26px;
        display: block;
      }

      .im-stark-location-action-secondary {
        background: rgba(255, 255, 255, 0.055);
        border: 1px solid rgba(255, 255, 255, 0.16);
      }

      .im-stark-location-action-secondary:hover {
        background: rgba(255, 255, 255, 0.085);
        border-color: rgba(255, 255, 255, 0.26);
        transform: translateY(-1px);
      }

      .im-stark-location-action-primary {
        background:
          linear-gradient(135deg, #FF5A22 0%, var(--im-color-primary, #F04A16) 50%, #E63F0E 100%);
        border: 1px solid rgba(255, 255, 255, 0.10);
        box-shadow: 0 16px 36px rgba(240, 74, 22, 0.26);
      }

      .im-stark-location-action-primary:hover {
        filter: brightness(1.06);
        transform: translateY(-1px);
      }

      @media (max-width: 900px) {
        .im-stark-location-modal {
          width: calc(100vw - 40px);
          max-height: calc(100dvh - 48px);
          padding: 34px 28px 28px;
          border-radius: 24px;
        }

        .im-stark-location-title {
          font-size: 30px;
        }

        .im-stark-location-row {
          font-size: 17px;
        }

        .im-stark-map-wrap {
          height: 300px;
        }

        .im-stark-location-actions {
          grid-template-columns: 1fr;
          gap: 12px;
        }
      }

      @media (max-width: 560px) {
        .im-stark-location-modal {
          width: calc(100vw - 28px);
          max-height: calc(100dvh - 32px);
          padding: 30px 20px 22px;
          border-radius: 22px;
        }

        .im-stark-location-close {
          top: 18px;
          right: 18px;
          width: 44px;
          height: 44px;
        }

        .im-stark-location-close svg {
          width: 22px;
          height: 22px;
        }

        .im-stark-location-title {
          margin: 0 54px 24px 0;
          font-size: 27px;
        }

        .im-stark-location-info {
          gap: 16px;
        }

        .im-stark-location-row {
          grid-template-columns: 30px 1fr;
          gap: 13px;
          font-size: 15px;
          line-height: 1.35;
        }

        .im-stark-location-row-icon {
          width: 30px;
          height: 30px;
        }

        .im-stark-location-row-icon svg {
          width: 27px;
          height: 27px;
        }

        .im-stark-map-wrap {
          height: 260px;
          border-radius: 14px;
        }

        .im-stark-location-action {
          min-height: 58px;
          font-size: 15px;
          border-radius: 12px;
        }

        .im-stark-location-action svg {
          width: 24px;
          height: 24px;
        }
      }
    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function createOverlay() {
    var existing = document.getElementById(OVERLAY_ID);

    if (existing) {
      return existing;
    }

    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    overlay.className = "im-stark-ui im-stark-location-overlay";
    overlay.setAttribute("aria-hidden", "true");

    document.body.appendChild(overlay);

    return overlay;
  }

  function createModal() {
    var existing = document.getElementById(MODULE_ID);

    if (existing) {
      return existing;
    }

    var modal = document.createElement("div");
    modal.id = MODULE_ID;
    modal.className = "im-stark-ui im-stark-location-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = ''
      + '<button type="button" class="im-btn-reset im-stark-location-close" data-im-close-location aria-label="Fechar localização">'
      + iconClose()
      + '</button>'

      + '<h2 class="im-stark-location-title">' + CONFIG.title + '</h2>'

      + '<div class="im-stark-location-info">'
      + '  <div class="im-stark-location-row">'
      + '    <span class="im-stark-location-row-icon">' + iconPin() + '</span>'
      + '    <span class="im-stark-location-row-text">'
      + '      <span>' + CONFIG.addressLine1 + '</span>'
      + '      <span>' + CONFIG.addressLine2 + '</span>'
      + '    </span>'
      + '  </div>'

      + '  <div class="im-stark-location-row">'
      + '    <span class="im-stark-location-row-icon">' + iconMail() + '</span>'
      + '    <span class="im-stark-location-row-text">'
      + '      <span>' + CONFIG.email + '</span>'
      + '    </span>'
      + '  </div>'

      + '  <div class="im-stark-location-row">'
      + '    <span class="im-stark-location-row-icon">' + iconWhatsapp() + '</span>'
      + '    <span class="im-stark-location-row-text">'
      + '      <span>' + CONFIG.phoneLabel + '</span>'
      + '    </span>'
      + '  </div>'
      + '</div>'

      + '<div class="im-stark-location-divider"></div>'

      + '<div class="im-stark-map-wrap">'
      + '  <iframe src="' + CONFIG.mapEmbedUrl + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
      + '</div>'

      + '<div class="im-stark-location-actions">'
      + '  <a class="im-stark-location-action im-stark-location-action-secondary" href="' + CONFIG.mapsUrl + '" target="_blank" rel="noopener">'
      + iconPin()
      + '    <span>Abrir no Google Maps</span>'
      + '  </a>'
      + '  <a class="im-stark-location-action im-stark-location-action-primary" href="' + CONFIG.whatsappUrl + '" target="_blank" rel="noopener">'
      + iconWhatsapp()
      + '    <span>Falar no WhatsApp</span>'
      + '  </a>'
      + '</div>';

    document.body.appendChild(modal);

    return modal;
  }

  function openModal() {
    var overlay = document.getElementById(OVERLAY_ID);
    var modal = document.getElementById(MODULE_ID);

    if (!overlay || !modal) {
      return;
    }

    overlay.classList.add("im-is-visible");
    modal.classList.add("im-is-visible");

    overlay.setAttribute("aria-hidden", "false");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    var overlay = document.getElementById(OVERLAY_ID);
    var modal = document.getElementById(MODULE_ID);

    if (!overlay || !modal) {
      return;
    }

    overlay.classList.remove("im-is-visible");
    modal.classList.remove("im-is-visible");

    overlay.setAttribute("aria-hidden", "true");
    modal.setAttribute("aria-hidden", "true");
  }

  function syncState() {
    var isOpen = getVariable(CONFIG.variableLocation);

    if (isOpen) {
      openModal();
    } else {
      closeModal();
    }
  }

  function closeByUser() {
    setVariable(CONFIG.variableLocation, false);
    closeModal();
  }

  function bindEvents() {
    var overlay = document.getElementById(OVERLAY_ID);
    var modal = document.getElementById(MODULE_ID);

    if (overlay && overlay.getAttribute("data-im-bound") !== "true") {
      overlay.setAttribute("data-im-bound", "true");

      overlay.addEventListener("click", function () {
        closeByUser();
      });
    }

    if (modal && modal.getAttribute("data-im-bound") !== "true") {
      modal.setAttribute("data-im-bound", "true");

      modal.addEventListener("click", function (event) {
        var closeButton = event.target.closest("[data-im-close-location]");

        if (closeButton) {
          closeByUser();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && getVariable(CONFIG.variableLocation)) {
        closeByUser();
      }
    });
  }

  function installVariableListeners() {
    var p = getPlayer();

    if (p && typeof p.on === "function") {
      try {
        p.on("varchanged_" + CONFIG.variableLocation, syncState);
      } catch (error) {}
    }

    if (p && typeof p.addListener === "function") {
      try {
        p.addListener("varchanged_" + CONFIG.variableLocation, syncState);
      } catch (error) {}
    }

    var lastValue = getVariable(CONFIG.variableLocation);

    window.setInterval(function () {
      var currentValue = getVariable(CONFIG.variableLocation);

      if (currentValue !== lastValue) {
        lastValue = currentValue;
        syncState();
      }
    }, 250);
  }

  function init() {
    injectStyle();
    createOverlay();
    createModal();
    bindEvents();
    installVariableListeners();
    syncState();
  }

  init();
})();
		el = me._js_im_stark_sidebar;
		(function () {
  "use strict";

  var MODULE_ID = "im-stark-sidebar";
var OVERLAY_ID = "im-stark-sidebar-overlay";
  var STYLE_ID = "im-stark-sidebar-style";

  var CONFIG = {
    logoUrl: "assets/stark-logo-menu.png",

    variableMenu: "vis_menu",
    validTag: "VALIDO",

    whatsappUrl: "https://wa.me/5511985096933",
    whatsappBudgetUrl: "https://wa.me/5511985096933?text=Ol%C3%A1%2C%20vim%20pelo%20tour%20virtual%20360%20da%20Stark%20Auto%20Center%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua%20dos%20Trilhos%201462%20Alto%20da%20Mooca%20S%C3%A3o%20Paulo%20SP",
    instagramUrl: "https://www.instagram.com/stark_autocenter/",
    shareTitle: "Stark Auto Center",
    shareText: "Conheça a Stark Auto Center em tour virtual 360°.",

    services: [
      { title: "Alinhamento 3D", icon: "alignment" },
      { title: "Balanceamento", icon: "wheel" },
      { title: "Freios", icon: "brake" },
      { title: "Suspensão", icon: "suspension" },
      { title: "Troca de óleo", icon: "oil" },
      { title: "Injeção eletrônica", icon: "engine" }
    ],

    fallbackNodes: [
      { nodeId: "node1", title: "Vista Aérea" },
      { nodeId: "node2", title: "Fachada" },
      { nodeId: "node5", title: "Oficina" },
      { nodeId: "node10", title: "Alinhamento" },
      { nodeId: "node11", title: "Recepção" }
    ]
  };

  function getPlayer() {
    if (typeof player !== "undefined" && player) {
      return player;
    }

    if (window.player) {
      return window.player;
    }

    return null;
  }

  function getVariable(name) {
    var p = getPlayer();

    if (!p || !name) {
      return false;
    }

    try {
      if (typeof p.getVariableValue === "function") {
        return !!p.getVariableValue(name);
      }
    } catch (error) {}

    return false;
  }

  function setVariable(name, value) {
    var p = getPlayer();

    if (!p || !name) {
      return;
    }

    try {
      if (typeof p.setVariableValue === "function") {
        p.setVariableValue(name, !!value);
      }
    } catch (error) {}
  }

  function getCurrentNodeId() {
    var p = getPlayer();

    if (!p) {
      return "";
    }

    try {
      if (typeof p.getCurrentNode === "function") {
        return p.getCurrentNode() || "";
      }
    } catch (error) {}

    try {
      if (typeof p.getCurrentNodeId === "function") {
        return p.getCurrentNodeId() || "";
      }
    } catch (error) {}

    return "";
  }

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function hasValidTag(userdata) {
    if (!userdata) {
      return false;
    }

    var valid = normalizeText(CONFIG.validTag);

    var possibleValues = [
      userdata.tags,
      userdata.tag,
      userdata.categories,
      userdata.category,
      userdata.description,
      userdata.title,
      userdata.comment,
      userdata.information
    ];

    for (var i = 0; i < possibleValues.length; i++) {
      var value = possibleValues[i];

      if (!value) {
        continue;
      }

      if (Array.isArray(value)) {
        for (var j = 0; j < value.length; j++) {
          if (normalizeText(value[j]).indexOf(valid) !== -1) {
            return true;
          }
        }
      } else if (normalizeText(value).indexOf(valid) !== -1) {
        return true;
      }
    }

    return false;
  }

  function getNodeUserdata(nodeId) {
    var p = getPlayer();

    if (!p || !nodeId) {
      return {};
    }

    try {
      if (typeof p.getNodeUserdata === "function") {
        return p.getNodeUserdata(nodeId) || {};
      }
    } catch (error) {}

    return {};
  }

  function getNodeTitle(nodeId, fallbackTitle) {
    var userdata = getNodeUserdata(nodeId);

    return (
      userdata.title ||
      userdata.name ||
      userdata.description ||
      fallbackTitle ||
      nodeId
    );
  }

  function getThumbUrl(nodeId) {
    return "images/hs_preview_image_" + nodeId + ".jpg";
  }

  function getValidNodes() {
    var p = getPlayer();
    var nodes = [];

    if (p && typeof p.getNodeIds === "function") {
      try {
        var ids = p.getNodeIds() || [];

        ids.forEach(function (nodeId) {
          var userdata = getNodeUserdata(nodeId);

          if (hasValidTag(userdata)) {
            nodes.push({
              nodeId: nodeId,
              title: getNodeTitle(nodeId),
              thumbUrl: getThumbUrl(nodeId)
            });
          }
        });
      } catch (error) {}
    }

    if (!nodes.length) {
      CONFIG.fallbackNodes.forEach(function (item) {
        nodes.push({
          nodeId: item.nodeId,
          title: item.title,
          thumbUrl: getThumbUrl(item.nodeId)
        });
      });
    }

    return nodes.slice(0, 5);
  }

  function openNode(nodeId) {
    var p = getPlayer();

    if (!p || !nodeId) {
      return;
    }

    if (window.ImTourCore && typeof window.ImTourCore.openNode === "function") {
      try {
        window.ImTourCore.openNode(nodeId);
        return;
      } catch (error) {}
    }

    try {
      if (typeof p.openNext === "function") {
        p.openNext("{" + nodeId + "}", "");
        return;
      }
    } catch (error) {}

    try {
      if (typeof p.openNode === "function") {
        p.openNode(nodeId);
      }
    } catch (error) {}
  }

  function openUrl(url) {
    if (!url) {
      return;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  }

  function shareTour() {
    var url = window.location.href;

    if (navigator.share) {
      navigator.share({
        title: CONFIG.shareTitle,
        text: CONFIG.shareText,
        url: url
      }).catch(function () {});
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(function () {});
    }
  }

function iconClose() {
  return ''
    + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
    + '<path d="M7 7 17 17M17 7 7 17" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
    + '</svg>';
}

  function iconChevron() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="m9 5 7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
      + '</svg>';
  }

  function iconWhatsapp() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M8.05 19.75 4 20.9l1.18-3.92A8.1 8.1 0 1 1 8.05 19.75Z" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="M9.15 8.35c.18-.38.36-.39.53-.39h.45c.14 0 .35.05.53.41.18.36.62 1.47.67 1.58.05.11.09.24.02.38-.07.15-.11.24-.22.36-.11.13-.23.28-.33.38-.11.11-.22.23-.1.45.12.22.55.9 1.17 1.46.8.71 1.48.94 1.7 1.05.22.11.35.09.48-.05.13-.15.55-.64.7-.86.15-.22.29-.18.49-.11.2.07 1.27.6 1.49.71.22.11.36.16.42.25.05.09.05.53-.13 1.04-.18.51-1.05.98-1.47 1.01-.38.03-.86.04-1.39-.09-.32-.08-.73-.24-1.25-.47-2.2-.95-3.64-3.17-3.75-3.32-.11-.15-.9-1.2-.9-2.29 0-1.09.57-1.62.77-1.84.2-.22.44-.28.59-.28Z" fill="currentColor"/>'
      + '</svg>';
  }

  function iconPin() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M12 21s7-5.12 7-11.2C19 5.48 15.87 2 12 2S5 5.48 5 9.8C5 15.88 12 21 12 21Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>'
      + '<path d="M12 12.25a2.45 2.45 0 1 0 0-4.9 2.45 2.45 0 0 0 0 4.9Z" stroke="currentColor" stroke-width="1.9"/>'
      + '</svg>';
  }

  function iconInstagram() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" stroke-width="1.9"/>'
      + '<circle cx="12" cy="12" r="3.6" stroke="currentColor" stroke-width="1.9"/>'
      + '<circle cx="16.8" cy="7.2" r="1.05" fill="currentColor"/>'
      + '</svg>';
  }

  function iconShare() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M8.2 12.7 15.8 17M15.8 7 8.2 11.3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
      + '<circle cx="6" cy="12" r="2.6" stroke="currentColor" stroke-width="1.9"/>'
      + '<circle cx="18" cy="6" r="2.6" stroke="currentColor" stroke-width="1.9"/>'
      + '<circle cx="18" cy="18" r="2.6" stroke="currentColor" stroke-width="1.9"/>'
      + '</svg>';
  }

  function iconCalendar() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<rect x="4.5" y="5.5" width="15" height="14" rx="2.2" stroke="currentColor" stroke-width="1.9"/>'
      + '<path d="M8.2 3.7v3.2M15.8 3.7v3.2M4.8 9.2h14.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
      + '<path d="M9 13.1h6M9 16h3.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconService(type) {
    var icons = {
      alignment: ''
        + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
        + '<path d="M7 4v16M17 4v16M4 9h6M14 9h6M4 15h6M14 15h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        + '<path d="M10 6.5 12 4.5l2 2M10 17.5l2 2 2-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
        + '</svg>',

      wheel: ''
        + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
        + '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.8"/>'
        + '<circle cx="12" cy="12" r="2" stroke="currentColor" stroke-width="1.8"/>'
        + '<path d="M12 4v6M12 14v6M4 12h6M14 12h6M6.4 6.4l4.2 4.2M13.4 13.4l4.2 4.2M17.6 6.4l-4.2 4.2M10.6 13.4l-4.2 4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
        + '</svg>',

      brake: ''
        + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
        + '<path d="M7.5 5.5a8 8 0 0 0 0 13M16.5 5.5a8 8 0 0 1 0 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        + '<path d="M9 7.2a5.7 5.7 0 0 0 0 9.6M15 7.2a5.7 5.7 0 0 1 0 9.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        + '<circle cx="12" cy="12" r="2" stroke="currentColor" stroke-width="1.8"/>'
        + '</svg>',

      suspension: ''
        + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
        + '<path d="M7 4h10M7 20h10M12 5v2M12 17v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        + '<path d="M10 7.2c4 0 4 2.2 0 2.2s-4 2.2 0 2.2 4 2.2 0 2.2-4 2.2 0 2.2h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        + '</svg>',

      oil: ''
        + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
        + '<path d="M5 13.5h8.5l4.2 3.2h1.8v-4.4l-2.9-2.4h-3.1l-1.6-2.4H8.2v2.4H5v3.6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
        + '<path d="M18.8 18.2s1.8 1.7 1.8 3a1.8 1.8 0 0 1-3.6 0c0-1.3 1.8-3 1.8-3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
        + '</svg>',

      engine: ''
        + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
        + '<path d="M8 8h7.5l2.5 2.5v5.7h-3l-1.5 2.3H8.2L6.5 16H4v-5.2h2.5L8 8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
        + '<path d="M9 5h5M11.5 5v3M18 12h2M4 13H2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        + '</svg>'
    };

    return icons[type] || icons.alignment;
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
      @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;550;600;650;700&display=swap");

      #im-stark-sidebar,
      #im-stark-sidebar *,
      #im-stark-sidebar *::before,
      #im-stark-sidebar *::after {
        box-sizing: border-box;
        font-family: "Inter", Arial, Helvetica, sans-serif;
      }

#im-stark-sidebar-overlay {
  position: fixed;
  z-index: 100010;
  inset: 0;
  background: rgba(0, 0, 0, 0.62);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 280ms ease;
}

#im-stark-sidebar-overlay.im-is-visible {
  opacity: 1;
  pointer-events: auto;
}

body.im-stark-menu-open #im-stark-top-actions {
  opacity: 0 !important;
  pointer-events: none !important;
  transform: translateY(-8px) !important;
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

#im-stark-sidebar .im-stark-sidebar-close {
  position: absolute;
  z-index: 5;
  top: 18px;
  right: 18px;
  width: 38px;
  height: 38px;
  border-radius: 999px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  color: #FFFFFF;
  background:
    linear-gradient(180deg, rgba(28, 31, 33, 0.96), rgba(12, 14, 15, 0.92));
  border: 1px solid rgba(240, 74, 22, 0.42);
  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.38),
    0 0 0 1px rgba(240, 74, 22, 0.08);

  cursor: pointer;
  transition:
    transform 180ms ease,
    filter 180ms ease,
    border-color 180ms ease;
}

#im-stark-sidebar .im-stark-sidebar-close:hover {
  transform: scale(1.03);
  filter: brightness(1.08);
  border-color: rgba(240, 74, 22, 0.62);
}

#im-stark-sidebar .im-stark-sidebar-close svg {
  width: 27px;
  height: 27px;
  display: block;
}

      #im-stark-sidebar {
        --im-sidebar-width: 365px;
        --im-sidebar-left: 24px;
        --im-sidebar-top: 18px;
        --im-sidebar-bottom: 24px;
        --im-sidebar-padding-x: 20px;
        --im-sidebar-padding-y: 20px;
        --im-sidebar-radius: 26px;

        --im-logo-width: 225px;
        --im-logo-margin-bottom: 28px;

        --im-color-primary: #F04A16;
        --im-color-primary-hover: #FF5A22;
        --im-text-main: #FFFFFF;
        --im-text-soft: rgba(255, 255, 255, 0.78);
        --im-text-muted: rgba(255, 255, 255, 0.56);

        --im-panel-bg: #0C1012;
        --im-panel-border: rgba(255, 255, 255, 0.14);

        --im-card-bg: #171B1D;
        --im-card-border: rgba(255, 255, 255, 0.14);
        --im-card-radius: 10px;

        --im-service-height: 65px;
        --im-service-gap: 9px;
        --im-service-icon-size: 28px;
        --im-service-font-size: 12px;
        --im-service-font-weight: 500;

        --im-env-section-bottom-gap: 18px;
        --im-env-list-max-height: 290px;
        --im-env-height: 56px;
        --im-env-thumb-width: 68px;
        --im-env-thumb-height: 42px;
        --im-env-font-size: 12px;
        --im-env-font-weight: 500;
        --im-env-text-padding-left: 8px;
        --im-env-scrollbar-width: 4px;

        --im-quick-height: 51px;
        --im-quick-icon-size: 26px;
        --im-quick-font-size: 11px;

        --im-budget-height: 50px;
        --im-budget-font-size: 14px;
        --im-budget-radius: 10px;

        position: fixed;
        z-index: 100020;
        left: var(--im-sidebar-left);
        top: var(--im-sidebar-top);
        bottom: var(--im-sidebar-bottom);
        width: var(--im-sidebar-width);
        padding: var(--im-sidebar-padding-y) var(--im-sidebar-padding-x);
        border-radius: var(--im-sidebar-radius);
        color: var(--im-text-main);
        background:
          linear-gradient(145deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012)),
          var(--im-panel-bg);
        border: 1px solid var(--im-panel-border);
        box-shadow: 0 28px 90px rgba(0, 0, 0, 0.46);
        backdrop-filter: blur(22px);
        -webkit-backdrop-filter: blur(22px);
        overflow: hidden;
       display: block;
       opacity: 0;
       pointer-events: none;
       transform: translateX(-22px) scale(0.985);
       transition:
       opacity 320ms ease,
       transform 320ms ease;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-rendering: geometricPrecision;
      }

#im-stark-sidebar.im-is-visible {
  opacity: 1;
  pointer-events: auto;
  transform: translateX(0) scale(1);
}

      #im-stark-sidebar button {
        appearance: none;
        -webkit-appearance: none;
        border: 0;
        outline: 0;
        background: transparent;
        color: inherit;
        padding: 0;
        margin: 0;
        cursor: pointer;
        font-family: "Inter", Arial, Helvetica, sans-serif;
        -webkit-tap-highlight-color: transparent;
      }

      #im-stark-sidebar svg,
      #im-stark-sidebar img {
        display: block;
      }

      #im-stark-sidebar .im-stark-sidebar-scroll {
        width: 100%;
        height: 100%;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        min-height: 0;
      }

      #im-stark-sidebar .im-stark-logo {
        width: 100%;
        max-width: var(--im-logo-width);
        height: auto;
        object-fit: contain;
        margin: 0 auto var(--im-logo-margin-bottom);
        flex: 0 0 auto;
      }

#im-stark-sidebar .im-section-title {
  margin: 0 0 12px;
  color: var(--im-text-main);
  font-size: 12px;
  line-height: 1;
  font-weight: var(--im-section-title-font-weight);
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

      #im-stark-sidebar .im-services-section {
        flex: 0 0 auto;
      }

      #im-stark-sidebar .im-services-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: var(--im-service-gap);
        margin-bottom: 24px;
      }

      #im-stark-sidebar .im-service-card {
        min-height: var(--im-service-height);
        border-radius: var(--im-card-radius);
        padding: 7px 9px;
        background: var(--im-card-bg);
        border: 1px solid var(--im-card-border);
        color: var(--im-text-main);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        text-align: center;
        transition:
          background 180ms ease,
          border-color 180ms ease,
          transform 180ms ease;
      }

      #im-stark-sidebar .im-service-card:hover {
        background:
          linear-gradient(145deg, rgba(240, 74, 22, 0.12), rgba(255, 255, 255, 0.018)),
          rgba(14, 19, 20, 0.82);
        border-color: rgba(240, 74, 22, 0.36);
        transform: translateY(-1px);
      }

      #im-stark-sidebar .im-service-card svg {
        width: var(--im-service-icon-size);
        height: var(--im-service-icon-size);
        color: var(--im-color-primary);
        stroke: currentColor;
        flex: 0 0 auto;
      }

      #im-stark-sidebar .im-service-card span {
        display: block;
        color: rgba(255, 255, 255, 0.92);
        font-size: var(--im-service-font-size);
        line-height: 1.12;
        font-weight: var(--im-service-font-weight);
      }

      #im-stark-sidebar .im-env-section {
        min-height: 0;
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        margin-bottom: var(--im-env-section-bottom-gap);
      }

     #im-stark-sidebar .im-section-title-row,
#im-stark-sidebar .im-env-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  flex: 0 0 auto;
}

#im-stark-sidebar .im-section-title-row .im-section-title,
#im-stark-sidebar .im-env-title-row .im-section-title {
  margin: 0;
  flex: 0 0 auto;
}

#im-stark-sidebar .im-section-title-line,
#im-stark-sidebar .im-env-title-line {
  height: 1px;
  flex: 1 1 auto;
  background: rgba(255, 255, 255, 0.12);
}

      #im-stark-sidebar .im-env-list {
        min-height: 0;
        max-height: var(--im-env-list-max-height);
        overflow-y: auto;
        overflow-x: hidden;
        display: flex;
        flex-direction: column;
        border-top: 1px solid rgba(255, 255, 255, 0.10);
        margin-bottom: 0;
        padding-right: 6px;
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.26) transparent;
      }

      #im-stark-sidebar .im-env-list::-webkit-scrollbar {
        width: var(--im-env-scrollbar-width);
      }

      #im-stark-sidebar .im-env-list::-webkit-scrollbar-track {
        background: transparent;
      }

      #im-stark-sidebar .im-env-list::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.24);
        border-radius: 999px;
      }

      #im-stark-sidebar .im-env-list::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 255, 255, 0.36);
      }

      #im-stark-sidebar .im-env-item {
        min-height: var(--im-env-height);
        width: 100%;
        flex: 0 0 auto;
        display: grid;
        grid-template-columns: calc(var(--im-env-thumb-width) + 6px) 1fr 20px;
        align-items: center;
        gap: 13px;
        color: var(--im-text-main);
        border-bottom: 1px solid rgba(255, 255, 255, 0.10);
        text-decoration: none;
        transition:
          background 180ms ease,
          color 180ms ease;
      }

      #im-stark-sidebar .im-env-item:hover {
        background: rgba(240, 74, 22, 0.08);
      }

      #im-stark-sidebar .im-env-item.im-is-active {
        background: rgba(240, 74, 22, 0.12);
      }

      #im-stark-sidebar .im-env-thumb {
        width: var(--im-env-thumb-width);
        height: var(--im-env-thumb-height);
        border-radius: 8px;
        object-fit: cover;
        border: 1px solid rgba(255, 255, 255, 0.14);
        overflow: hidden;
        align-self: center;
      }

      #im-stark-sidebar .im-env-item.im-is-active .im-env-thumb {
        border-color: rgba(240, 74, 22, 0.64);
      }

      #im-stark-sidebar .im-env-name {
        min-width: 0;
        color: var(--im-text-main);
        font-size: var(--im-env-font-size);
        line-height: 1.12;
        font-weight: var(--im-env-font-weight);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        text-align: left;
        padding-left: var(--im-env-text-padding-left);
      }

      #im-stark-sidebar .im-env-arrow {
        width: 19px;
        height: 19px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.88);
      }

      #im-stark-sidebar .im-env-arrow svg {
        width: 19px;
        height: 19px;
      }

      #im-stark-sidebar .im-quick-actions {
        flex: 0 0 auto;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 0;
        margin-top: 6px;
        margin-bottom: 22px;
      }

      #im-stark-sidebar .im-quick-action {
        min-height: var(--im-quick-height);
        color: var(--im-text-soft);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 7px;
        text-decoration: none;
        border-right: 1px solid rgba(255, 255, 255, 0.10);
        transition:
          color 180ms ease,
          transform 180ms ease;
      }

      #im-stark-sidebar .im-quick-action:last-child {
        border-right: 0;
      }

      #im-stark-sidebar .im-quick-action:hover {
        color: #FFFFFF;
        transform: translateY(-1px);
      }

      #im-stark-sidebar .im-quick-action svg {
        width: var(--im-quick-icon-size);
        height: var(--im-quick-icon-size);
        stroke-width: 1.9;
      }

      #im-stark-sidebar .im-quick-action span {
        display: block;
        font-size: var(--im-quick-font-size);
        line-height: 1;
        font-weight: 400;
      }

      #im-stark-sidebar .im-stark-sidebar-budget {
        flex: 0 0 auto;
        width: 100%;
        height: var(--im-budget-height);
        min-height: var(--im-budget-height);
        border-radius: var(--im-budget-radius);
        border: 1px solid rgba(255, 255, 255, 0.10);
        background:
          linear-gradient(135deg, #FF5A22 0%, var(--im-color-primary) 48%, #E63F0E 100%);
        color: #FFFFFF;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 0 20px;
        font-size: var(--im-budget-font-size);
        font-weight: 650;
        letter-spacing: -0.01em;
        box-shadow: 0 16px 36px rgba(240, 74, 22, 0.28);
        transition:
          transform 180ms ease,
          filter 180ms ease,
          box-shadow 180ms ease;
      }

      #im-stark-sidebar .im-stark-sidebar-budget:hover {
        transform: translateY(-1px);
        filter: brightness(1.06);
        box-shadow: 0 20px 46px rgba(240, 74, 22, 0.34);
      }

      #im-stark-sidebar .im-stark-sidebar-budget-left {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 13px;
        min-width: 0;
      }

      #im-stark-sidebar .im-stark-sidebar-budget-left span {
        display: block;
        white-space: nowrap;
      }

      #im-stark-sidebar .im-stark-sidebar-budget svg {
        width: 23px;
        height: 23px;
        flex: 0 0 auto;
      }

      #im-stark-sidebar .im-stark-sidebar-budget-arrow {
        width: 20px;
        height: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
      }

      #im-stark-sidebar .im-stark-sidebar-budget-arrow svg {
        width: 20px;
        height: 20px;
      }

@media (max-width: 900px) {
  #im-stark-sidebar {
    --im-sidebar-width: calc(100vw - 30px);
    --im-sidebar-left: 15px;
    --im-sidebar-top: 15px;
    --im-sidebar-bottom: 15px;
    --im-sidebar-padding-x: 28px;
    --im-sidebar-padding-y: 24px;
    --im-sidebar-radius: 24px;

    --im-logo-width: 250px;
    --im-logo-margin-bottom: 30px;

    --im-service-height: 72px;
    --im-service-gap: 10px;
    --im-service-icon-size: 30px;
    --im-service-font-size: 15px;
    --im-service-font-weight: 550;

    --im-env-list-max-height: calc(100dvh - 360px);
    --im-env-height: 68px;
    --im-env-thumb-width: 96px;
    --im-env-thumb-height: 58px;
    --im-env-font-size: 16px;
    --im-env-font-weight: 500;
    --im-env-text-padding-left: 8px;

    --im-quick-height: 62px;
    --im-quick-icon-size: 28px;
    --im-quick-font-size: 12px;

    --im-budget-height: 58px;
    --im-budget-font-size: 16px;

    left: var(--im-sidebar-left);
    top: var(--im-sidebar-top);
    bottom: var(--im-sidebar-bottom);
    width: var(--im-sidebar-width);
    height: auto;

    opacity: 0;
    pointer-events: none;
    transform: translateX(-18px) scale(0.985);

    background:
      linear-gradient(145deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012)),
      rgba(5, 8, 9, 0.94);
  }

#im-stark-sidebar .im-services-section {
  display: none;
}

  #im-stark-sidebar.im-is-visible {
    opacity: 1;
    pointer-events: auto;
    transform: translateX(0) scale(1);
  }

  #im-stark-sidebar .im-stark-sidebar-scroll {
    overflow: hidden;
    padding-right: 0;
  }

  #im-stark-sidebar .im-stark-logo {
    margin-left: auto;
    margin-right: auto;
  }

  #im-stark-sidebar .im-services-grid {
    gap: var(--im-service-gap);
    margin-bottom: 28px;
  }

  #im-stark-sidebar .im-service-card {
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 8px 10px;
  }

  #im-stark-sidebar .im-service-card span {
    text-align: center;
    white-space: normal;
  }

  #im-stark-sidebar .im-env-list {
    border-top: 0;
    padding-right: 8px;
  }

  #im-stark-sidebar .im-env-item {
    grid-template-columns: var(--im-env-thumb-width) 1fr 24px;
    gap: 12px;
    border: 1px solid rgba(255, 255, 255, 0.10);
    border-radius: 12px;
    margin-bottom: 6px;
    padding: 0 14px 0 0;
    background: rgba(255, 255, 255, 0.025);
  }

  #im-stark-sidebar .im-env-item.im-is-active {
    background: rgba(240, 74, 22, 0.16);
  }

  #im-stark-sidebar .im-quick-actions {
    margin-top: 8px;
    margin-bottom: 18px;
  }

  #im-stark-sidebar .im-quick-action {
    min-height: var(--im-quick-height);
  }

  #im-stark-sidebar .im-stark-sidebar-budget {
    justify-content: center;
    gap: 22px;
  }

  #im-stark-sidebar .im-stark-sidebar-budget svg {
    width: 25px;
    height: 25px;
  }
}

@media (max-width: 560px) {
  #im-stark-sidebar {
    --im-sidebar-width: calc(100vw - 30px);
    --im-sidebar-left: 15px;
    --im-sidebar-top: 15px;
    --im-sidebar-bottom: 15px;
    --im-sidebar-padding-x: 22px;
    --im-sidebar-padding-y: 22px;
    --im-sidebar-radius: 22px;

    --im-logo-width: 200px;
    --im-logo-margin-bottom: 28px;

    --im-service-height: 72px;
    --im-service-gap: 10px;
    --im-service-icon-size: 28px;
    --im-service-font-size: 13px;
    --im-service-font-weight: 550;

    --im-env-list-max-height: calc(100dvh - 335px);
    --im-env-height: 60px;
    --im-env-thumb-width: 88px;
    --im-env-thumb-height: 52px;
    --im-env-font-size: 13px;
    --im-env-text-padding-left: 6px;

    --im-quick-height: 58px;
    --im-quick-icon-size: 26px;
    --im-quick-font-size: 11px;

    --im-budget-height: 54px;
    --im-budget-font-size: 15px;
  }

  #im-stark-sidebar .im-services-grid {
    margin-bottom: 24px;
  }

  #im-stark-sidebar .im-service-card {
    gap: 10px;
  }

  #im-stark-sidebar .im-env-item {
    grid-template-columns: var(--im-env-thumb-width) 1fr 22px;
    gap: 6px;
  }

  #im-stark-sidebar .im-stark-sidebar-budget {
    gap: 16px;
  }

  #im-stark-sidebar .im-stark-sidebar-budget svg {
    width: 23px;
    height: 23px;
  }
}
    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function renderServices() {
    return CONFIG.services.map(function (service) {
      return ''
        + '<button type="button" class="im-service-card" data-im-service="' + service.title + '">'
        + iconService(service.icon)
        + '<span>' + service.title + '</span>'
        + '</button>';
    }).join("");
  }

  function renderNodes() {
    var nodes = getValidNodes();

    return nodes.map(function (node) {
      return ''
        + '<button type="button" class="im-env-item" data-im-node-id="' + node.nodeId + '">'
        + '<img class="im-env-thumb" src="' + node.thumbUrl + '" alt="' + node.title + '" loading="lazy">'
        + '<span class="im-env-name">' + node.title + '</span>'
        + '<span class="im-env-arrow">' + iconChevron() + '</span>'
        + '</button>';
    }).join("");
  }

function createOverlay() {
  var existing = document.getElementById(OVERLAY_ID);

  if (existing) {
    return existing;
  }

  var overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  overlay.setAttribute("aria-hidden", "true");

  document.body.appendChild(overlay);

  return overlay;
}

  function createSidebar() {
    var existing = document.getElementById(MODULE_ID);

    if (existing) {
      return existing;
    }

    var sidebar = document.createElement("aside");
    sidebar.id = MODULE_ID;
    sidebar.className = "im-stark-ui";
    sidebar.setAttribute("aria-label", "Menu Stark Auto Center");

  sidebar.innerHTML = ''
  + '<button type="button" class="im-stark-sidebar-close" data-im-sidebar-close aria-label="Fechar menu">'
  + iconClose()
  + '</button>'
  + '<div class="im-stark-sidebar-scroll">'
  + '  <img class="im-stark-logo" src="' + CONFIG.logoUrl + '" alt="Stark Auto Center">'
     + '  <section class="im-services-section">'
+ '    <div class="im-section-title-row">'
+ '      <h2 class="im-section-title">Serviços</h2>'
+ '      <span class="im-section-title-line"></span>'
+ '    </div>'
+ '    <div class="im-services-grid">'
      + renderServices()
      + '    </div>'
      + '  </section>'

      + '  <section class="im-env-section">'
      + '    <div class="im-env-title-row">'
      + '      <h2 class="im-section-title">Ambientes</h2>'
      + '      <span class="im-env-title-line"></span>'
      + '    </div>'
      + '    <div class="im-env-list" data-im-env-list>'
      + renderNodes()
      + '    </div>'
      + '  </section>'

      + '  <nav class="im-quick-actions" aria-label="Ações rápidas">'
      + '    <button type="button" class="im-quick-action" data-im-quick-action="whatsapp">'
      + iconWhatsapp()
      + '      <span>WhatsApp</span>'
      + '    </button>'
      + '    <button type="button" class="im-quick-action" data-im-quick-action="maps">'
      + iconPin()
      + '      <span>Como chegar</span>'
      + '    </button>'
      + '    <button type="button" class="im-quick-action" data-im-quick-action="instagram">'
      + iconInstagram()
      + '      <span>Instagram</span>'
      + '    </button>'
      + '    <button type="button" class="im-quick-action" data-im-quick-action="share">'
      + iconShare()
      + '      <span>Compartilhar</span>'
      + '    </button>'
      + '  </nav>'

      + '  <button type="button" class="im-stark-sidebar-budget" data-im-budget>'
      + '    <span class="im-stark-sidebar-budget-left">'
      + iconCalendar()
      + '      <span>Solicitar orçamento</span>'
      + '    </span>'
      + '    <span class="im-stark-sidebar-budget-arrow">' + iconChevron() + '</span>'
      + '  </button>'
      + '</div>';

    document.body.appendChild(sidebar);

    return sidebar;
  }

  function refreshNodeList() {
    var list = document.querySelector("#" + MODULE_ID + " [data-im-env-list]");

    if (!list) {
      return;
    }

    list.innerHTML = renderNodes();
    syncActiveNode();
  }

  function syncActiveNode() {
    var sidebar = document.getElementById(MODULE_ID);

    if (!sidebar) {
      return;
    }

    var currentNodeId = getCurrentNodeId();
    var items = sidebar.querySelectorAll("[data-im-node-id]");

    items.forEach(function (item) {
      var nodeId = item.getAttribute("data-im-node-id");
      item.classList.toggle("im-is-active", nodeId === currentNodeId);
    });
  }

function syncMenuState() {
  var sidebar = document.getElementById(MODULE_ID);
  var overlay = document.getElementById(OVERLAY_ID);

  if (!sidebar) {
    return;
  }

  var isMenuOpen = getVariable(CONFIG.variableMenu);

  sidebar.classList.toggle("im-is-visible", isMenuOpen);
  document.body.classList.toggle("im-stark-menu-open", isMenuOpen);

  if (overlay) {
    overlay.classList.toggle("im-is-visible", isMenuOpen);
    overlay.setAttribute("aria-hidden", isMenuOpen ? "false" : "true");
  }
}

  function handleQuickAction(action) {
    if (action === "whatsapp") {
      openUrl(CONFIG.whatsappUrl);
      return;
    }

    if (action === "maps") {
      openUrl(CONFIG.mapsUrl);
      return;
    }

    if (action === "instagram") {
      openUrl(CONFIG.instagramUrl);
      return;
    }

    if (action === "share") {
      shareTour();
    }
  }

  function bindEvents(sidebar) {
    if (!sidebar || sidebar.getAttribute("data-im-bound") === "true") {
      return;
    }

var overlay = document.getElementById(OVERLAY_ID);

if (overlay && overlay.getAttribute("data-im-bound") !== "true") {
  overlay.setAttribute("data-im-bound", "true");

  overlay.addEventListener("click", function () {
    setVariable(CONFIG.variableMenu, false);
    syncMenuState();
  });
}

    sidebar.setAttribute("data-im-bound", "true");

    sidebar.addEventListener("click", function (event) {
var closeButton = event.target.closest("[data-im-sidebar-close]");
var nodeButton = event.target.closest("[data-im-node-id]");
var quickButton = event.target.closest("[data-im-quick-action]");
var budgetButton = event.target.closest("[data-im-budget]");

if (closeButton) {
  setVariable(CONFIG.variableMenu, false);
  syncMenuState();
  return;
}

      if (nodeButton) {
        var nodeId = nodeButton.getAttribute("data-im-node-id");

        openNode(nodeId);
        setVariable(CONFIG.variableMenu, false);
        syncMenuState();

        return;
      }

      if (quickButton) {
        handleQuickAction(quickButton.getAttribute("data-im-quick-action"));
        return;
      }

      if (budgetButton) {
        openUrl(CONFIG.whatsappBudgetUrl);
      }
    });
  }

  function installListeners() {
    var p = getPlayer();

    if (p && typeof p.on === "function") {
      try {
        p.on("varchanged_" + CONFIG.variableMenu, syncMenuState);
        p.on("changenode", syncActiveNode);
      } catch (error) {}
    }

    if (p && typeof p.addListener === "function") {
      try {
        p.addListener("varchanged_" + CONFIG.variableMenu, syncMenuState);
        p.addListener("changenode", syncActiveNode);
      } catch (error) {}
    }

    var lastMenu = getVariable(CONFIG.variableMenu);
    var lastNode = getCurrentNodeId();

    window.setInterval(function () {
      var currentMenu = getVariable(CONFIG.variableMenu);
      var currentNode = getCurrentNodeId();

      if (currentMenu !== lastMenu) {
        lastMenu = currentMenu;
        syncMenuState();
      }

      if (currentNode !== lastNode) {
        lastNode = currentNode;
        syncActiveNode();
      }
    }, 250);
  }

  function init() {
  injectStyle();
  createOverlay();

  var sidebar = createSidebar();

  bindEvents(sidebar);
  installListeners();

    window.setTimeout(function () {
      refreshNodeList();
      syncMenuState();
      syncActiveNode();
    }, 500);

    window.setTimeout(function () {
      refreshNodeList();
      syncMenuState();
      syncActiveNode();
    }, 1500);
  }

  init();
})();
		el = me._js_im_stark_hotspots;
		(function () {
  "use strict";

  var STYLE_ID = "im-stark-hotspots-style";

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
      .im-stark-hotspot,
      .im-stark-hotspot *,
      .im-stark-hotspot *::before,
      .im-stark-hotspot *::after {
        box-sizing: border-box;
      }

      .im-stark-hotspot {
        --im-hotspot-size: 50px;
        --im-hotspot-core-size: 18px;

        --im-hotspot-color: #F04A16;
        --im-hotspot-color-dark: #C9360E;
        --im-hotspot-color-light: #FF6A2A;
        --im-hotspot-color-soft: rgba(240, 74, 22, 0.24);
        --im-hotspot-color-pulse: rgba(240, 74, 22, 0.46);
        --im-hotspot-border: rgba(255, 255, 255, 0.86);
        --im-hotspot-shadow: rgba(240, 74, 22, 0.38);

        --im-tooltip-bg: rgba(7, 10, 11, 0.92);
        --im-tooltip-border: rgba(255, 255, 255, 0.14);
        --im-tooltip-font-size: 12px;
        --im-tooltip-font-weight: 650;
        --im-tooltip-padding-y: 8px;
        --im-tooltip-padding-x: 14px;
        --im-tooltip-radius: 999px;
        --im-tooltip-bottom: calc(100% + 14px);

        position: relative;
        width: var(--im-hotspot-size);
        height: var(--im-hotspot-size);
        border-radius: 999px;

        display: inline-flex;
        align-items: center;
        justify-content: center;

        cursor: pointer;
        pointer-events: auto;
        overflow: visible;

        transform: translateZ(0);
        transition:
          transform 220ms ease,
          filter 220ms ease;
      }

      .im-stark-hotspot:hover {
        transform: translateZ(0);
        filter: brightness(1.06);
      }

      .im-stark-hotspot::before,
      .im-stark-hotspot::after {
        content: "";
        position: absolute;
        left: 50%;
        top: 50%;

        width: var(--im-hotspot-size);
        height: var(--im-hotspot-size);
        border-radius: 999px;

        border: 2px solid var(--im-hotspot-color-pulse);
        background: rgba(240, 74, 22, 0.08);

        pointer-events: none;
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.86);
        animation: imStarkHotspotRingPulse 2.2s ease-out infinite;
      }

      .im-stark-hotspot::after {
        animation-delay: 0.75s;
      }

      .im-stark-hotspot-shell {
        position: relative;
        z-index: 2;

        width: var(--im-hotspot-size);
        height: var(--im-hotspot-size);
        border-radius: 999px;

        display: inline-flex;
        align-items: center;
        justify-content: center;

        background:
          radial-gradient(circle at 34% 28%, rgba(255, 255, 255, 0.30), rgba(255, 255, 255, 0.04) 36%, transparent 54%),
          linear-gradient(145deg, var(--im-hotspot-color-light), var(--im-hotspot-color) 52%, var(--im-hotspot-color-dark));

        border: 2px solid var(--im-hotspot-border);
        box-shadow:
          0 0 0 8px var(--im-hotspot-color-soft),
          0 16px 38px var(--im-hotspot-shadow);

        transform: scale(1);
        animation: imStarkHotspotButtonPulse 2.2s ease-in-out infinite;
      }

      .im-stark-hotspot:hover .im-stark-hotspot-shell {
        animation-play-state: paused;
        transform: scale(1.08);
      }

      .im-stark-hotspot-core {
        width: var(--im-hotspot-core-size);
        height: var(--im-hotspot-core-size);
        border-radius: 999px;

        display: block;

        background: #FFFFFF;
        box-shadow:
          0 0 0 6px rgba(255, 255, 255, 0.16),
          inset 0 1px 0 rgba(255, 255, 255, 0.75);
      }

      .im-stark-hotspot-icon {
        position: relative;
        z-index: 3;

        width: 25px;
        height: 25px;

        color: #FFFFFF;

        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .im-stark-hotspot-icon svg {
        width: 100%;
        height: 100%;
        display: block;
      }

      .im-stark-hotspot-label {
        position: absolute !important;
        z-index: 20;

        left: 50% !important;
        bottom: var(--im-tooltip-bottom) !important;
        transform: translateX(-50%) translateY(6px) !important;

        width: auto !important;
        min-width: 0 !important;
        max-width: none !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;

        padding: var(--im-tooltip-padding-y) var(--im-tooltip-padding-x) !important;
        margin: 0 !important;

        border-radius: var(--im-tooltip-radius) !important;
        border: 1px solid var(--im-tooltip-border) !important;

        color: #FFFFFF !important;
        background:
          linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.018)),
          var(--im-tooltip-bg) !important;

        box-shadow: 0 14px 30px rgba(0, 0, 0, 0.34) !important;
        text-shadow: none !important;

        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);

        font-family: "Inter", Arial, Helvetica, sans-serif !important;
        font-size: var(--im-tooltip-font-size) !important;
        line-height: 1 !important;
        font-weight: var(--im-tooltip-font-weight) !important;
        text-align: center !important;
        white-space: nowrap !important;

        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;

        overflow: visible !important;
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;

        opacity: 0;
        pointer-events: none;

        transition:
          opacity 220ms ease,
          transform 220ms ease;
      }

      .im-stark-hotspot-label::-webkit-scrollbar {
        width: 0 !important;
        height: 0 !important;
        display: none !important;
      }

      .im-stark-hotspot-label > *,
      .im-stark-hotspot-label div,
      .im-stark-hotspot-label span,
      .im-stark-hotspot-label p {
        position: static !important;

        width: auto !important;
        min-width: 0 !important;
        max-width: none !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;

        margin: 0 !important;
        padding: 0 !important;

        color: #FFFFFF !important;
        background: transparent !important;
        border: 0 !important;
        outline: 0 !important;
        box-shadow: none !important;
        text-shadow: none !important;

        font-family: "Inter", Arial, Helvetica, sans-serif !important;
        font-size: var(--im-tooltip-font-size) !important;
        line-height: 1 !important;
        font-weight: var(--im-tooltip-font-weight) !important;
        text-align: center !important;
        white-space: nowrap !important;

        display: inline !important;
        overflow: visible !important;
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;
      }

      .im-stark-hotspot-label > *::-webkit-scrollbar,
      .im-stark-hotspot-label div::-webkit-scrollbar,
      .im-stark-hotspot-label span::-webkit-scrollbar,
      .im-stark-hotspot-label p::-webkit-scrollbar {
        width: 0 !important;
        height: 0 !important;
        display: none !important;
      }

      .im-stark-hotspot-label::after {
        content: "";
        position: absolute;

        left: 50%;
        top: 100%;

        width: 0;
        height: 0;

        transform: translateX(-50%);

        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top: 7px solid var(--im-tooltip-bg);

        background: transparent;
        box-shadow: none;
        filter: none;
      }

      .im-stark-hotspot:hover .im-stark-hotspot-label {
        opacity: 1;
        transform: translateX(-50%) translateY(0) !important;
      }

      @keyframes imStarkHotspotRingPulse {
        0% {
          transform: translate(-50%, -50%) scale(0.82);
          opacity: 0;
        }

        18% {
          opacity: 0.72;
        }

        70% {
          opacity: 0.18;
        }

        100% {
          transform: translate(-50%, -50%) scale(1.68);
          opacity: 0;
        }
      }

      @keyframes imStarkHotspotButtonPulse {
        0%,
        100% {
          transform: scale(1);
          filter: brightness(1);
        }

        50% {
          transform: scale(1.045);
          filter: brightness(1.06);
        }
      }

      @media (max-width: 900px) {
        .im-stark-hotspot {
          --im-hotspot-size: 54px;
          --im-hotspot-core-size: 16px;
        }

        .im-stark-hotspot-label {
          display: none !important;
        }
      }

      @media (max-width: 560px) {
        .im-stark-hotspot {
          --im-hotspot-size: 40px  !important;
          --im-hotspot-core-size: 10px  !important;
        }

        .im-stark-hotspot-shell {
          box-shadow:
            0 0 0 7px var(--im-hotspot-color-soft),
            0 14px 34px var(--im-hotspot-shadow);
        }
      }
    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function init() {
    injectStyle();
  }

  init();
})();
		el = me._js_im_stark_access_hotspots;
		(function () {
  "use strict";

  var STYLE_ID = "im-stark-ref-hotspots-style";

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
      .im-ref-root,
      .im-ref-root *,
      .im-ref-root *::before,
      .im-ref-root *::after {
        box-sizing: border-box;
        font-family: "Inter", Arial, Helvetica, sans-serif !important;
      }

      .im-ref-root {
        overflow: visible !important;
      }

      .im-ref-icon {
        font-family: "Segoe UI Symbol", "Apple Symbols", Arial, sans-serif !important;
        background:
          linear-gradient(145deg, #FF6530 0%, #F04A16 52%, #D83A0B 100%) !important;

        border: 2px solid rgba(255, 255, 255, 0.95) !important;
        border-radius: 999px !important;

        box-shadow:
          0 0 0 1px rgba(240, 74, 22, 0.18),
          0 8px 20px rgba(240, 74, 22, 0.26) !important;

        color: #FFFFFF !important;

        display: flex !important;
        align-items: center !important;
        justify-content: center !important;

        font-size: 25px !important;
        line-height: 1 !important;
        font-weight: 600 !important;
        text-align: center !important;

        overflow: hidden !important;

        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-rendering: geometricPrecision;
      }

      .im-ref-icon *,
      .im-ref-icon div,
      .im-ref-icon span,
      .im-ref-icon p {
        color: #FFFFFF !important;
        background: transparent !important;
        border: 0 !important;
        box-shadow: none !important;
        text-shadow: none !important;

        display: flex !important;
        align-items: center !important;
        justify-content: center !important;

       font-family: "Segoe UI Symbol", "Apple Symbols", Arial, sans-serif !important;
        font-size: 25px !important;
        line-height: 1 !important;
        font-weight: 600 !important;

        margin: 0 !important;
        padding: 0 !important;
        overflow: visible !important;
      }

      .im-ref-icon:hover {
        filter: brightness(1.06);
      }

      .im-ref-line {
        background:
          linear-gradient(
            180deg,
            rgba(240, 74, 22, 0.96),
            rgba(240, 74, 22, 0.34)
          ) !important;

        border-radius: 999px !important;
        box-shadow: 0 0 10px rgba(240, 74, 22, 0.16) !important;
      }

.im-ref-label {
  background:
    linear-gradient(145deg, rgba(255,255,255,0.055), rgba(255,255,255,0.015)),
    rgba(10, 14, 16, 0.94) !important;

  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  border-radius: 999px !important;

  box-shadow:
    0 12px 28px rgba(0, 0, 0, 0.32),
    inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;

  color: #FFFFFF !important;

  font-family: "Inter", Arial, Helvetica, sans-serif !important;
  font-size: 12px !important;
  line-height: 1 !important;
  font-weight: 650 !important;
  letter-spacing: 0.01em !important;
  text-transform: uppercase !important;
  text-align: left !important;

  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: geometricPrecision;
}

.im-ref-label *,
.im-ref-label div,
.im-ref-label span,
.im-ref-label p {
  color: #FFFFFF !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  text-shadow: none !important;

  font-family: "Inter", Arial, Helvetica, sans-serif !important;
  font-size: 12px !important;
  line-height: 1 !important;
  font-weight: 650 !important;
  letter-spacing: 0.01em !important;
  text-transform: uppercase !important;

}

      .im-ref-ground {
        background: #F04A16 !important;
        border: 3px solid #FFFFFF !important;
        border-radius: 999px !important;

        box-shadow:
          0 0 0 1px rgba(240, 74, 22, 0.20),
          0 0 0 7px rgba(255, 255, 255, 0.18),
          0 0 0 14px rgba(255, 255, 255, 0.08),
          0 6px 14px rgba(240, 74, 22, 0.22) !important;

        overflow: visible !important;
      }

.im-ref-card {
  background:
    linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015)),
    rgba(10, 14, 16, 0.94) !important;

  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  border-radius: 18px !important;

  box-shadow:
    0 18px 42px rgba(0, 0, 0, 0.42),
    inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;

  opacity: 0;
  pointer-events: none;

  overflow: visible !important;

  transition:
    opacity 220ms ease,
    filter 220ms ease;
}



.im-ref-card-title,
.im-ref-card-title *,
.im-ref-card-title div,
.im-ref-card-title span,
.im-ref-card-title p {
  color: #F04A16 !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  text-shadow: none !important;

  font-family: "Inter", Arial, Helvetica, sans-serif !important;
  font-size: 15px !important;
  line-height: 1.1 !important;
  font-weight: 700 !important;
  letter-spacing: 0.01em !important;
  text-transform: uppercase !important;
}

.im-ref-card-desc,
.im-ref-card-desc *,
.im-ref-card-desc div,
.im-ref-card-desc span,
.im-ref-card-desc p {
  color: rgba(255, 255, 255, 0.88) !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  text-shadow: none !important;

  font-family: "Inter", Arial, Helvetica, sans-serif !important;
  font-size: 12px !important;
  line-height: 1.35 !important;
  font-weight: 450 !important;
}

.im-ref-root:hover .im-ref-label {
  opacity: 0;
  pointer-events: none;
}

.im-ref-root:hover .im-ref-card {
  opacity: 1;
  pointer-events: auto;
}
.im-ref-card-meta {
  background:
    linear-gradient(145deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015)),
    rgba(11, 14, 16, 0.94) !important;

  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  border-radius: 999px !important;

  box-shadow:
    0 10px 24px rgba(0, 0, 0, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.04) !important;

  overflow: hidden !important;
}

.im-ref-card-badge,
.im-ref-card-badge *,
.im-ref-card-badge div,
.im-ref-card-badge span,
.im-ref-card-badge p {
  color: #FFFFFF !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  text-shadow: none !important;

  font-family: "Inter", Arial, Helvetica, sans-serif !important;
  font-size: 12px !important;
  line-height: 1 !important;
  font-weight: 550 !important;
  white-space: nowrap !important;
}

.im-ref-card-car,
.im-ref-card-car *,
.im-ref-card-car div,
.im-ref-card-car span,
.im-ref-card-car p {
  color: #FFFFFF !important;
  background: transparent !important;
  border-top: 0 !important;
  border-bottom: 0 !important;
  border-left: 1px solid rgba(255, 255, 255, 0.18) !important;
  border-right: 1px solid rgba(255, 255, 255, 0.18) !important;
  box-shadow: none !important;
  text-shadow: none !important;

  font-family: "Inter", Arial, Helvetica, sans-serif !important;
  font-size: 14px !important;
  line-height: 1 !important;
  font-weight: 550 !important;
  white-space: nowrap !important;
}

.im-ref-label {
  transition:
    opacity 260ms ease,
    transform 260ms ease,
    filter 260ms ease !important;
}

.im-ref-card {
  opacity: 0;
  pointer-events: none;

  transform: translateY(8px) scale(0.985);
  filter: blur(1.5px);

  transition:
    opacity 280ms ease,
    transform 280ms ease,
    filter 280ms ease !important;
}

.im-ref-root:hover .im-ref-label {
  opacity: 0;
  transform: translateY(-4px) scale(0.985);
  filter: blur(1px);
  pointer-events: none;
}

.im-ref-root:hover .im-ref-card {
  opacity: 1;
  pointer-events: auto;

  transform: translateY(0) scale(1);
  filter: blur(0);
}

.im-ref-ground-ripple {
  border-radius: 999px !important;

  background:
    repeating-radial-gradient(
      ellipse at center,
      rgba(255, 255, 255, 0.00) 0px,
      rgba(255, 255, 255, 0.00) 5px,
      rgba(255, 255, 255, 0.48) 6px,
      rgba(255, 255, 255, 0.48) 7px,
      rgba(255, 255, 255, 0.00) 8px,
      rgba(255, 255, 255, 0.00) 13px
    ) !important;

  opacity: 0.72;
  filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.28));
  pointer-events: none !important;

  animation: imRefGroundRipple 2.2s ease-in-out infinite;
}

@keyframes imRefGroundRipple {
  0%,
  100% {
    opacity: 0.56;
    filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.20));
  }

  50% {
    opacity: 0.82;
    filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.34));
  }
}

@media (max-width: 900px) {
  .im-ref-card {
    display: none !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }

  .im-ref-root:hover .im-ref-card {
    display: none !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }

  .im-ref-root:hover .im-ref-label {
    opacity: 1 !important;
    pointer-events: auto !important;
    transform: none !important;
    filter: none !important;
  }
}

    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function init() {
    injectStyle();
  }

  init();
})();
		el = me._js_im_stark_intro_screen;
		(function () {
  "use strict";

  var MODULE_ID = "im-stark-intro";
  var STYLE_ID = "im-stark-intro-style";

  var CONFIG = {
    logoUrl: "assets/stark-logo.png",
    mapsUrl: "https://maps.app.goo.gl/LoN9HVJ4u5sDqxBB7",
    whatsappUrl: "https://api.whatsapp.com/send/?phone=5511985096933&text=Ol%C3%A1%2C+vim+pelo+tour+virtual+360+da+Stark+Auto+Center+e+gostaria+de+solicitar+um+or%C3%A7amento.&type=phone_number&app_absent=0",
    variableSound: "var_som",
    mainVolumeTarget: "_main",
    fadeDuration: 1200,
    removeAfterFade: true
  };

  function getPlayer() {
    try {
      if (window.player) {
        return window.player;
      }

      if (window.pano) {
        return window.pano;
      }
    } catch (error) {}

    return null;
  }

  function setPanoVariable(name, value) {
    var player = getPlayer();

    if (!player || !name) {
      return;
    }

    try {
      if (typeof player.setVariableValue === "function") {
        player.setVariableValue(name, value);
      }
    } catch (error) {}
  }

  function setMainVolume(value) {
    var player = getPlayer();

    if (!player) {
      return;
    }

    try {
      if (typeof player.setVolume === "function") {
        player.setVolume(CONFIG.mainVolumeTarget, value);
      }
    } catch (error) {}
  }

  function startAmbientAudio() {
    var player = getPlayer();

    if (!player) {
      return;
    }

    try {
      if (typeof player.playPauseSound === "function") {
        player.playPauseSound("audio_ambiente", 0);
      }
    } catch (error) {}
  }

  function applyAudioChoice(hasAudio) {
    startAmbientAudio();

    setPanoVariable(CONFIG.variableSound, hasAudio);
    setMainVolume(hasAudio ? 1 : 0);

    window.setTimeout(function () {
      setMainVolume(hasAudio ? 1 : 0);
    }, 180);

    window.setTimeout(function () {
      setMainVolume(hasAudio ? 1 : 0);
    }, 420);

    window.setTimeout(function () {
      setMainVolume(hasAudio ? 1 : 0);
    }, 700);
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
      /* =========================================================
         STARK INTRO DESKTOP — RESET / BASE TIPOGRÁFICA
      ========================================================= */

      #im-stark-intro,
      #im-stark-intro *,
      #im-stark-intro *::before,
      #im-stark-intro *::after {
        box-sizing: border-box;
        font-family: "Inter", Arial, Helvetica, sans-serif;
      }


      /* =========================================================
         STARK INTRO DESKTOP — OVERLAY PRINCIPAL
         Tela inicial fixa, fundo escuro, variáveis e fade
      ========================================================= */

      #im-stark-intro {
        --im-intro-primary: #F04A16;
        --im-intro-primary-soft: rgba(240, 74, 22, 0.18);
        --im-intro-primary-border: rgba(240, 74, 22, 0.48);

        --im-intro-white: #FFFFFF;
        --im-intro-text-soft: rgba(255, 255, 255, 0.78);
        --im-intro-text-muted: rgba(255, 255, 255, 0.62);

        --im-intro-card-bg: rgba(8, 10, 11, 0.62);
        --im-intro-card-bg-strong: rgba(8, 10, 11, 0.78);
        --im-intro-border: rgba(255, 255, 255, 0.14);

        --im-intro-logo-width: 300px;
        --im-intro-location-width: 300px;

        --im-intro-title-size: 76px;
        --im-intro-title-line: 0.98;
        --im-intro-copy-size: 20px;

        --im-intro-content-width: 850px;
        --im-intro-button-width: 210px;
        --im-intro-button-height: 58px;

        position: fixed;
        inset: 0;
        z-index: 999999;

        display: flex;
        align-items: center;
        justify-content: center;

        color: var(--im-intro-white);
        background:
          radial-gradient(circle at 50% 42%, rgba(240, 74, 22, 0.10), transparent 34%),
          linear-gradient(90deg, rgba(0, 0, 0, 0.88), rgba(0, 0, 0, 0.58), rgba(0, 0, 0, 0.86)),
          rgba(0, 0, 0, 0.72);

        backdrop-filter: blur(2px);
        -webkit-backdrop-filter: blur(2px);

        overflow: hidden;
        opacity: 1;
        pointer-events: auto;

        transition:
          opacity 1200ms ease,
          filter 1200ms ease;
      }

      #im-stark-intro.im-is-leaving {
        opacity: 0;
        filter: blur(6px);
        pointer-events: none;
      }


      /* =========================================================
         STARK INTRO DESKTOP — CAMADA VISUAL DE FUNDO
      ========================================================= */

      #im-stark-intro .im-intro-bg-shade {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, rgba(0,0,0,0.72), rgba(0,0,0,0.24) 45%, rgba(0,0,0,0.84)),
          radial-gradient(circle at 50% 55%, rgba(255,255,255,0.05), transparent 38%);
        pointer-events: none;
      }


      /* =========================================================
         STARK INTRO DESKTOP — TOPO / LOGO
      ========================================================= */

      #im-stark-intro .im-intro-logo {
        position: absolute;
        left: 62px;
        top: 46px;
        width: var(--im-intro-logo-width);
        height: auto;
        display: block;
        border-radius: 20px;
        filter: drop-shadow(0 14px 28px rgba(0,0,0,0.45));
      }


      /* =========================================================
         STARK INTRO DESKTOP — TOPO / LOCALIZAÇÃO COM LINK
      ========================================================= */

      #im-stark-intro .im-intro-location {
        position: absolute;
        right: 64px;
        top: 52px;
        min-width: var(--im-intro-location-width);
        height: 70px;
        padding: 0 24px 0 18px;

        display: flex;
        align-items: center;
        gap: 14px;

        border-radius: 999px;
        background:
          linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015)),
          rgba(9, 11, 12, 0.78);
        border: 1px solid rgba(255,255,255,0.14);
        box-shadow: 0 18px 42px rgba(0,0,0,0.36);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);

        color: #FFFFFF;
        text-decoration: none;
        cursor: pointer;

        transition:
          transform 220ms ease,
          border-color 220ms ease,
          background 220ms ease,
          box-shadow 220ms ease;
      }

      #im-stark-intro .im-intro-location:hover {
        transform: translateY(-2px);
        border-color: rgba(255,255,255,0.22);
        background:
          linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02)),
          rgba(9, 11, 12, 0.84);
        box-shadow:
          0 20px 48px rgba(0,0,0,0.44),
          0 0 26px rgba(240,74,22,0.12);
      }

      #im-stark-intro .im-intro-location-icon {
        width: 46px;
        height: 46px;
        min-width: 46px;
        border-radius: 999px;

        display: inline-flex;
        align-items: center;
        justify-content: center;

        background: rgba(255,255,255,0.08);
        color: #FFFFFF;
      }

      #im-stark-intro .im-intro-location-icon svg {
        width: 27px;
        height: 27px;
        display: block;
      }

      #im-stark-intro .im-intro-location-text {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }

      #im-stark-intro .im-intro-location-title {
        font-size: 17px;
        line-height: 1.1;
        font-weight: 650;
        color: #FFFFFF;
        white-space: nowrap;
      }

      #im-stark-intro .im-intro-location-subtitle {
        font-size: 13px;
        line-height: 1.1;
        font-weight: 400;
        color: rgba(255,255,255,0.74);
        white-space: nowrap;
      }


      /* =========================================================
         STARK INTRO DESKTOP — CONTEÚDO CENTRAL
         Ajuste principal para subir/descer o conjunto do meio:
         margin-top em .im-intro-content
      ========================================================= */

      #im-stark-intro .im-intro-content {
        position: relative;
        z-index: 2;
        width: min(var(--im-intro-content-width), calc(100vw - 80px));
        margin-top: -78px;

        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      }


      /* =========================================================
         STARK INTRO DESKTOP — KICKER / TÍTULO / DIVISOR
      ========================================================= */

      #im-stark-intro .im-intro-kicker {
        color: var(--im-intro-primary);
        font-size: 21px;
        line-height: 1;
        font-weight: 500;
        letter-spacing: 0.23em;
        text-transform: uppercase;
        margin-bottom: 24px;
      }

      #im-stark-intro .im-intro-title {
        margin: 0;
        color: var(--im-intro-primary);
        font-size: var(--im-intro-title-size);
        line-height: var(--im-intro-title-line);
        font-weight: 800;
        letter-spacing: 0.025em;
        text-transform: uppercase;
        text-shadow: 0 18px 42px rgba(0,0,0,0.42);
      }

      #im-stark-intro .im-intro-title span {
        color: #FFFFFF;
      }

      #im-stark-intro .im-intro-divider {
        width: 440px;
        max-width: 74vw;
        height: 20px;
        margin: 24px 0 24px;

        display: flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
      }

      #im-stark-intro .im-intro-divider::before,
      #im-stark-intro .im-intro-divider::after {
        content: "";
        width: 160px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(240,74,22,0.92));
      }

      #im-stark-intro .im-intro-divider::after {
        background: linear-gradient(90deg, rgba(240,74,22,0.92), transparent);
      }

      #im-stark-intro .im-intro-divider-mark {
        width: 48px;
        height: 12px;
        position: relative;
      }

      #im-stark-intro .im-intro-divider-mark::before {
        content: "///";
        position: absolute;
        inset: 0;
        color: var(--im-intro-primary);
        font-size: 22px;
        line-height: 1;
        font-weight: 800;
        letter-spacing: -0.18em;
      }


      /* =========================================================
         STARK INTRO DESKTOP — COPY
      ========================================================= */

      #im-stark-intro .im-intro-copy {
        max-width: 680px;
        margin: 0;
        color: rgba(255,255,255,0.88);
        font-size: var(--im-intro-copy-size);
        line-height: 1.45;
        font-weight: 400;
      }

      #im-stark-intro .im-intro-copy strong {
        color: var(--im-intro-primary);
        font-weight: 500;
      }


      /* =========================================================
         STARK INTRO DESKTOP — ESCOLHA SUA EXPERIÊNCIA
      ========================================================= */

      #im-stark-intro .im-intro-choice-title {
        width: 100%;
        margin: 58px 0 22px;

        display: flex;
        align-items: center;
        justify-content: center;
        gap: 28px;

        color: #FFFFFF;
        font-size: 15px;
        line-height: 1;
        font-weight: 650;
        letter-spacing: 0.28em;
        text-transform: uppercase;
      }

      #im-stark-intro .im-intro-choice-title::before,
      #im-stark-intro .im-intro-choice-title::after {
        content: "";
        width: 115px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(240,74,22,0.82));
      }

      #im-stark-intro .im-intro-choice-title::after {
        background: linear-gradient(90deg, rgba(240,74,22,0.82), transparent);
      }


      /* =========================================================
         STARK INTRO DESKTOP — BOTÕES COM ÁUDIO / SEM ÁUDIO
         Altura reduzida e subtítulo oculto
      ========================================================= */

      #im-stark-intro .im-intro-actions {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 36px;
      }

  #im-stark-intro .im-intro-action {
  width: var(--im-intro-button-width);
  height: var(--im-intro-button-height);
  padding: 0 24px;

  display: grid;
  grid-template-columns: 38px 1fr;
  align-items: center;
  gap: 14px;

        border-radius: 16px;
        background:
          linear-gradient(145deg, rgba(255,255,255,0.055), rgba(255,255,255,0.012)),
          rgba(8, 10, 11, 0.68);
        border: 1px solid var(--im-intro-primary-border);
        box-shadow:
          0 22px 54px rgba(0,0,0,0.36),
          inset 0 1px 0 rgba(255,255,255,0.05);

        color: #FFFFFF;
        cursor: pointer;

        transition:
          transform 220ms ease,
          border-color 220ms ease,
          background 220ms ease,
          box-shadow 220ms ease;
      }

      #im-stark-intro .im-intro-action:hover {
        transform: translateY(-3px);
        border-color: rgba(240,74,22,0.74);
        background:
          linear-gradient(145deg, rgba(240,74,22,0.10), rgba(255,255,255,0.018)),
          rgba(8, 10, 11, 0.78);
        box-shadow:
          0 26px 64px rgba(0,0,0,0.46),
          0 0 34px rgba(240,74,22,0.16);
      }

      #im-stark-intro .im-intro-action-icon {
        width: 42px;
        height: 42px;

        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--im-intro-primary);
      }

      #im-stark-intro .im-intro-action-icon svg {
        width: 42px;
        height: 42px;
        display: block;
      }

      #im-stark-intro .im-intro-action-copy {
        text-align: left;
      }

      #im-stark-intro .im-intro-action-title {
        display: block;
        margin-bottom: 0;
        color: #FFFFFF;
        font-size: 17px;
        line-height: 1.1;
        font-weight: 750;
        text-transform: uppercase;
      }

      #im-stark-intro .im-intro-action-subtitle {
        display: none;
      }

      #im-stark-intro .im-intro-or {
        position: relative;
        color: #FFFFFF;
        font-size: 17px;
        line-height: 1;
        font-weight: 650;
        text-transform: uppercase;
      }

      #im-stark-intro .im-intro-or::before,
      #im-stark-intro .im-intro-or::after {
        content: "";
        position: absolute;
        left: 50%;
        width: 1px;
        height: 18px;
        background: rgba(255,255,255,0.20);
      }

     #im-stark-intro .im-intro-or::before {
  bottom: calc(100% + 10px);
}

#im-stark-intro .im-intro-or::after {
  top: calc(100% + 10px);
}

      /* =========================================================
         STARK INTRO DESKTOP — CTA WHATSAPP
         Botão laranja abaixo das escolhas de áudio
      ========================================================= */

      #im-stark-intro .im-intro-contact {
        margin-top: 36px;
        min-width: 270px;
        height: 58px;
        padding: 0 28px;

        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 12px;

        border-radius: 16px;
        background: linear-gradient(135deg, #FF5A24, #F04A16);
        border: 1px solid rgba(255,255,255,0.12);

        color: #FFFFFF;
        text-decoration: none;

        font-size: 16px;
        line-height: 1;
        font-weight: 750;
        text-transform: uppercase;
        letter-spacing: 0.01em;

        box-shadow:
          0 20px 48px rgba(0,0,0,0.38),
          0 0 34px rgba(240,74,22,0.22),
          inset 0 1px 0 rgba(255,255,255,0.18);

        transition:
          transform 220ms ease,
          box-shadow 220ms ease,
          filter 220ms ease;
      }

      #im-stark-intro .im-intro-contact:hover {
        transform: translateY(-3px);
        filter: brightness(1.04);
        box-shadow:
          0 24px 58px rgba(0,0,0,0.46),
          0 0 42px rgba(240,74,22,0.30),
          inset 0 1px 0 rgba(255,255,255,0.22);
      }

      #im-stark-intro .im-intro-contact-icon {
        width: 22px;
        height: 22px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      #im-stark-intro .im-intro-contact-icon svg {
        width: 22px;
        height: 22px;
        display: block;
      }


      /* =========================================================
         STARK INTRO DESKTOP — RODAPÉ / DIFERENCIAIS
      ========================================================= */

      #im-stark-intro .im-intro-features {
        position: absolute;
        z-index: 2;
        left: 50%;
        bottom: 38px;
        transform: translateX(-50%);

        width: min(1120px, calc(100vw - 110px));

        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 0;
      }

      #im-stark-intro .im-intro-feature {
        min-height: 64px;
        padding: 0 24px;

        display: grid;
        grid-template-columns: 56px 1fr;
        align-items: center;
        gap: 18px;

        border-right: 1px solid rgba(255,255,255,0.18);
      }

      #im-stark-intro .im-intro-feature:last-child {
        border-right: 0;
      }

      #im-stark-intro .im-intro-feature-icon {
        width: 48px;
        height: 48px;
        border-radius: 999px;
        border: 2px solid var(--im-intro-primary);

        display: inline-flex;
        align-items: center;
        justify-content: center;

        color: var(--im-intro-primary);
      }

      #im-stark-intro .im-intro-feature-icon svg {
        width: 31px;
        height: 31px;
        display: block;
      }

      #im-stark-intro .im-intro-feature-title {
        display: block;
        color: #FFFFFF;
        font-size: 14px;
        line-height: 1.15;
        font-weight: 700;
        text-transform: uppercase;
        margin-bottom: 6px;
      }

      #im-stark-intro .im-intro-feature-text {
        display: block;
        color: rgba(255,255,255,0.66);
        font-size: 13px;
        line-height: 1.35;
        font-weight: 400;
      }


      /* =========================================================
         STARK INTRO DESKTOP — RESPONSIVIDADE ATÉ 1200PX
      ========================================================= */

      @media (max-width: 1200px) {
        #im-stark-intro {
          --im-intro-title-size: 64px;
          --im-intro-button-width: 300px;
          --im-intro-button-height: 56px;
        }

        #im-stark-intro .im-intro-logo {
          left: 42px;
          top: 38px;
          width: 260px;
        }

        #im-stark-intro .im-intro-location {
          right: 42px;
          top: 42px;
        }

        #im-stark-intro .im-intro-features {
          width: min(1000px, calc(100vw - 70px));
        }

        #im-stark-intro .im-intro-feature {
          padding: 0 18px;
        }
      }


      /* =========================================================
         STARK INTRO DESKTOP — OCULTAR NO MOBILE
         O mobile usa o módulo separado js_im_stark_intro_screen_mobile
      ========================================================= */

      @media (max-width: 900px) {
        #im-stark-intro {
          display: none !important;
          pointer-events: none !important;
        }
      }
    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function iconLocation() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M12 21s7-6.08 7-12A7 7 0 0 0 5 9c0 5.92 7 12 7 12Z" stroke="currentColor" stroke-width="1.8"/>'
      + '<circle cx="12" cy="9" r="2.35" stroke="currentColor" stroke-width="1.8"/>'
      + '</svg>';
  }

  function iconVolumeOn() {
    return ''
      + '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">'
      + '<path d="M8 26v12h12l16 13V13L20 26H8Z" fill="currentColor"/>'
      + '<path d="M43 23c3 5 3 13 0 18M50 17c6 9 6 21 0 30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconVolumeOff() {
    return ''
      + '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">'
      + '<path d="M8 26v12h12l16 13V13L20 26H8Z" fill="currentColor"/>'
      + '<path d="M47 25l11 14M58 25 47 39" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'
      + '<path d="M11 9 55 55" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconWhatsapp() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M20.2 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.2-4a8.1 8.1 0 1 1 15-4.2Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>'
      + '<path d="M9.2 8.4c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.4.5c-.1.1-.2.3 0 .5.3.5.8 1.2 1.4 1.7.7.6 1.4.9 1.9 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.7-.1l1.6.8c.3.1.4.3.4.6 0 .5-.3 1.4-.9 1.8-.6.5-1.6.6-2.7.3-2.3-.6-4.1-2-5.4-3.8-1.2-1.6-1.8-3.3-1.5-4.1.2-.5.5-1.1.8-1.3Z" fill="currentColor"/>'
      + '</svg>';
  }

  function iconTour() {
    return ''
      + '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">'
      + '<path d="M8 25c0 8 7 14 16 14 8 0 15-4 16-10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
      + '<path d="M35 24l6 5-7 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="M13 19c2-6 8-10 15-10 5 0 9 2 12 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
      + '<text x="13" y="26" fill="currentColor" font-size="9" font-weight="800">360°</text>'
      + '</svg>';
  }

  function iconGear() {
    return ''
      + '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">'
      + '<path d="M24 17a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" stroke="currentColor" stroke-width="2.4"/>'
      + '<path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconShield() {
    return ''
      + '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">'
      + '<path d="M24 5 39 11v11c0 10-6 17-15 21C15 39 9 32 9 22V11l15-6Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>'
      + '<path d="M24 10v27" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>'
      + '</svg>';
  }

  function iconMedal() {
    return ''
      + '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">'
      + '<circle cx="24" cy="20" r="10" stroke="currentColor" stroke-width="2.4"/>'
      + '<path d="M24 15l1.7 3.3 3.7.5-2.7 2.6.7 3.7-3.4-1.8-3.4 1.8.7-3.7-2.7-2.6 3.7-.5L24 15Z" fill="currentColor"/>'
      + '<path d="M18 29 14 42l10-5 10 5-4-13" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>'
      + '</svg>';
  }

  function createIntro() {
    var existing = document.getElementById(MODULE_ID);

    if (existing) {
      return existing;
    }

    var intro = document.createElement("section");
    intro.id = MODULE_ID;
    intro.setAttribute("aria-label", "Tela inicial Stark Auto Center");

    intro.innerHTML = ''
      + '<div class="im-intro-bg-shade"></div>'
      + '<img class="im-intro-logo" src="' + CONFIG.logoUrl + '" alt="Stark Auto Center">'
      + '<a class="im-intro-location" href="' + CONFIG.mapsUrl + '" target="_blank" rel="noopener" aria-label="Abrir localização da Stark Auto Center no Google Maps">'
      + '  <span class="im-intro-location-icon">' + iconLocation() + '</span>'
      + '  <span class="im-intro-location-text">'
      + '    <span class="im-intro-location-title">Mooca, São Paulo - SP</span>'
      + '    <span class="im-intro-location-subtitle">Rua dos Trilhos, 1462</span>'
      + '  </span>'
      + '</a>'
      + '<div class="im-intro-content">'
      + '  <div class="im-intro-kicker">Bem-vindo à</div>'
      + '  <h1 class="im-intro-title">Stark <span>Auto</span><br><span>Center</span></h1>'
      + '  <div class="im-intro-divider"><span class="im-intro-divider-mark"></span></div>'
      + '  <p class="im-intro-copy">Explore nossa estrutura completa em um tour 360° interativo e conheça cada detalhe da tecnologia, performance e confiança que fazem da <strong>Stark Auto Center</strong> referência na Mooca.</p>'
      + '  <div class="im-intro-choice-title">Escolha sua experiência</div>'
      + '  <div class="im-intro-actions">'
      + '    <button type="button" class="im-intro-action" data-im-intro-audio="true">'
      + '      <span class="im-intro-action-icon">' + iconVolumeOn() + '</span>'
      + '      <span class="im-intro-action-copy">'
      + '        <span class="im-intro-action-title">Com áudio</span>'
      + '        <span class="im-intro-action-subtitle">Experiência completa<br>com narração</span>'
      + '      </span>'
      + '    </button>'
      + '    <span class="im-intro-or">ou</span>'
      + '    <button type="button" class="im-intro-action" data-im-intro-audio="false">'
      + '      <span class="im-intro-action-icon">' + iconVolumeOff() + '</span>'
      + '      <span class="im-intro-action-copy">'
      + '        <span class="im-intro-action-title">Sem áudio</span>'
      + '        <span class="im-intro-action-subtitle">Navegação silenciosa<br>e imersiva</span>'
      + '      </span>'
      + '    </button>'
      + '  </div>'
      + '  <a class="im-intro-contact" href="' + CONFIG.whatsappUrl + '" target="_blank" rel="noopener" aria-label="Entrar em contato pelo WhatsApp">'
      + '    <span class="im-intro-contact-icon">' + iconWhatsapp() + '</span>'
      + '    <span>Entre em contato</span>'
      + '  </a>'
      + '</div>'
      + '<div class="im-intro-features">'
      + '  <div class="im-intro-feature">'
      + '    <span class="im-intro-feature-icon">' + iconTour() + '</span>'
      + '    <span><span class="im-intro-feature-title">Tour 360°</span><span class="im-intro-feature-text">Navegue livremente<br>por todos os ambientes</span></span>'
      + '  </div>'
      + '  <div class="im-intro-feature">'
      + '    <span class="im-intro-feature-icon">' + iconGear() + '</span>'
      + '    <span><span class="im-intro-feature-title">Tecnologia</span><span class="im-intro-feature-text">Equipamentos modernos<br>e de alta performance</span></span>'
      + '  </div>'
      + '  <div class="im-intro-feature">'
      + '    <span class="im-intro-feature-icon">' + iconShield() + '</span>'
      + '    <span><span class="im-intro-feature-title">Confiança</span><span class="im-intro-feature-text">Excelência em serviços<br>e atendimento</span></span>'
      + '  </div>'
      + '  <div class="im-intro-feature">'
      + '    <span class="im-intro-feature-icon">' + iconMedal() + '</span>'
      + '    <span><span class="im-intro-feature-title">Referência na Mooca</span><span class="im-intro-feature-text">Tradição, qualidade e paixão<br>por carros desde sempre</span></span>'
      + '  </div>'
      + '</div>';

    document.body.appendChild(intro);

    return intro;
  }

  function closeIntro() {
    var intro = document.getElementById(MODULE_ID);

    if (!intro || intro.classList.contains("im-is-leaving")) {
      return;
    }

    intro.classList.add("im-is-leaving");

    window.setTimeout(function () {
      if (CONFIG.removeAfterFade && intro && intro.parentNode) {
        intro.parentNode.removeChild(intro);
      }
    }, CONFIG.fadeDuration + 120);
  }

  function bindEvents(intro) {
    if (!intro || intro.getAttribute("data-im-bound") === "true") {
      return;
    }

    intro.setAttribute("data-im-bound", "true");

    intro.addEventListener("click", function (event) {
      var button = event.target.closest("[data-im-intro-audio]");

      if (!button) {
        return;
      }

      var hasAudio = button.getAttribute("data-im-intro-audio") === "true";

      applyAudioChoice(hasAudio);
      closeIntro();
    });
  }

  function init() {
    injectStyle();

    var intro = createIntro();

    bindEvents(intro);
  }

  init();
})();
		el = me._js_im_stark_intro_screen_mobile;
		(function () {
  "use strict";

  var MODULE_ID = "im-stark-intro-mobile";
  var STYLE_ID = "im-stark-intro-mobile-style";

  var CONFIG = {
    logoUrl: "assets/stark-logo.png",
    mapsUrl: "https://maps.app.goo.gl/LoN9HVJ4u5sDqxBB7",
    whatsappUrl: "https://api.whatsapp.com/send/?phone=5511985096933&text=Ol%C3%A1%2C+vim+pelo+tour+virtual+360+da+Stark+Auto+Center+e+gostaria+de+solicitar+um+or%C3%A7amento.&type=phone_number&app_absent=0",
    variableSound: "var_som",
    mainVolumeTarget: "_main",
    fadeDuration: 1000,
    removeAfterFade: true,
    mobileQuery: "(max-width: 900px)"
  };

  function isMobileLayout() {
    try {
      return window.matchMedia(CONFIG.mobileQuery).matches;
    } catch (error) {
      return window.innerWidth <= 900;
    }
  }

  function getPlayer() {
    try {
      if (window.player) {
        return window.player;
      }

      if (window.pano) {
        return window.pano;
      }
    } catch (error) {}

    return null;
  }

  function setPanoVariable(name, value) {
    var player = getPlayer();

    if (!player || !name) {
      return;
    }

    try {
      if (typeof player.setVariableValue === "function") {
        player.setVariableValue(name, value);
      }
    } catch (error) {}
  }

  function setMainVolume(value) {
    var player = getPlayer();

    if (!player) {
      return;
    }

    try {
      if (typeof player.setVolume === "function") {
        player.setVolume(CONFIG.mainVolumeTarget, value);
      }
    } catch (error) {}
  }

  function startAmbientAudio() {
    var player = getPlayer();

    if (!player) {
      return;
    }

    try {
      if (typeof player.playPauseSound === "function") {
        player.playPauseSound("audio_ambiente", 0);
      }
    } catch (error) {}
  }

  function applyAudioChoice(hasAudio) {
    startAmbientAudio();

    setPanoVariable(CONFIG.variableSound, hasAudio);
    setMainVolume(hasAudio ? 1 : 0);

    window.setTimeout(function () {
      setMainVolume(hasAudio ? 1 : 0);
    }, 180);

    window.setTimeout(function () {
      setMainVolume(hasAudio ? 1 : 0);
    }, 420);

    window.setTimeout(function () {
      setMainVolume(hasAudio ? 1 : 0);
    }, 700);
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
/* =========================================================
   STARK INTRO MOBILE — DESATIVA INTRO DESKTOP NO MOBILE
========================================================= */

@media (max-width: 900px) {
  #im-stark-intro {
    display: none !important;
    pointer-events: none !important;
  }
}


/* =========================================================
   STARK INTRO MOBILE — RESET / BASE TIPOGRÁFICA
========================================================= */

#im-stark-intro-mobile,
#im-stark-intro-mobile *,
#im-stark-intro-mobile *::before,
#im-stark-intro-mobile *::after {
  box-sizing: border-box;
  font-family: "Inter", Arial, Helvetica, sans-serif;
}


/* =========================================================
   STARK INTRO MOBILE — OVERLAY PRINCIPAL
========================================================= */

#im-stark-intro-mobile {
  --im-mobile-primary: #F04A16;
  --im-mobile-white: #FFFFFF;
  --im-mobile-card-bg: rgba(8, 10, 11, 0.72);
  --im-mobile-primary-border: rgba(240, 74, 22, 0.54);

  --im-mobile-shell-width: 430px;
  --im-mobile-side-padding: 22px;

  --im-mobile-top-height: 110px;
  --im-mobile-bottom-height: 92px;

  position: fixed;
  inset: 0;
  z-index: 1000000;

  display: none;
  color: var(--im-mobile-white);

  background:
    radial-gradient(circle at 50% 32%, rgba(240, 74, 22, 0.12), transparent 34%),
    linear-gradient(180deg, rgba(0,0,0,0.82), rgba(0,0,0,0.56) 42%, rgba(0,0,0,0.94)),
    rgba(0,0,0,0.78);

  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);

  overflow: hidden;
  opacity: 1;

  transition:
    opacity 1000ms ease,
    filter 1000ms ease;
}

@media (max-width: 900px) {
  #im-stark-intro-mobile {
    display: block;
  }
}

#im-stark-intro-mobile.im-is-leaving {
  opacity: 0;
  filter: blur(5px);
  pointer-events: none;
}


/* =========================================================
   STARK INTRO MOBILE — FUNDO / CAMADA ESCURA
========================================================= */

#im-stark-intro-mobile .im-mobile-bg-shade {
  position: fixed;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(0,0,0,0.70), rgba(0,0,0,0.24) 44%, rgba(0,0,0,0.92)),
    radial-gradient(circle at 50% 42%, rgba(255,255,255,0.04), transparent 42%);
  pointer-events: none;
}


/* =========================================================
   STARK INTRO MOBILE — SHELL / ÁREA ÚTIL
   Estrutura principal por zonas:
   TOP / CENTER / BOTTOM
========================================================= */

#im-stark-intro-mobile .im-mobile-shell {
  position: relative;
  z-index: 2;

  width: 100%;
  max-width: var(--im-mobile-shell-width);
  min-width: 380px;
  height: 100dvh;
  min-height: 100dvh;
  margin: 0 auto;
  padding: 14px var(--im-mobile-side-padding) 10px;

  display: grid;
  grid-template-rows:
    var(--im-mobile-top-height)
    minmax(0, 1fr)
    var(--im-mobile-bottom-height);

  overflow: hidden;
}


/* =========================================================
   STARK INTRO MOBILE — TOP / LOGO CENTRALIZADA
========================================================= */

#im-stark-intro-mobile .im-mobile-top {
  width: 100%;
  height: var(--im-mobile-top-height);

  display: flex;
  align-items: flex-start;
  justify-content: center;

  padding-top: 2px;
}

#im-stark-intro-mobile .im-mobile-logo {
  width: 60%;
  max-width: 230px;
  min-width: 190px;
  height: auto;

  display: block;
  border-radius: 18px;

  filter: drop-shadow(0 14px 28px rgba(0,0,0,0.46));
}


/* =========================================================
   STARK INTRO MOBILE — CENTER / CONTEÚDO PRINCIPAL
   Aqui fica o miolo da tela, centralizado entre topo e rodapé
========================================================= */

#im-stark-intro-mobile .im-mobile-center {
  width: 100%;
  min-height: 0;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;

  padding: 8px 0 14px;
}


/* =========================================================
   STARK INTRO MOBILE — CENTER / HERO
   Bem-vindo, título, divisor e copy
========================================================= */

#im-stark-intro-mobile .im-mobile-hero {
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
}

#im-stark-intro-mobile .im-mobile-kicker {
  color: var(--im-mobile-primary);
  font-size: 15px;
  line-height: 1;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;

  margin: 0 0 12px;
}

#im-stark-intro-mobile .im-mobile-title {
  margin: 0;

  color: #FFFFFF;
  font-size: 34px;
  line-height: 0.98;
  font-weight: 800;
  letter-spacing: 0.018em;
  text-transform: uppercase;

  text-shadow: 0 18px 42px rgba(0,0,0,0.42);
}

#im-stark-intro-mobile .im-mobile-title .im-title-primary {
  color: var(--im-mobile-primary);
}

#im-stark-intro-mobile .im-mobile-title .im-title-white {
  color: #FFFFFF;
}

#im-stark-intro-mobile .im-mobile-divider {
  width: min(250px, 76vw);
  height: 14px;
  margin: 10px 0 12px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

#im-stark-intro-mobile .im-mobile-divider::before,
#im-stark-intro-mobile .im-mobile-divider::after {
  content: "";
  width: 42px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(240,74,22,0.90));
}

#im-stark-intro-mobile .im-mobile-divider::after {
  background: linear-gradient(90deg, rgba(240,74,22,0.90), transparent);
}

#im-stark-intro-mobile .im-mobile-divider-mark {
  color: var(--im-mobile-primary);
  font-size: 24px;
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.18em;
}

#im-stark-intro-mobile .im-mobile-copy {
  max-width: 340px;
  margin: 0;

  color: rgba(255,255,255,0.88);
  font-size: 14px;
  line-height: 1.30;
  font-weight: 400;
}

#im-stark-intro-mobile .im-mobile-copy strong {
  color: var(--im-mobile-primary);
  font-weight: 500;
}


/* =========================================================
   STARK INTRO MOBILE — CENTER / EXPERIÊNCIA
   Título, botões de áudio e CTA WhatsApp
========================================================= */

#im-stark-intro-mobile .im-mobile-experience {
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;

  margin-top: 34px;
}

#im-stark-intro-mobile .im-mobile-choice-title {
  width: 100%;
  margin: 0 0 12px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  color: #FFFFFF;
  font-size: 10px;
  line-height: 1;
  font-weight: 650;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

#im-stark-intro-mobile .im-mobile-choice-title::before,
#im-stark-intro-mobile .im-mobile-choice-title::after {
  content: "";
  width: 54px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(240,74,22,0.82));
}

#im-stark-intro-mobile .im-mobile-choice-title::after {
  background: linear-gradient(90deg, rgba(240,74,22,0.82), transparent);
}

#im-stark-intro-mobile .im-mobile-actions {
  width: 100%;

  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: center;
}

#im-stark-intro-mobile .im-mobile-action {
  height: 56px;
  padding: 0 14px;

  display: grid;
  grid-template-columns: 28px 1fr;
  grid-template-rows: 1fr;
  gap: 10px;

  align-items: center;
  justify-items: start;

  border-radius: 14px;
  background:
    linear-gradient(145deg, rgba(255,255,255,0.055), rgba(255,255,255,0.012)),
    rgba(8, 10, 11, 0.72);
  border: 1px solid var(--im-mobile-primary-border);
  box-shadow:
    0 22px 54px rgba(0,0,0,0.36),
    inset 0 1px 0 rgba(255,255,255,0.05);

  color: #FFFFFF;
  cursor: pointer;

  transition:
    transform 220ms ease,
    border-color 220ms ease,
    background 220ms ease,
    box-shadow 220ms ease;
}

#im-stark-intro-mobile .im-mobile-action:active {
  transform: scale(0.985);
  border-color: rgba(240,74,22,0.78);
}

#im-stark-intro-mobile .im-mobile-action-icon {
  width: 28px;
  height: 28px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  color: var(--im-mobile-primary);
}

#im-stark-intro-mobile .im-mobile-action-icon svg {
  width: 28px;
  height: 28px;
  display: block;
}

#im-stark-intro-mobile .im-mobile-action-copy {
  text-align: left;
}

#im-stark-intro-mobile .im-mobile-action-title {
  display: block;

  margin-bottom: 0;

  color: #FFFFFF;
  font-size: 12px;
  line-height: 1;
  font-weight: 750;
  text-transform: uppercase;
  white-space: nowrap;
}

#im-stark-intro-mobile .im-mobile-action-subtitle {
  display: none;
}

#im-stark-intro-mobile .im-mobile-contact {
  margin-top: 18px;
  width: min(220px, 72%);
  height: 46px;
  padding: 0 18px;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  border-radius: 14px;
  background: linear-gradient(135deg, #FF5A24, #F04A16);
  border: 1px solid rgba(255,255,255,0.12);

  color: #FFFFFF;
  text-decoration: none;

  font-size: 12px;
  line-height: 1;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 0.01em;

  box-shadow:
    0 18px 42px rgba(0,0,0,0.34),
    0 0 28px rgba(240,74,22,0.20),
    inset 0 1px 0 rgba(255,255,255,0.18);
}

#im-stark-intro-mobile .im-mobile-contact-icon {
  width: 18px;
  height: 18px;

  display: inline-flex;
  align-items: center;
  justify-content: center;
}

#im-stark-intro-mobile .im-mobile-contact-icon svg {
  width: 18px;
  height: 18px;
  display: block;
}


/* =========================================================
   STARK INTRO MOBILE — CENTER / LOCALIZAÇÃO
   Botão movido para baixo do CTA WhatsApp
========================================================= */

#im-stark-intro-mobile .im-mobile-location {
  margin-top: 12px;
  min-width: 230px;
  max-width: 100%;
  height: 46px;
  padding: 0 14px 0 10px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;

  border-radius: 999px;
  background:
    linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015)),
    rgba(9, 11, 12, 0.78);
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 18px 42px rgba(0,0,0,0.36);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);

  color: #FFFFFF;
  text-decoration: none;
  cursor: pointer;
}

#im-stark-intro-mobile .im-mobile-location-icon {
  width: 30px;
  height: 30px;
  min-width: 30px;
  border-radius: 999px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  background: rgba(255,255,255,0.08);
  color: #FFFFFF;
}

#im-stark-intro-mobile .im-mobile-location-icon svg {
  width: 21px;
  height: 21px;
  display: block;
}

#im-stark-intro-mobile .im-mobile-location-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

#im-stark-intro-mobile .im-mobile-location-title {
  font-size: 12px;
  line-height: 1.08;
  font-weight: 650;
  color: #FFFFFF;
  white-space: nowrap;
}

#im-stark-intro-mobile .im-mobile-location-subtitle {
  font-size: 10px;
  line-height: 1.08;
  font-weight: 400;
  color: rgba(255,255,255,0.72);
  white-space: nowrap;
}


/* =========================================================
   STARK INTRO MOBILE — BOTTOM / DIFERENCIAL
========================================================= */

#im-stark-intro-mobile .im-mobile-bottom {
  width: 100%;
  height: var(--im-mobile-bottom-height);

  display: flex;
  align-items: flex-end;
  justify-content: center;

  padding-bottom: 0;
}

#im-stark-intro-mobile .im-mobile-features {
  width: 100%;
  padding-top: 10px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-top: 1px solid rgba(255,255,255,0.18);
}

#im-stark-intro-mobile .im-mobile-feature {
  min-height: 70px;
  padding: 8px 0 0;

  display: grid;
  grid-template-columns: 50px auto;
  gap: 12px;

  align-items: center;
  justify-content: center;
}

#im-stark-intro-mobile .im-mobile-feature:not(:first-child) {
  display: none;
}

#im-stark-intro-mobile .im-mobile-feature-icon {
  width: 46px;
  height: 46px;
  border-radius: 999px;
  border: 2px solid var(--im-mobile-primary);

  display: inline-flex;
  align-items: center;
  justify-content: center;

  color: var(--im-mobile-primary);
}

#im-stark-intro-mobile .im-mobile-feature-icon svg {
  width: 26px;
  height: 26px;
  display: block;
}

#im-stark-intro-mobile .im-mobile-feature-title {
  display: block;

  color: #FFFFFF;
  font-size: 13px;
  line-height: 1.15;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 3px;
  text-align: left;
}

#im-stark-intro-mobile .im-mobile-feature-text {
  display: block;

  color: rgba(255,255,255,0.66);
  font-size: 12px;
  line-height: 1.25;
  font-weight: 400;
  text-align: left;
}


/* =========================================================
   STARK INTRO MOBILE — AJUSTES PARA TELAS MAIS ALTAS
========================================================= */

@media (min-height: 780px) and (max-width: 430px) {
  #im-stark-intro-mobile .im-mobile-center {
    padding-top: 0;
    padding-bottom: 18px;
  }

  #im-stark-intro-mobile .im-mobile-experience {
    margin-top: 38px;
  }
}


/* =========================================================
   STARK INTRO MOBILE — ABAIXO DE 380PX
========================================================= */

@media (max-width: 379px) {
  #im-stark-intro-mobile .im-mobile-shell {
    min-width: 0;
    max-width: 100%;
    padding-left: 16px;
    padding-right: 16px;
  }

  #im-stark-intro-mobile .im-mobile-logo {
    width: 58%;
    min-width: 170px;
  }

  #im-stark-intro-mobile .im-mobile-title {
    font-size: 32px;
  }

  #im-stark-intro-mobile .im-mobile-copy {
    font-size: 13px;
  }

  #im-stark-intro-mobile .im-mobile-action {
    padding: 0 10px;
    gap: 8px;
  }

  #im-stark-intro-mobile .im-mobile-action-title {
    font-size: 11px;
  }

  #im-stark-intro-mobile .im-mobile-location {
    min-width: 210px;
  }
}
    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function iconLocation() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M12 21s7-6.08 7-12A7 7 0 0 0 5 9c0 5.92 7 12 7 12Z" stroke="currentColor" stroke-width="1.8"/>'
      + '<circle cx="12" cy="9" r="2.35" stroke="currentColor" stroke-width="1.8"/>'
      + '</svg>';
  }

  function iconVolumeOn() {
    return ''
      + '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">'
      + '<path d="M8 26v12h12l16 13V13L20 26H8Z" fill="currentColor"/>'
      + '<path d="M43 23c3 5 3 13 0 18M50 17c6 9 6 21 0 30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconVolumeOff() {
    return ''
      + '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">'
      + '<path d="M8 26v12h12l16 13V13L20 26H8Z" fill="currentColor"/>'
      + '<path d="M47 25l11 14M58 25 47 39" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'
      + '<path d="M11 9 55 55" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconWhatsapp() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M20.2 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.2-4a8.1 8.1 0 1 1 15-4.2Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>'
      + '<path d="M9.2 8.4c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.4.5c-.1.1-.2.3 0 .5.3.5.8 1.2 1.4 1.7.7.6 1.4.9 1.9 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.7-.1l1.6.8c.3.1.4.3.4.6 0 .5-.3 1.4-.9 1.8-.6.5-1.6.6-2.7.3-2.3-.6-4.1-2-5.4-3.8-1.2-1.6-1.8-3.3-1.5-4.1.2-.5.5-1.1.8-1.3Z" fill="currentColor"/>'
      + '</svg>';
  }

  function iconTour() {
    return ''
      + '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">'
      + '<path d="M8 25c0 8 7 14 16 14 8 0 15-4 16-10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
      + '<path d="M35 24l6 5-7 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="M13 19c2-6 8-10 15-10 5 0 9 2 12 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
      + '<text x="13" y="26" fill="currentColor" font-size="9" font-weight="800">360°</text>'
      + '</svg>';
  }

  function createIntro() {
    var existing = document.getElementById(MODULE_ID);

    if (existing) {
      return existing;
    }

    var intro = document.createElement("section");
    intro.id = MODULE_ID;
    intro.setAttribute("aria-label", "Tela inicial mobile Stark Auto Center");

    intro.innerHTML = ''
      + '<div class="im-mobile-bg-shade"></div>'
      + '<div class="im-mobile-shell">'
      + '  <div class="im-mobile-top">'
      + '    <img class="im-mobile-logo" src="' + CONFIG.logoUrl + '" alt="Stark Auto Center">'
      + '  </div>'
      + '  <div class="im-mobile-center">'
      + '    <div class="im-mobile-hero">'
      + '      <div class="im-mobile-kicker">Bem-vindo à</div>'
      + '      <h1 class="im-mobile-title"><span class="im-title-primary">Stark</span> <span class="im-title-white">Auto</span><br><span class="im-title-white">Center</span></h1>'
      + '      <div class="im-mobile-divider"><span class="im-mobile-divider-mark">///</span></div>'
      + '      <p class="im-mobile-copy">Explore nossa estrutura completa em um tour 360° interativo e conheça cada detalhe da tecnologia, performance e confiança que fazem da <strong>Stark Auto Center</strong> referência na Mooca.</p>'
      + '    </div>'
      + '    <div class="im-mobile-experience">'
      + '      <div class="im-mobile-choice-title">Escolha sua experiência</div>'
      + '      <div class="im-mobile-actions">'
      + '        <button type="button" class="im-mobile-action" data-im-mobile-audio="true">'
      + '          <span class="im-mobile-action-icon">' + iconVolumeOn() + '</span>'
      + '          <span class="im-mobile-action-copy">'
      + '            <span class="im-mobile-action-title">Com áudio</span>'
      + '            <span class="im-mobile-action-subtitle">Experiência completa<br>com narração</span>'
      + '          </span>'
      + '        </button>'
      + '        <button type="button" class="im-mobile-action" data-im-mobile-audio="false">'
      + '          <span class="im-mobile-action-icon">' + iconVolumeOff() + '</span>'
      + '          <span class="im-mobile-action-copy">'
      + '            <span class="im-mobile-action-title">Sem áudio</span>'
      + '            <span class="im-mobile-action-subtitle">Navegação silenciosa<br>e imersiva</span>'
      + '          </span>'
      + '        </button>'
      + '      </div>'
      + '      <a class="im-mobile-contact" href="' + CONFIG.whatsappUrl + '" target="_blank" rel="noopener" aria-label="Entrar em contato pelo WhatsApp">'
      + '        <span class="im-mobile-contact-icon">' + iconWhatsapp() + '</span>'
      + '        <span>Entre em contato</span>'
      + '      </a>'
      + '      <a class="im-mobile-location" href="' + CONFIG.mapsUrl + '" target="_blank" rel="noopener" aria-label="Abrir localização da Stark Auto Center no Google Maps">'
      + '        <span class="im-mobile-location-icon">' + iconLocation() + '</span>'
      + '        <span class="im-mobile-location-text">'
      + '          <span class="im-mobile-location-title">Mooca, São Paulo - SP</span>'
      + '          <span class="im-mobile-location-subtitle">Rua dos Trilhos, 1462</span>'
      + '        </span>'
      + '      </a>'
      + '    </div>'
      + '  </div>'
      + '  <div class="im-mobile-bottom">'
      + '    <div class="im-mobile-features">'
      + '      <div class="im-mobile-feature">'
      + '        <span class="im-mobile-feature-icon">' + iconTour() + '</span>'
      + '        <span><span class="im-mobile-feature-title">Tour 360°</span><span class="im-mobile-feature-text">Navegue livremente<br>por todos os ambientes</span></span>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</div>';

    document.body.appendChild(intro);

    return intro;
  }

  function closeIntro() {
    var intro = document.getElementById(MODULE_ID);

    if (!intro || intro.classList.contains("im-is-leaving")) {
      return;
    }

    intro.classList.add("im-is-leaving");

    window.setTimeout(function () {
      if (CONFIG.removeAfterFade && intro && intro.parentNode) {
        intro.parentNode.removeChild(intro);
      }
    }, CONFIG.fadeDuration + 120);
  }

  function bindEvents(intro) {
    if (!intro || intro.getAttribute("data-im-bound") === "true") {
      return;
    }

    intro.setAttribute("data-im-bound", "true");

    intro.addEventListener("click", function (event) {
      var button = event.target.closest("[data-im-mobile-audio]");

      if (!button) {
        return;
      }

      var hasAudio = button.getAttribute("data-im-mobile-audio") === "true";

      applyAudioChoice(hasAudio);
      closeIntro();
    });
  }

  function init() {
    if (!isMobileLayout()) {
      return;
    }

    injectStyle();

    var intro = createIntro();

    bindEvents(intro);
  }

  init();
})();
		el = me._js_im_stark_quick_actions;
		(function () {
  "use strict";

  var MODULE_ID = "im-stark-quick-actions";
  var STYLE_ID = "im-stark-quick-actions-style";

  var CONFIG = {
    variableSound: "var_som",
    mainVolumeTarget: "_main",

    desktopRight: "28px",
    desktopTop: "50%",

    mobileRight: "14px",
    mobileTop: "80px",

    syncInterval: 300
  };

  var lastSoundState = null;
  var syncTimer = null;

  function getPlayer() {
    try {
      if (window.player) {
        return window.player;
      }

      if (window.pano) {
        return window.pano;
      }
    } catch (error) {}

    return null;
  }

  function normalizeBoolean(value, fallbackValue) {
    if (value === true || value === "true" || value === 1 || value === "1") {
      return true;
    }

    if (value === false || value === "false" || value === 0 || value === "0") {
      return false;
    }

    return Boolean(fallbackValue);
  }

  function isIOS() {
    var ua = navigator.userAgent || "";
    var platform = navigator.platform || "";

    return /iPad|iPhone|iPod/.test(ua) ||
      (platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function canUseFullscreen() {
    if (isIOS()) {
      return false;
    }

    return !!(
      document.fullscreenEnabled ||
      document.webkitFullscreenEnabled ||
      document.mozFullScreenEnabled ||
      document.msFullscreenEnabled
    );
  }

  function getPanoVariable(name, fallbackValue) {
    var player = getPlayer();

    if (!player || !name) {
      return fallbackValue;
    }

    try {
      if (typeof player.getVariableValue === "function") {
        return player.getVariableValue(name);
      }
    } catch (error) {}

    return fallbackValue;
  }

  function setPanoVariable(name, value) {
    var player = getPlayer();

    if (!player || !name) {
      return;
    }

    try {
      if (typeof player.setVariableValue === "function") {
        player.setVariableValue(name, value);
      }
    } catch (error) {}
  }

  function setMainVolume(value) {
    var player = getPlayer();

    if (!player) {
      return;
    }

    try {
      if (typeof player.setVolume === "function") {
        player.setVolume(CONFIG.mainVolumeTarget, value);
      }
    } catch (error) {}
  }

  function getSoundState() {
    return normalizeBoolean(
      getPanoVariable(CONFIG.variableSound, false),
      false
    );
  }

  function applySoundState(enabled) {
    enabled = normalizeBoolean(enabled, false);

    setPanoVariable(CONFIG.variableSound, enabled);
    setMainVolume(enabled ? 1 : 0);

    window.setTimeout(function () {
      setMainVolume(enabled ? 1 : 0);
    }, 160);

    window.setTimeout(function () {
      setMainVolume(enabled ? 1 : 0);
    }, 380);

    syncState(true);

    window.setTimeout(function () {
      syncState(true);
    }, 80);

    window.setTimeout(function () {
      syncState(true);
    }, 240);
  }

  function toggleSound() {
    var currentValue = getSoundState();
    var nextValue = !currentValue;

    applySoundState(nextValue);
  }

  function requestFullscreen() {
    var el = document.documentElement;

    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) {
          document.exitFullscreen();
          return;
        }

        if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
          return;
        }
      }

      if (el.requestFullscreen) {
        el.requestFullscreen();
        return;
      }

      if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
        return;
      }

      if (el.msRequestFullscreen) {
        el.msRequestFullscreen();
        return;
      }
    } catch (error) {}
  }

  function iconSoundOn() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M4 9v6h4l6 5V4L8 9H4Z" fill="currentColor"/>'
      + '<path d="M17 8.5c1.25 1.8 1.25 5.2 0 7M20 6c2.5 3.8 2.5 8.2 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconSoundOff() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M4 9v6h4l6 5V4L8 9H4Z" fill="currentColor"/>'
      + '<path d="M18 9l4 6M22 9l-4 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
      + '<path d="M4 4l16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
      + '</svg>';
  }

  function iconFullscreen() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="M9 9 4.8 4.8M15 9l4.2-4.2M9 15l-4.2 4.2M15 15l4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
      + '</svg>';
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
      #im-stark-quick-actions,
      #im-stark-quick-actions *,
      #im-stark-quick-actions *::before,
      #im-stark-quick-actions *::after {
        box-sizing: border-box;
        font-family: "Inter", Arial, Helvetica, sans-serif;
      }

      #im-stark-quick-actions {
        --im-qa-primary: #F04A16;
        --im-qa-bg: rgba(14, 17, 19, 0.76);
        --im-qa-bg-hover: rgba(22, 25, 27, 0.88);
        --im-qa-border: rgba(255, 255, 255, 0.14);
        --im-qa-border-active: rgba(240, 74, 22, 0.58);

        position: fixed;
        right: ${CONFIG.desktopRight};
        top: ${CONFIG.desktopTop};
        transform: translateY(-50%);
        z-index: 1000;

        display: flex;
        flex-direction: column;
        gap: 12px;

        pointer-events: auto;
      }

      #im-stark-quick-actions .im-qa-btn {
        width: 58px;
        height: 58px;
        border-radius: 999px;

        display: inline-flex;
        align-items: center;
        justify-content: center;

        border: 1px solid var(--im-qa-border);
        background:
          linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015)),
          var(--im-qa-bg);

        color: #FFFFFF;

        box-shadow:
          0 16px 36px rgba(0, 0, 0, 0.34),
          inset 0 1px 0 rgba(255, 255, 255, 0.06);

        cursor: pointer;
        outline: none;

        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);

        transition:
          transform 220ms ease,
          background 220ms ease,
          border-color 220ms ease,
          color 220ms ease,
          box-shadow 220ms ease;
      }

      #im-stark-quick-actions .im-qa-btn:hover {
        transform: translateY(-2px);
        background:
          linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02)),
          var(--im-qa-bg-hover);
        border-color: rgba(255, 255, 255, 0.22);
        box-shadow:
          0 20px 44px rgba(0, 0, 0, 0.42),
          0 0 24px rgba(240, 74, 22, 0.12);
      }

      #im-stark-quick-actions .im-qa-btn:active {
        transform: scale(0.96);
      }

      #im-stark-quick-actions .im-qa-btn svg {
        width: 25px;
        height: 25px;
        display: block;
      }

      #im-stark-quick-actions .im-qa-btn.im-is-active {
        color: var(--im-qa-primary);
        border-color: var(--im-qa-border-active);
        box-shadow:
          0 18px 42px rgba(0, 0, 0, 0.38),
          0 0 28px rgba(240, 74, 22, 0.16);
      }

      #im-stark-quick-actions .im-qa-fullscreen.im-is-hidden {
        display: none !important;
      }

      @media (max-width: 900px) {
        #im-stark-quick-actions {
          right: ${CONFIG.mobileRight};
          top: ${CONFIG.mobileTop};
          transform: none;
          gap: 10px;
        }

        #im-stark-quick-actions .im-qa-btn {
          width: 52px;
          height: 52px;
        }

        #im-stark-quick-actions .im-qa-btn svg {
          width: 23px;
          height: 23px;
        }
      }
    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function createModule() {
    var existing = document.getElementById(MODULE_ID);

    if (existing) {
      return existing;
    }

    var wrap = document.createElement("div");
    wrap.id = MODULE_ID;

    wrap.innerHTML = ''
      + '<button type="button" class="im-qa-btn im-qa-sound" aria-label="Ativar áudio">'
      + iconSoundOn()
      + '</button>'
      + '<button type="button" class="im-qa-btn im-qa-fullscreen" aria-label="Ativar tela cheia">'
      + iconFullscreen()
      + '</button>';

    document.body.appendChild(wrap);

    return wrap;
  }

  function syncState(forceUpdate) {
    var wrap = document.getElementById(MODULE_ID);

    if (!wrap) {
      return;
    }

    var soundButton = wrap.querySelector(".im-qa-sound");
    var fullscreenButton = wrap.querySelector(".im-qa-fullscreen");
    var soundEnabled = getSoundState();

    if (soundButton && (forceUpdate || soundEnabled !== lastSoundState)) {
      lastSoundState = soundEnabled;

      soundButton.classList.toggle("im-is-active", soundEnabled);

      soundButton.innerHTML = soundEnabled ? iconSoundOff() : iconSoundOn();

      soundButton.setAttribute(
        "aria-label",
        soundEnabled ? "Desativar áudio" : "Ativar áudio"
      );

      soundButton.setAttribute(
        "title",
        soundEnabled ? "Desativar áudio" : "Ativar áudio"
      );
    }

    if (fullscreenButton) {
      fullscreenButton.classList.toggle("im-is-hidden", !canUseFullscreen());
    }
  }

  function installVariableListeners() {
    var player = getPlayer();

    if (!player || installVariableListeners._installed) {
      return;
    }

    installVariableListeners._installed = true;

    try {
      if (typeof player.on === "function") {
        player.on("varchanged_" + CONFIG.variableSound, function () {
          syncState(true);
        });
      }
    } catch (error) {}

    try {
      if (typeof player.addListener === "function") {
        player.addListener("varchanged_" + CONFIG.variableSound, function () {
          syncState(true);
        });
      }
    } catch (error) {}
  }

  function startPolling() {
    if (syncTimer) {
      return;
    }

    syncTimer = window.setInterval(function () {
      installVariableListeners();
      syncState(false);
    }, CONFIG.syncInterval);
  }

  function bindEvents(wrap) {
    if (!wrap || wrap.getAttribute("data-im-bound") === "true") {
      return;
    }

    wrap.setAttribute("data-im-bound", "true");

    wrap.addEventListener("click", function (event) {
      var soundButton = event.target.closest(".im-qa-sound");
      var fullscreenButton = event.target.closest(".im-qa-fullscreen");

      if (soundButton) {
        event.preventDefault();
        toggleSound();
        return;
      }

      if (fullscreenButton) {
        event.preventDefault();
        requestFullscreen();
      }
    });

    window.addEventListener("resize", function () {
      syncState(true);
    });

    document.addEventListener("fullscreenchange", function () {
      syncState(true);
    });

    document.addEventListener("webkitfullscreenchange", function () {
      syncState(true);
    });
  }

  function init() {
    injectStyle();

    var wrap = createModule();

    bindEvents(wrap);
    installVariableListeners();
    syncState(true);
    startPolling();

    window.setTimeout(function () {
      installVariableListeners();
      syncState(true);
    }, 300);

    window.setTimeout(function () {
      installVariableListeners();
      syncState(true);
    }, 900);

    window.setTimeout(function () {
      installVariableListeners();
      syncState(true);
    }, 1600);
  }

  init();
})();
		el = me._js_im_stark_share;
		(function () {
  "use strict";

  var MODULE_NAME = "ImStarkShare";
  var STYLE_ID = "im-stark-share-style";
  var TOAST_ID = "im-stark-share-toast";

  var CONFIG = {
    title: "Stark Auto Center",
    text: "Conheça a Stark Auto Center em um Tour Virtual 360°.",
    successMessage: "Link copiado",
    nativeShareMessage: "Compartilhar tour",
    toastDuration: 2200
  };

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    var css = `
      #im-stark-share-toast,
      #im-stark-share-toast *,
      #im-stark-share-toast *::before,
      #im-stark-share-toast *::after {
        box-sizing: border-box;
        font-family: "Inter", Arial, Helvetica, sans-serif;
      }

      #im-stark-share-toast {
        position: fixed;
        left: 50%;
        bottom: 34px;
        z-index: 1000002;

        min-width: 190px;
        max-width: calc(100vw - 42px);
        min-height: 54px;
        padding: 0 22px;

        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;

        border-radius: 999px;

        background:
          linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.018)),
          rgba(8, 10, 11, 0.86);

        border: 1px solid rgba(240, 74, 22, 0.42);

        box-shadow:
          0 18px 48px rgba(0, 0, 0, 0.42),
          0 0 26px rgba(240, 74, 22, 0.16),
          inset 0 1px 0 rgba(255, 255, 255, 0.06);

        color: #FFFFFF;

        font-size: 14px;
        line-height: 1;
        font-weight: 650;
        letter-spacing: 0.01em;

        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);

        opacity: 0;
        pointer-events: none;

        transform: translate(-50%, 14px) scale(0.98);

        transition:
          opacity 240ms ease,
          transform 240ms ease;
      }

      #im-stark-share-toast.im-is-visible {
        opacity: 1;
        transform: translate(-50%, 0) scale(1);
      }

      #im-stark-share-toast .im-share-toast-icon {
        width: 22px;
        height: 22px;

        display: inline-flex;
        align-items: center;
        justify-content: center;

        color: #F04A16;
      }

      #im-stark-share-toast .im-share-toast-icon svg {
        width: 22px;
        height: 22px;
        display: block;
      }

      @media (max-width: 900px) {
        #im-stark-share-toast {
          bottom: 24px;
          min-height: 50px;
          padding: 0 18px;
          font-size: 13px;
        }
      }
    `;

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.appendChild(document.createTextNode(css));
    document.head.appendChild(style);
  }

  function iconCheck() {
    return ''
      + '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">'
      + '<path d="M20 6 9 17l-5-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
      + '</svg>';
  }

  function getShareUrl() {
    try {
      return window.location.href;
    } catch (error) {
      return "";
    }
  }

  function createToast() {
    var existing = document.getElementById(TOAST_ID);

    if (existing) {
      return existing;
    }

    var toast = document.createElement("div");
    toast.id = TOAST_ID;
    toast.setAttribute("aria-live", "polite");

    toast.innerHTML = ''
      + '<span class="im-share-toast-icon">' + iconCheck() + '</span>'
      + '<span class="im-share-toast-text">' + CONFIG.successMessage + '</span>';

    document.body.appendChild(toast);

    return toast;
  }

  function showToast(message) {
    var toast = createToast();
    var text = toast.querySelector(".im-share-toast-text");

    if (text) {
      text.textContent = message || CONFIG.successMessage;
    }

    toast.classList.add("im-is-visible");

    window.clearTimeout(showToast._timer);

    showToast._timer = window.setTimeout(function () {
      toast.classList.remove("im-is-visible");
    }, CONFIG.toastDuration);
  }

  function copyWithFallback(text) {
    var textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.setAttribute("readonly", "readonly");

    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";

    document.body.appendChild(textarea);

    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    try {
      document.execCommand("copy");
    } catch (error) {}

    document.body.removeChild(textarea);

    showToast(CONFIG.successMessage);
  }

  function copyToClipboard(text) {
    if (!text) {
      return;
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        showToast(CONFIG.successMessage);
      }).catch(function () {
        copyWithFallback(text);
      });

      return;
    }

    copyWithFallback(text);
  }

  function share() {
    var url = getShareUrl();

    if (!url) {
      return;
    }

    if (navigator.share && typeof navigator.share === "function") {
      navigator.share({
        title: CONFIG.title,
        text: CONFIG.text,
        url: url
      }).catch(function () {
        copyToClipboard(url);
      });

      return;
    }

    copyToClipboard(url);
  }

  function bindGlobalClicks() {
    if (document.body.getAttribute("data-im-stark-share-bound") === "true") {
      return;
    }

    document.body.setAttribute("data-im-stark-share-bound", "true");

    document.addEventListener("click", function (event) {
      var button = event.target.closest(
        "[data-im-share], " +
        "[data-im-action='share'], " +
        "[data-im-quick-action='share'], " +
        ".im-stark-share, " +
        ".im-share-button, " +
        ".im-quick-share"
      );

      if (!button) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      share();
    }, true);
  }

  function init() {
    injectStyle();
    createToast();
    bindGlobalClicks();

    window[MODULE_NAME] = {
      share: share,
      copy: function () {
        copyToClipboard(getShareUrl());
      }
    };
  }

  init();
})();
		me._logo.logicBlock_visible();
		me._whatsapp.logicBlock_position();
		me._whatsapp.logicBlock_size();
		player.addListener('activehotspotchanged', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_stark_ref_access')) {
				for(var i = 0; i < hotspotTemplates['ht_stark_ref_access'].length; i++) {
					hotspotTemplates['ht_stark_ref_access'][i].ggEvent_activehotspotchanged();
				}
			}
		});
		player.addListener('changenode', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_stark_ref_access')) {
				for(var i = 0; i < hotspotTemplates['ht_stark_ref_access'].length; i++) {
					hotspotTemplates['ht_stark_ref_access'][i].ggEvent_changenode();
				}
			}
		});
		player.addListener('configloaded', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_stark_ref_access')) {
				for(var i = 0; i < hotspotTemplates['ht_stark_ref_access'].length; i++) {
					hotspotTemplates['ht_stark_ref_access'][i].ggEvent_configloaded();
				}
			}
		});
		player.addListener('hotspotsupdated', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_stark_intro')) {
				for(var i = 0; i < hotspotTemplates['ht_stark_intro'].length; i++) {
					hotspotTemplates['ht_stark_intro'][i].ggEvent_hotspotsupdated();
				}
			}
			if (hotspotTemplates.hasOwnProperty('ht_stark_ref_access')) {
				for(var i = 0; i < hotspotTemplates['ht_stark_ref_access'].length; i++) {
					hotspotTemplates['ht_stark_ref_access'][i].ggEvent_hotspotsupdated();
				}
			}
		});
		player.addListener('sizechanged', function(event) {
			if (hotspotTemplates.hasOwnProperty('ht_stark_nav')) {
				for(var i = 0; i < hotspotTemplates['ht_stark_nav'].length; i++) {
					hotspotTemplates['ht_stark_nav'][i].ggEvent_sizechanged();
				}
			}
			if (hotspotTemplates.hasOwnProperty('ht_stark_intro')) {
				for(var i = 0; i < hotspotTemplates['ht_stark_intro'].length; i++) {
					hotspotTemplates['ht_stark_intro'][i].ggEvent_sizechanged();
				}
			}
			me._logo.logicBlock_visible();
			me._whatsapp.logicBlock_position();
			me._whatsapp.logicBlock_size();
		});
	};
	function SkinHotspotClass_ht_stark_ref_access(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_stark_ref_access=document.createElement('div');
		el.ggId="ht_stark_ref_access";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_stark_ref_access.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_stark_ref_access.onclick=function (e) {
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_ref_access.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_ref_access.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_stark_ref_access']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_ref_access.onmouseleave=function (e) {
			me.elementMouseOver['ht_stark_ref_access']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
			player.setActiveHotspot(null);
		}
		me._ht_stark_ref_access.ggUpdatePosition=function (useTransition) {
		}
		el=me._ref_root=document.createElement('div');
		el.ggId="ref_root";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle im-ref-root";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='bottom : 0px;';
		hs+='height : 300px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 300px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ref_root.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_root.ggUpdatePosition=function (useTransition) {
		}
		el=me._ref_line=document.createElement('div');
		el.ggId="ref_line";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle im-ref-line";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='bottom : 0px;';
		hs+='height : 62px;';
		hs+='left : 6px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 2px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ref_line.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_line.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((Math.min(Math.min(me.hotspot.pxp, 100 - me.hotspot.pxp), Math.min(me.hotspot.pyp, 100 - me.hotspot.pyp)) > 30)) && 
				((Math.min(Math.min(me.hotspot.pxp, 100 - me.hotspot.pxp), Math.min(me.hotspot.pyp, 100 - me.hotspot.pyp)) < 70))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._ref_line.ggCurrentLogicStateSize != newLogicStateSize) {
				me._ref_line.ggCurrentLogicStateSize = newLogicStateSize;
				me._ref_line.style.transition='width 500ms ease 0ms, height 500ms ease 0ms';
				if (me._ref_line.ggCurrentLogicStateSize == 0) {
					me._ref_line.style.width='2px';
					me._ref_line.style.height='122px';
					setTimeout(function() {skin.updateSize(me._ref_line);}, 550);
				}
				else {
					me._ref_line.style.width='2px';
					me._ref_line.style.height='62px';
					setTimeout(function() {skin.updateSize(me._ref_line);}, 550);
				}
			}
		}
		me._ref_line.logicBlock_size();
		me._ref_line.ggUpdatePosition=function (useTransition) {
		}
		me._ref_root.appendChild(me._ref_line);
		el=me._ref_ground=document.createElement('div');
		el.ggId="ref_ground";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle im-ref-ground";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='bottom : 0px;';
		hs+='height : 14px;';
		hs+='left : 0px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 14px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ref_ground.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_ground.ggUpdatePosition=function (useTransition) {
		}
		el=me._ref_ground_ripple=document.createElement('div');
		el.ggId="ref_ground_ripple";
		el.ggDx=0;
		el.ggDy=12;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle im-ref-ground-ripple";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='height : 22px;';
		hs+='left : calc(50% - ((62px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((22px + 0px) / 2) + 12px);';
		hs+='visibility : inherit;';
		hs+='width : 62px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ref_ground_ripple.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_ground_ripple.ggUpdatePosition=function (useTransition) {
		}
		me._ref_ground.appendChild(me._ref_ground_ripple);
		me._ref_root.appendChild(me._ref_ground);
		el=me._ref_label=document.createElement('div');
		els=me._ref_label__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_label";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text im-ref-label";
		el.ggType='text';
		hs ='';
		hs+='bottom : 122px;';
		hs+='color : #000000;';
		hs+='height : auto;';
		hs+='left : 18px;';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='visibility : hidden;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='text-align: left;';
		hs+='white-space: pre;';
		hs+='padding: 10px 15px 10px 20px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._ref_label.ggUpdateText=function() {
			var params = [];
			var hs = player._("", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_label.ggUpdateText();
		el.appendChild(els);
		me._ref_label.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_label.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((Math.min(Math.min(me.hotspot.pxp, 100 - me.hotspot.pxp), Math.min(me.hotspot.pyp, 100 - me.hotspot.pyp)) > 30)) && 
				((Math.min(Math.min(me.hotspot.pxp, 100 - me.hotspot.pxp), Math.min(me.hotspot.pyp, 100 - me.hotspot.pyp)) < 70))
			)
			{
				newLogicStateAlpha = 0;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._ref_label.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._ref_label.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._ref_label.style.transition='opacity 1000ms ease-in 1000ms';
				if (me._ref_label.ggCurrentLogicStateAlpha == 0) {
					me._ref_label.style.visibility=me._ref_label.ggVisible?'inherit':'hidden';
					me._ref_label.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._ref_label.style.opacity == 0.0) { me._ref_label.style.visibility="hidden"; } }, 2005);
					me._ref_label.style.opacity=0;
				}
			}
		}
		me._ref_label.logicBlock_alpha();
		me._ref_label.logicBlock_text = function() {
			var newLogicStateText;
			if (
				((me.hotspot.id == "info_paes"))
			)
			{
				newLogicStateText = 0;
			}
			else if (
				((me.hotspot.id == "info_radial"))
			)
			{
				newLogicStateText = 1;
			}
			else if (
				((me.hotspot.id == "info_estado"))
			)
			{
				newLogicStateText = 2;
			}
			else if (
				((me.hotspot.id == "info_salim"))
			)
			{
				newLogicStateText = 3;
			}
			else {
				newLogicStateText = -1;
			}
			if (me._ref_label.ggCurrentLogicStateText != newLogicStateText) {
				me._ref_label.ggCurrentLogicStateText = newLogicStateText;
				me._ref_label.style.transition='opacity 1000ms ease-in 1000ms';
				if (me._ref_label.ggCurrentLogicStateText == 0) {
					if (me._ref_label.ggUpdateText) {
					me._ref_label.ggUpdateText=function() {
						var params = [];
						var hs = player._("AV. PAES DE BARROS", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_label.ggUpdateText();
					} else {
						if (me._ref_label.ggUpdatePosition) me._ref_label.ggUpdatePosition();
					}
				}
				else if (me._ref_label.ggCurrentLogicStateText == 1) {
					if (me._ref_label.ggUpdateText) {
					me._ref_label.ggUpdateText=function() {
						var params = [];
						var hs = player._("RADIAL LESTE", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_label.ggUpdateText();
					} else {
						if (me._ref_label.ggUpdatePosition) me._ref_label.ggUpdatePosition();
					}
				}
				else if (me._ref_label.ggCurrentLogicStateText == 2) {
					if (me._ref_label.ggUpdateText) {
					me._ref_label.ggUpdateText=function() {
						var params = [];
						var hs = player._("AV. DO ESTADO", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_label.ggUpdateText();
					} else {
						if (me._ref_label.ggUpdatePosition) me._ref_label.ggUpdatePosition();
					}
				}
				else if (me._ref_label.ggCurrentLogicStateText == 3) {
					if (me._ref_label.ggUpdateText) {
					me._ref_label.ggUpdateText=function() {
						var params = [];
						var hs = player._("AV. SALIM FARAH MALUF", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_label.ggUpdateText();
					} else {
						if (me._ref_label.ggUpdatePosition) me._ref_label.ggUpdatePosition();
					}
				}
				else {
					if (me._ref_label.ggUpdateText) {
					me._ref_label.ggUpdateText=function() {
						var params = [];
						var hs = player._("", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_label.ggUpdateText();
					} else {
						if (me._ref_label.ggUpdatePosition) me._ref_label.ggUpdatePosition();
					}
				}
			}
		}
		me._ref_label.logicBlock_text();
		me._ref_label.ggUpdatePosition=function (useTransition) {
		}
		me._ref_root.appendChild(me._ref_label);
		el=me._ref_card=document.createElement('div');
		el.ggId="ref_card";
		el.ggDy=10;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle im-ref-card";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='height : 140px;';
		hs+='left : 18px;';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((140px + 0px) / 2) + 10px);';
		hs+='visibility : inherit;';
		hs+='width : 236px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ref_card.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card.ggUpdatePosition=function (useTransition) {
		}
		el=me._ref_card_desc=document.createElement('div');
		els=me._ref_card_desc__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_card_desc";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text im-ref-card-desc";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 48px;';
		hs+='left : 27px;';
		hs+='position : absolute;';
		hs+='top : 37px;';
		hs+='visibility : inherit;';
		hs+='width : 190px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre-line;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._ref_card_desc.ggUpdateText=function() {
			var params = [];
			var hs = player._("", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_card_desc.ggUpdateText();
		el.appendChild(els);
		me._ref_card_desc.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_desc.logicBlock_text = function() {
			var newLogicStateText;
			if (
				((me.hotspot.id == "info_paes"))
			)
			{
				newLogicStateText = 0;
			}
			else if (
				((me.hotspot.id == "info_radial"))
			)
			{
				newLogicStateText = 1;
			}
			else if (
				((me.hotspot.id == "info_salim"))
			)
			{
				newLogicStateText = 2;
			}
			else if (
				((me.hotspot.id == "info_estado"))
			)
			{
				newLogicStateText = 3;
			}
			else {
				newLogicStateText = -1;
			}
			if (me._ref_card_desc.ggCurrentLogicStateText != newLogicStateText) {
				me._ref_card_desc.ggCurrentLogicStateText = newLogicStateText;
				me._ref_card_desc.style.transition='';
				if (me._ref_card_desc.ggCurrentLogicStateText == 0) {
					if (me._ref_card_desc.ggUpdateText) {
					me._ref_card_desc.ggUpdateText=function() {
						var params = [];
						var hs = player._("Uma das principais avenidas da Mooca, refer\xeancia f\xe1cil para chegar at\xe9 n\xf3s.", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_desc.ggUpdateText();
					} else {
						if (me._ref_card_desc.ggUpdatePosition) me._ref_card_desc.ggUpdatePosition();
					}
				}
				else if (me._ref_card_desc.ggCurrentLogicStateText == 1) {
					if (me._ref_card_desc.ggUpdateText) {
					me._ref_card_desc.ggUpdateText=function() {
						var params = [];
						var hs = player._("Acesso estrat\xe9gico para quem vem do Centro, Tatuap\xe9 e regi\xf5es pr\xf3ximas.", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_desc.ggUpdateText();
					} else {
						if (me._ref_card_desc.ggUpdatePosition) me._ref_card_desc.ggUpdatePosition();
					}
				}
				else if (me._ref_card_desc.ggCurrentLogicStateText == 2) {
					if (me._ref_card_desc.ggUpdateText) {
					me._ref_card_desc.ggUpdateText=function() {
						var params = [];
						var hs = player._("Acesso r\xe1pido para quem vem das vias expressas e regi\xe3o da Zona Leste.", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_desc.ggUpdateText();
					} else {
						if (me._ref_card_desc.ggUpdatePosition) me._ref_card_desc.ggUpdatePosition();
					}
				}
				else if (me._ref_card_desc.ggCurrentLogicStateText == 3) {
					if (me._ref_card_desc.ggUpdateText) {
					me._ref_card_desc.ggUpdateText=function() {
						var params = [];
						var hs = player._("Alternativa de acesso para quem vem de regi\xf5es centrais ou do ABC.", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_desc.ggUpdateText();
					} else {
						if (me._ref_card_desc.ggUpdatePosition) me._ref_card_desc.ggUpdatePosition();
					}
				}
				else {
					if (me._ref_card_desc.ggUpdateText) {
					me._ref_card_desc.ggUpdateText=function() {
						var params = [];
						var hs = player._("", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_desc.ggUpdateText();
					} else {
						if (me._ref_card_desc.ggUpdatePosition) me._ref_card_desc.ggUpdatePosition();
					}
				}
			}
		}
		me._ref_card_desc.logicBlock_text();
		me._ref_card_desc.ggUpdatePosition=function (useTransition) {
		}
		me._ref_card.appendChild(me._ref_card_desc);
		el=me._ref_card_title=document.createElement('div');
		els=me._ref_card_title__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_card_title";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text im-ref-card-title";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 48px;';
		hs+='left : 27px;';
		hs+='position : absolute;';
		hs+='top : 0px;';
		hs+='visibility : inherit;';
		hs+='width : 190px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._ref_card_title.ggUpdateText=function() {
			var params = [];
			var hs = player._("", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_card_title.ggUpdateText();
		el.appendChild(els);
		me._ref_card_title.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_title.logicBlock_text = function() {
			var newLogicStateText;
			if (
				((me.hotspot.id == "info_paes"))
			)
			{
				newLogicStateText = 0;
			}
			else if (
				((me.hotspot.id == "info_radial"))
			)
			{
				newLogicStateText = 1;
			}
			else if (
				((me.hotspot.id == "info_salim"))
			)
			{
				newLogicStateText = 2;
			}
			else if (
				((me.hotspot.id == "info_estado"))
			)
			{
				newLogicStateText = 3;
			}
			else {
				newLogicStateText = -1;
			}
			if (me._ref_card_title.ggCurrentLogicStateText != newLogicStateText) {
				me._ref_card_title.ggCurrentLogicStateText = newLogicStateText;
				me._ref_card_title.style.transition='';
				if (me._ref_card_title.ggCurrentLogicStateText == 0) {
					if (me._ref_card_title.ggUpdateText) {
					me._ref_card_title.ggUpdateText=function() {
						var params = [];
						var hs = player._("AV. PAES DE BARROS", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_title.ggUpdateText();
					} else {
						if (me._ref_card_title.ggUpdatePosition) me._ref_card_title.ggUpdatePosition();
					}
				}
				else if (me._ref_card_title.ggCurrentLogicStateText == 1) {
					if (me._ref_card_title.ggUpdateText) {
					me._ref_card_title.ggUpdateText=function() {
						var params = [];
						var hs = player._("RADIAL LESTE", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_title.ggUpdateText();
					} else {
						if (me._ref_card_title.ggUpdatePosition) me._ref_card_title.ggUpdatePosition();
					}
				}
				else if (me._ref_card_title.ggCurrentLogicStateText == 2) {
					if (me._ref_card_title.ggUpdateText) {
					me._ref_card_title.ggUpdateText=function() {
						var params = [];
						var hs = player._("AV. SALIM FARAH MALUF", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_title.ggUpdateText();
					} else {
						if (me._ref_card_title.ggUpdatePosition) me._ref_card_title.ggUpdatePosition();
					}
				}
				else if (me._ref_card_title.ggCurrentLogicStateText == 3) {
					if (me._ref_card_title.ggUpdateText) {
					me._ref_card_title.ggUpdateText=function() {
						var params = [];
						var hs = player._("AV. DO ESTADO", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_title.ggUpdateText();
					} else {
						if (me._ref_card_title.ggUpdatePosition) me._ref_card_title.ggUpdatePosition();
					}
				}
				else {
					if (me._ref_card_title.ggUpdateText) {
					me._ref_card_title.ggUpdateText=function() {
						var params = [];
						var hs = player._("", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_title.ggUpdateText();
					} else {
						if (me._ref_card_title.ggUpdatePosition) me._ref_card_title.ggUpdatePosition();
					}
				}
			}
		}
		me._ref_card_title.logicBlock_text();
		me._ref_card_title.ggUpdatePosition=function (useTransition) {
		}
		me._ref_card.appendChild(me._ref_card_title);
		el=me._ref_card_meta=document.createElement('div');
		el.ggId="ref_card_meta";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle im-ref-card-meta";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='bottom : 10px;';
		hs+='height : 30px;';
		hs+='left : calc(50% - ((150px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 150px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ref_card_meta.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_meta.ggUpdatePosition=function (useTransition) {
		}
		el=me._ref_card_distance=document.createElement('div');
		els=me._ref_card_distance__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_card_distance";
		el.ggDx=-42;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text im-ref-card-badge";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 30px;';
		hs+='left : calc(50% - ((60px + 0px) / 2) - 42px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((30px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 60px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._ref_card_distance.ggUpdateText=function() {
			var params = [];
			var hs = player._("", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_card_distance.ggUpdateText();
		el.appendChild(els);
		me._ref_card_distance.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_distance.logicBlock_text = function() {
			var newLogicStateText;
			if (
				((me.hotspot.id == "info_paes"))
			)
			{
				newLogicStateText = 0;
			}
			else if (
				((me.hotspot.id == "info_salim"))
			)
			{
				newLogicStateText = 1;
			}
			else if (
				((me.hotspot.id == "info_estado"))
			)
			{
				newLogicStateText = 2;
			}
			else if (
				((me.hotspot.id == "info_radial"))
			)
			{
				newLogicStateText = 3;
			}
			else {
				newLogicStateText = -1;
			}
			if (me._ref_card_distance.ggCurrentLogicStateText != newLogicStateText) {
				me._ref_card_distance.ggCurrentLogicStateText = newLogicStateText;
				me._ref_card_distance.style.transition='';
				if (me._ref_card_distance.ggCurrentLogicStateText == 0) {
					if (me._ref_card_distance.ggUpdateText) {
					me._ref_card_distance.ggUpdateText=function() {
						var params = [];
						var hs = player._("1,2 km", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_distance.ggUpdateText();
					} else {
						if (me._ref_card_distance.ggUpdatePosition) me._ref_card_distance.ggUpdatePosition();
					}
				}
				else if (me._ref_card_distance.ggCurrentLogicStateText == 1) {
					if (me._ref_card_distance.ggUpdateText) {
					me._ref_card_distance.ggUpdateText=function() {
						var params = [];
						var hs = player._("8,7 km", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_distance.ggUpdateText();
					} else {
						if (me._ref_card_distance.ggUpdatePosition) me._ref_card_distance.ggUpdatePosition();
					}
				}
				else if (me._ref_card_distance.ggCurrentLogicStateText == 2) {
					if (me._ref_card_distance.ggUpdateText) {
					me._ref_card_distance.ggUpdateText=function() {
						var params = [];
						var hs = player._("6,5 km", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_distance.ggUpdateText();
					} else {
						if (me._ref_card_distance.ggUpdatePosition) me._ref_card_distance.ggUpdatePosition();
					}
				}
				else if (me._ref_card_distance.ggCurrentLogicStateText == 3) {
					if (me._ref_card_distance.ggUpdateText) {
					me._ref_card_distance.ggUpdateText=function() {
						var params = [];
						var hs = player._("4,2 km", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_distance.ggUpdateText();
					} else {
						if (me._ref_card_distance.ggUpdatePosition) me._ref_card_distance.ggUpdatePosition();
					}
				}
				else {
					if (me._ref_card_distance.ggUpdateText) {
					me._ref_card_distance.ggUpdateText=function() {
						var params = [];
						var hs = player._("", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_distance.ggUpdateText();
					} else {
						if (me._ref_card_distance.ggUpdatePosition) me._ref_card_distance.ggUpdatePosition();
					}
				}
			}
		}
		me._ref_card_distance.logicBlock_text();
		me._ref_card_distance.ggUpdatePosition=function (useTransition) {
		}
		me._ref_card_meta.appendChild(me._ref_card_distance);
		el=me._ref_card_car=document.createElement('div');
		els=me._ref_card_car__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_card_car";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text im-ref-card-car";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 15px;';
		hs+='left : calc(50% - ((30px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((15px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 30px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._ref_card_car.ggUpdateText=function() {
			var params = [];
			var hs = player._("\ud83d\ude97", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_card_car.ggUpdateText();
		el.appendChild(els);
		me._ref_card_car.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_car.ggUpdatePosition=function (useTransition) {
		}
		me._ref_card_meta.appendChild(me._ref_card_car);
		el=me._ref_card_time=document.createElement('div');
		els=me._ref_card_time__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_card_time";
		el.ggDx=40;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text im-ref-card-badge";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 30px;';
		hs+='left : calc(50% - ((60px + 0px) / 2) + 40px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((30px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 60px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		els.setAttribute('style',hs);
		me._ref_card_time.ggUpdateText=function() {
			var params = [];
			var hs = player._("", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_card_time.ggUpdateText();
		el.appendChild(els);
		me._ref_card_time.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_time.logicBlock_text = function() {
			var newLogicStateText;
			if (
				((me.hotspot.id == "info_paes"))
			)
			{
				newLogicStateText = 0;
			}
			else if (
				((me.hotspot.id == "info_salim"))
			)
			{
				newLogicStateText = 1;
			}
			else if (
				((me.hotspot.id == "info_radial"))
			)
			{
				newLogicStateText = 2;
			}
			else if (
				((me.hotspot.id == "info_estado"))
			)
			{
				newLogicStateText = 3;
			}
			else {
				newLogicStateText = -1;
			}
			if (me._ref_card_time.ggCurrentLogicStateText != newLogicStateText) {
				me._ref_card_time.ggCurrentLogicStateText = newLogicStateText;
				me._ref_card_time.style.transition='';
				if (me._ref_card_time.ggCurrentLogicStateText == 0) {
					if (me._ref_card_time.ggUpdateText) {
					me._ref_card_time.ggUpdateText=function() {
						var params = [];
						var hs = player._("3 min", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_time.ggUpdateText();
					} else {
						if (me._ref_card_time.ggUpdatePosition) me._ref_card_time.ggUpdatePosition();
					}
				}
				else if (me._ref_card_time.ggCurrentLogicStateText == 1) {
					if (me._ref_card_time.ggUpdateText) {
					me._ref_card_time.ggUpdateText=function() {
						var params = [];
						var hs = player._("18 min", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_time.ggUpdateText();
					} else {
						if (me._ref_card_time.ggUpdatePosition) me._ref_card_time.ggUpdatePosition();
					}
				}
				else if (me._ref_card_time.ggCurrentLogicStateText == 2) {
					if (me._ref_card_time.ggUpdateText) {
					me._ref_card_time.ggUpdateText=function() {
						var params = [];
						var hs = player._("10 min", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_time.ggUpdateText();
					} else {
						if (me._ref_card_time.ggUpdatePosition) me._ref_card_time.ggUpdatePosition();
					}
				}
				else if (me._ref_card_time.ggCurrentLogicStateText == 3) {
					if (me._ref_card_time.ggUpdateText) {
					me._ref_card_time.ggUpdateText=function() {
						var params = [];
						var hs = player._("14 min", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_time.ggUpdateText();
					} else {
						if (me._ref_card_time.ggUpdatePosition) me._ref_card_time.ggUpdatePosition();
					}
				}
				else {
					if (me._ref_card_time.ggUpdateText) {
					me._ref_card_time.ggUpdateText=function() {
						var params = [];
						var hs = player._("", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_card_time.ggUpdateText();
					} else {
						if (me._ref_card_time.ggUpdatePosition) me._ref_card_time.ggUpdatePosition();
					}
				}
			}
		}
		me._ref_card_time.logicBlock_text();
		me._ref_card_time.ggUpdatePosition=function (useTransition) {
		}
		me._ref_card_meta.appendChild(me._ref_card_time);
		me._ref_card.appendChild(me._ref_card_meta);
		me._ref_root.appendChild(me._ref_card);
		el=me._ref_icon=document.createElement('div');
		els=me._ref_icon__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_icon";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text im-ref-icon";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='bottom : 55px;';
		hs+='color : #000000;';
		hs+='height : 48px;';
		hs+='left : -17px;';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 48px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: 100%;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._ref_icon.ggUpdateText=function() {
			var params = [];
			var hs = player._("", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_icon.ggUpdateText();
		el.appendChild(els);
		me._ref_icon.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_icon.logicBlock_position = function() {
			var newLogicStatePosition;
			if (
				((Math.min(Math.min(me.hotspot.pxp, 100 - me.hotspot.pxp), Math.min(me.hotspot.pyp, 100 - me.hotspot.pyp)) > 30)) && 
				((Math.min(Math.min(me.hotspot.pxp, 100 - me.hotspot.pxp), Math.min(me.hotspot.pyp, 100 - me.hotspot.pyp)) < 70))
			)
			{
				newLogicStatePosition = 0;
			}
			else {
				newLogicStatePosition = -1;
			}
			if (me._ref_icon.ggCurrentLogicStatePosition != newLogicStatePosition) {
				me._ref_icon.ggCurrentLogicStatePosition = newLogicStatePosition;
				me._ref_icon.style.transition='left 500ms ease 0ms, bottom 500ms ease 0ms';
				if (me._ref_icon.ggCurrentLogicStatePosition == 0) {
					me._ref_icon.style.left='-17px';
					me._ref_icon.style.bottom='115px';
				}
				else {
					me._ref_icon.style.left='-17px';
					me._ref_icon.style.bottom='55px';
				}
			}
		}
		me._ref_icon.logicBlock_position();
		me._ref_icon.logicBlock_text = function() {
			var newLogicStateText;
			if (
				((me.hotspot.id == "info_estado"))
			)
			{
				newLogicStateText = 0;
			}
			else if (
				((me.hotspot.id == "info_paes"))
			)
			{
				newLogicStateText = 1;
			}
			else if (
				((me.hotspot.id == "info_radial"))
			)
			{
				newLogicStateText = 2;
			}
			else if (
				((me.hotspot.id == "info_salim"))
			)
			{
				newLogicStateText = 3;
			}
			else {
				newLogicStateText = -1;
			}
			if (me._ref_icon.ggCurrentLogicStateText != newLogicStateText) {
				me._ref_icon.ggCurrentLogicStateText = newLogicStateText;
				me._ref_icon.style.transition='left 500ms ease 0ms, bottom 500ms ease 0ms';
				if (me._ref_icon.ggCurrentLogicStateText == 0) {
					if (me._ref_icon.ggUpdateText) {
					me._ref_icon.ggUpdateText=function() {
						var params = [];
						var hs = player._("\u2197", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_icon.ggUpdateText();
					} else {
						if (me._ref_icon.ggUpdatePosition) me._ref_icon.ggUpdatePosition();
					}
				}
				else if (me._ref_icon.ggCurrentLogicStateText == 1) {
					if (me._ref_icon.ggUpdateText) {
					me._ref_icon.ggUpdateText=function() {
						var params = [];
						var hs = player._("\u2196", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_icon.ggUpdateText();
					} else {
						if (me._ref_icon.ggUpdatePosition) me._ref_icon.ggUpdatePosition();
					}
				}
				else if (me._ref_icon.ggCurrentLogicStateText == 2) {
					if (me._ref_icon.ggUpdateText) {
					me._ref_icon.ggUpdateText=function() {
						var params = [];
						var hs = player._("\u2197", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_icon.ggUpdateText();
					} else {
						if (me._ref_icon.ggUpdatePosition) me._ref_icon.ggUpdatePosition();
					}
				}
				else if (me._ref_icon.ggCurrentLogicStateText == 3) {
					if (me._ref_icon.ggUpdateText) {
					me._ref_icon.ggUpdateText=function() {
						var params = [];
						var hs = player._("\u2197", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_icon.ggUpdateText();
					} else {
						if (me._ref_icon.ggUpdatePosition) me._ref_icon.ggUpdatePosition();
					}
				}
				else {
					if (me._ref_icon.ggUpdateText) {
					me._ref_icon.ggUpdateText=function() {
						var params = [];
						var hs = player._("", params);
						if (hs!=this.ggText) {
							this.ggText=hs;
							this.ggTextDiv.innerHTML=hs;
							if (this.ggUpdatePosition) this.ggUpdatePosition();
						}
					}
					me._ref_icon.ggUpdateText();
					} else {
						if (me._ref_icon.ggUpdatePosition) me._ref_icon.ggUpdatePosition();
					}
				}
			}
		}
		me._ref_icon.logicBlock_text();
		me._ref_icon.ggUpdatePosition=function (useTransition) {
		}
		me._ref_root.appendChild(me._ref_icon);
		me._ht_stark_ref_access.appendChild(me._ref_root);
		me.elementMouseOver['ht_stark_ref_access']=false;
		me._ref_line.logicBlock_size();
		me._ref_label.logicBlock_alpha();
		me._ref_label.logicBlock_text();
		me._ref_card_desc.logicBlock_text();
		me._ref_card_title.logicBlock_text();
		me._ref_card_distance.logicBlock_text();
		me._ref_card_time.logicBlock_text();
		me._ref_icon.logicBlock_position();
		me._ref_icon.logicBlock_text();
			me.ggEvent_activehotspotchanged=function() {
				me._ref_label.logicBlock_text();
				me._ref_card_desc.logicBlock_text();
				me._ref_card_title.logicBlock_text();
				me._ref_card_distance.logicBlock_text();
				me._ref_card_time.logicBlock_text();
				me._ref_icon.logicBlock_text();
			};
			me.ggEvent_changenode=function() {
				me._ref_label.logicBlock_text();
				me._ref_card_desc.logicBlock_text();
				me._ref_card_title.logicBlock_text();
				me._ref_card_distance.logicBlock_text();
				me._ref_card_time.logicBlock_text();
				me._ref_icon.logicBlock_text();
			};
			me.ggEvent_configloaded=function() {
				me._ref_label.logicBlock_text();
				me._ref_card_desc.logicBlock_text();
				me._ref_card_title.logicBlock_text();
				me._ref_card_distance.logicBlock_text();
				me._ref_card_time.logicBlock_text();
				me._ref_icon.logicBlock_text();
			};
			me.ggEvent_hotspotsupdated=function() {
				me._ref_line.logicBlock_size();
				me._ref_label.logicBlock_alpha();
				me._ref_icon.logicBlock_position();
			};
			me.__div = me._ht_stark_ref_access;
	};
	function SkinHotspotClass_ht_stark_intro(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_stark_intro=document.createElement('div');
		el.ggId="ht_stark_intro";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 71px;';
		hs+='position : absolute;';
		hs+='top : 220px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		hs+='transform-style: preserve-3d;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_stark_intro.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_stark_intro.logicBlock_scaling = function() {
			var newLogicStateScaling;
			if (
				((player.getViewerSize(true).width < 900))
			)
			{
				newLogicStateScaling = 0;
			}
			else {
				newLogicStateScaling = -1;
			}
			if (me._ht_stark_intro.ggCurrentLogicStateScaling != newLogicStateScaling) {
				me._ht_stark_intro.ggCurrentLogicStateScaling = newLogicStateScaling;
				me._ht_stark_intro.style.transition='transform 0s';
				if (me._ht_stark_intro.ggCurrentLogicStateScaling == 0) {
					me._ht_stark_intro.ggParameter.sx = 0.8;
					me._ht_stark_intro.ggParameter.sy = 0.8;
					me._ht_stark_intro.style.transform=parameterToTransform(me._ht_stark_intro.ggParameter);
					skin.updateSize(me._ht_stark_intro);
				}
				else {
					me._ht_stark_intro.ggParameter.sx = 1;
					me._ht_stark_intro.ggParameter.sy = 1;
					me._ht_stark_intro.style.transform=parameterToTransform(me._ht_stark_intro.ggParameter);
					skin.updateSize(me._ht_stark_intro);
				}
			}
		}
		me._ht_stark_intro.logicBlock_scaling();
		me._ht_stark_intro.onclick=function (e) {
			player.openNext(player._(me.hotspot.url),player._(me.hotspot.target));
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_intro.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_intro.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_stark_intro']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_intro.onmouseleave=function (e) {
			me.elementMouseOver['ht_stark_intro']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
			player.setActiveHotspot(null);
		}
		me._ht_stark_intro.ggUpdatePosition=function (useTransition) {
		}
		el=me._image_1=document.createElement('div');
		els=me._image_1__img=document.createElement('img');
		els.className='ggskin ggskin_image_1';
		hs=basePath + 'images/image_1.webp';
		els.setAttribute('src',hs);
		els.ggNormalSrc=hs;
		hs ='';
		hs += 'position: absolute;top: 0px;left: 0px;width: 100%;height: 100%;-webkit-user-drag:none;pointer-events:none;;';
		els.setAttribute('style', hs);
		els.className='ggskin ggskin_image';
		els['ondragstart']=function() { return false; };
		player.checkLoaded.push(els);
		el.appendChild(els);
		el.ggSubElement = els;
		el.ggId="Image 1";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_image ";
		el.ggType='image';
		hs ='';
		hs+='bottom : 0px;';
		hs+='cursor : pointer;';
		hs+='height : 75px;';
		hs+='left : calc(50% - ((56px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 56px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._image_1.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._image_1.ggUpdatePosition=function (useTransition) {
		}
		me._ht_stark_intro.appendChild(me._image_1);
		el=me._ref_card_stark_intro=document.createElement('div');
		el.ggId="ref_card_stark_intro";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle ";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='bottom : 100px;';
		hs+='height : 110px;';
		hs+='left : calc(50% - ((245px + 0px) / 2) + 0px);';
		hs+='opacity : 0;';
		hs+='position : absolute;';
		hs+='visibility : hidden;';
		hs+='width : 245px;';
		hs+='pointer-events:auto;';
		hs+='background: linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015)), rgba(10, 14, 16, 0.94) !important; border: 1px solid rgba(255, 255, 255, 0.14) !important; border-radius: 18px !important; box-shadow: 0 18px 42px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ref_card_stark_intro.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_stark_intro.logicBlock_alpha = function() {
			var newLogicStateAlpha;
			if (
				((player.getViewerSize(true).width > 900))
			)
			{
				newLogicStateAlpha = 0;
			}
			else if (
				((player.getViewerSize(true).width < 900)) && 
				((Math.min(Math.min(me.hotspot.pxp, 100 - me.hotspot.pxp), Math.min(me.hotspot.pyp, 100 - me.hotspot.pyp)) > 40)) && 
				((Math.min(Math.min(me.hotspot.pxp, 100 - me.hotspot.pxp), Math.min(me.hotspot.pyp, 100 - me.hotspot.pyp)) < 60))
			)
			{
				newLogicStateAlpha = 1;
			}
			else {
				newLogicStateAlpha = -1;
			}
			if (me._ref_card_stark_intro.ggCurrentLogicStateAlpha != newLogicStateAlpha) {
				me._ref_card_stark_intro.ggCurrentLogicStateAlpha = newLogicStateAlpha;
				me._ref_card_stark_intro.style.transition='opacity 500ms ease 0ms';
				if (me._ref_card_stark_intro.ggCurrentLogicStateAlpha == 0) {
					me._ref_card_stark_intro.style.visibility=me._ref_card_stark_intro.ggVisible?'inherit':'hidden';
					me._ref_card_stark_intro.style.opacity=1;
				}
				else if (me._ref_card_stark_intro.ggCurrentLogicStateAlpha == 1) {
					me._ref_card_stark_intro.style.visibility=me._ref_card_stark_intro.ggVisible?'inherit':'hidden';
					me._ref_card_stark_intro.style.opacity=1;
				}
				else {
					setTimeout(function() { if (me._ref_card_stark_intro.style.opacity == 0.0) { me._ref_card_stark_intro.style.visibility="hidden"; } }, 505);
					me._ref_card_stark_intro.style.opacity=0;
				}
			}
		}
		me._ref_card_stark_intro.logicBlock_alpha();
		me._ref_card_stark_intro.ggUpdatePosition=function (useTransition) {
		}
		el=me._ref_card_desc_stark_intro=document.createElement('div');
		els=me._ref_card_desc_stark_intro__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_card_desc_stark_intro";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='bottom : 0px;';
		hs+='color : #000000;';
		hs+='height : 90px;';
		hs+='left : calc(50% - ((245px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='visibility : inherit;';
		hs+='width : 245px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='text-align: center;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre-line;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+="color: rgba(255, 255, 255, 0.88) !important; background: transparent !important; border: 0 !important; box-shadow: none !important; text-shadow: none !important; font-family: \"Inter\", Arial, Helvetica, sans-serif !important; font-size: 12px !important; line-height: 1.35 !important; font-weight: 450 !important;";
		els.setAttribute('style',hs);
		me._ref_card_desc_stark_intro.ggUpdateText=function() {
			var params = [];
			var hs = player._("Alto da Mooca - S\xe3o Paulo\/SP\n\nVoc\xea est\xe1 na casa da tecnologia,\nperformance e confian\xe7a.", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_card_desc_stark_intro.ggUpdateText();
		el.appendChild(els);
		me._ref_card_desc_stark_intro.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_desc_stark_intro.ggUpdatePosition=function (useTransition) {
		}
		me._ref_card_stark_intro.appendChild(me._ref_card_desc_stark_intro);
		el=me._ref_card_title_stark_intro=document.createElement('div');
		els=me._ref_card_title_stark_intro__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="ref_card_title_stark_intro";
		el.ggDx=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text ";
		el.ggType='text';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='color : #000000;';
		hs+='height : 20px;';
		hs+='left : calc(50% - ((190px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : 15px;';
		hs+='visibility : inherit;';
		hs+='width : 190px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: 100%;';
		hs+='height: auto;';
		hs+='max-height: 100%;';
		hs+='text-align: left;';
		hs+='position: absolute;';
		hs+='top: 50%;';
		hs+='transform: translate(0, -50%);';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		hs+="color: #F04A16 !important; background: transparent !important; border: 0 !important; box-shadow: none !important; text-shadow: none !important; font-family: \"Inter\", Arial, Helvetica, sans-serif !important; font-size: 15px !important; line-height: 1.1 !important; font-weight: 700 !important; letter-spacing: 0.01em !important; text-transform: uppercase !important;";
		els.setAttribute('style',hs);
		me._ref_card_title_stark_intro.ggUpdateText=function() {
			var params = [];
			var hs = player._("RUA DOS TRILHOS, 1462", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._ref_card_title_stark_intro.ggUpdateText();
		el.appendChild(els);
		me._ref_card_title_stark_intro.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._ref_card_title_stark_intro.ggUpdatePosition=function (useTransition) {
		}
		me._ref_card_stark_intro.appendChild(me._ref_card_title_stark_intro);
		me._ht_stark_intro.appendChild(me._ref_card_stark_intro);
		me._ht_stark_intro.logicBlock_scaling();
		me.elementMouseOver['ht_stark_intro']=false;
		me._ref_card_stark_intro.logicBlock_alpha();
			me.ggEvent_hotspotsupdated=function() {
				me._ref_card_stark_intro.logicBlock_alpha();
			};
			me.ggEvent_sizechanged=function() {
				me._ht_stark_intro.logicBlock_scaling();
				me._ref_card_stark_intro.logicBlock_alpha();
			};
			me.__div = me._ht_stark_intro;
	};
	function SkinHotspotClass_ht_stark_nav(parentScope,hotspot) {
		var me=this;
		var flag=false;
		var hs='';
		me.parentScope=parentScope;
		me.hotspot=hotspot;
		var nodeId=String(hotspot.url);
		nodeId=(nodeId.charAt(0)=='{')?nodeId.substr(1, nodeId.length - 2):''; // }
		me.ggUserdata=skin.player.getNodeUserdata(nodeId);
		me.elementMouseDown={};
		me.elementMouseOver={};
		me.findElements=function(id,regex) {
			return skin.findElements(id,regex);
		}
		el=me._ht_stark_nav=document.createElement('div');
		el.ggId="ht_stark_nav";
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_hotspot ";
		el.ggType='hotspot';
		hs ='';
		hs+='height : 0px;';
		hs+='left : 71px;';
		hs+='position : absolute;';
		hs+='top : 220px;';
		hs+='visibility : inherit;';
		hs+='width : 0px;';
		hs+='pointer-events:auto;';
		hs+='transform-style: preserve-3d;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._ht_stark_nav.ggIsActive=function() {
			return player.getCurrentNode()==this.ggElementNodeId();
		}
		el.ggElementNodeId=function() {
			if (me.hotspot.url!='' && me.hotspot.url.charAt(0)=='{') { // }
				return me.hotspot.url.substr(1, me.hotspot.url.length - 2);
			} else {
				if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
					return this.parentNode.ggElementNodeId();
				} else {
					return player.getCurrentNode();
				}
			}
		}
		me._ht_stark_nav.onclick=function (e) {
			player.openNext(player._(me.hotspot.url),player._(me.hotspot.target));
			player.triggerEvent('hsproxyclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_nav.ondblclick=function (e) {
			player.triggerEvent('hsproxydblclick', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_nav.onmouseenter=function (e) {
			player.setActiveHotspot(me.hotspot);
			me.elementMouseOver['ht_stark_nav']=true;
			player.triggerEvent('hsproxyover', {'id': me.hotspot.id, 'url': me.hotspot.url});
		}
		me._ht_stark_nav.onmouseleave=function (e) {
			me.elementMouseOver['ht_stark_nav']=false;
			player.triggerEvent('hsproxyout', {'id': me.hotspot.id, 'url': me.hotspot.url});
			player.setActiveHotspot(null);
		}
		me._ht_stark_nav.ggUpdatePosition=function (useTransition) {
		}
		el=me._im_stark_hotspot=document.createElement('div');
		el.ggId="im_stark_hotspot";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_container im-stark-hotspot";
		el.ggType='container';
		hs ='';
		hs+='height : 58px;';
		hs+='left : calc(50% - ((58px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((58px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 58px;';
		hs+='pointer-events:none;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._im_stark_hotspot.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._im_stark_hotspot.ggUpdatePosition=function (useTransition) {
		}
		el=me._im_stark_hotspot_label=document.createElement('div');
		els=me._im_stark_hotspot_label__text=document.createElement('div');
		el.className='ggskin ggskin_textdiv';
		el.ggTextDiv=els;
		el.ggId="im_stark_hotspot_label";
		el.ggDx=0;
		el.ggDy=-80;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'translate(-50%, -50%) ' };
		el.ggVisible=true;
		el.className="ggskin ggskin_text im-stark-hotspot-label";
		el.ggType='text';
		hs ='';
		hs+='color : #000000;';
		hs+='height : auto;';
		hs+='left : calc(50% - ((0px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((0px + 0px) / 2) - 80px);';
		hs+='transform : translate(-50%, -50%);;';
		hs+='visibility : inherit;';
		hs+='width : auto;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		hs ='';
		hs += 'box-sizing: border-box;';
		hs+='width: auto;';
		hs+='height: auto;';
		hs+='border : 0px solid #000000;';
		hs+='text-align: center;';
		hs+='white-space: pre;';
		hs+='padding: 0px;';
		hs+='overflow: hidden;';
		hs+='overflow-y: auto;';
		els.setAttribute('style',hs);
		me._im_stark_hotspot_label.ggUpdateText=function() {
			var params = [];
			params.push(String(player._(me.ggUserdata.title)));
			var hs = player._("%1", params);
			if (hs!=this.ggText) {
				this.ggText=hs;
				this.ggTextDiv.innerHTML=hs;
				if (this.ggUpdatePosition) this.ggUpdatePosition();
			}
		}
		me._im_stark_hotspot_label.ggUpdateText();
		player.addListener('changenode', function() {
			me._im_stark_hotspot_label.ggUpdateText();
		});
		el.appendChild(els);
		me._im_stark_hotspot_label.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._im_stark_hotspot_label.ggUpdatePosition=function (useTransition) {
		}
		me._im_stark_hotspot.appendChild(me._im_stark_hotspot_label);
		el=me._im_stark_hotspot_shell=document.createElement('div');
		el.ggId="im_stark_hotspot_shell";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle im-stark-hotspot-shell";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='height : 50px;';
		hs+='left : calc(50% - ((50px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((50px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 50px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._im_stark_hotspot_shell.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._im_stark_hotspot_shell.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((player.getViewerSize(true).width < 900))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._im_stark_hotspot_shell.ggCurrentLogicStateSize != newLogicStateSize) {
				me._im_stark_hotspot_shell.ggCurrentLogicStateSize = newLogicStateSize;
				me._im_stark_hotspot_shell.style.transition='width 0s, height 0s';
				if (me._im_stark_hotspot_shell.ggCurrentLogicStateSize == 0) {
					me._im_stark_hotspot_shell.style.width='34px';
					me._im_stark_hotspot_shell.style.height='34px';
					me._im_stark_hotspot_shell.style.left = 'calc(50% - (34px / 2))';
					me._im_stark_hotspot_shell.style.top = 'calc(50% - (34px / 2))';
					skin.updateSize(me._im_stark_hotspot_shell);
				}
				else {
					me._im_stark_hotspot_shell.style.width='50px';
					me._im_stark_hotspot_shell.style.height='50px';
					me._im_stark_hotspot_shell.style.left = 'calc(50% - (50px / 2))';
					me._im_stark_hotspot_shell.style.top = 'calc(50% - (50px / 2))';
					skin.updateSize(me._im_stark_hotspot_shell);
				}
			}
		}
		me._im_stark_hotspot_shell.logicBlock_size();
		me._im_stark_hotspot_shell.ggUpdatePosition=function (useTransition) {
		}
		el=me._im_stark_hotspot_core=document.createElement('div');
		el.ggId="im_stark_hotspot_core";
		el.ggDx=0;
		el.ggDy=0;
		el.ggParameter={ rx:0,ry:0,a:0,sx:1,sy:1,def:'' };
		el.ggVisible=true;
		el.className="ggskin ggskin_rectangle im-stark-hotspot-core";
		el.ggType='rectangle';
		hs ='';
		hs+='border : 0px solid #000000;';
		hs+='height : 18px;';
		hs+='left : calc(50% - ((18px + 0px) / 2) + 0px);';
		hs+='position : absolute;';
		hs+='top : calc(50% - ((18px + 0px) / 2) + 0px);';
		hs+='visibility : inherit;';
		hs+='width : 18px;';
		hs+='pointer-events:auto;';
		el.setAttribute('style',hs);
		el.style.transformOrigin='50% 50%';
		me._im_stark_hotspot_core.ggIsActive=function() {
			if ((this.parentNode) && (this.parentNode.ggIsActive)) {
				return this.parentNode.ggIsActive();
			}
			return false;
		}
		el.ggElementNodeId=function() {
			if ((this.parentNode) && (this.parentNode.ggElementNodeId)) {
				return this.parentNode.ggElementNodeId();
			}
			return me.ggNodeId;
		}
		me._im_stark_hotspot_core.logicBlock_size = function() {
			var newLogicStateSize;
			if (
				((player.getViewerSize(true).width < 900))
			)
			{
				newLogicStateSize = 0;
			}
			else {
				newLogicStateSize = -1;
			}
			if (me._im_stark_hotspot_core.ggCurrentLogicStateSize != newLogicStateSize) {
				me._im_stark_hotspot_core.ggCurrentLogicStateSize = newLogicStateSize;
				me._im_stark_hotspot_core.style.transition='width 0s, height 0s';
				if (me._im_stark_hotspot_core.ggCurrentLogicStateSize == 0) {
					me._im_stark_hotspot_core.style.width='10px';
					me._im_stark_hotspot_core.style.height='10px';
					me._im_stark_hotspot_core.style.left = 'calc(50% - (10px / 2))';
					me._im_stark_hotspot_core.style.top = 'calc(50% - (10px / 2))';
					skin.updateSize(me._im_stark_hotspot_core);
				}
				else {
					me._im_stark_hotspot_core.style.width='18px';
					me._im_stark_hotspot_core.style.height='18px';
					me._im_stark_hotspot_core.style.left = 'calc(50% - (18px / 2))';
					me._im_stark_hotspot_core.style.top = 'calc(50% - (18px / 2))';
					skin.updateSize(me._im_stark_hotspot_core);
				}
			}
		}
		me._im_stark_hotspot_core.logicBlock_size();
		me._im_stark_hotspot_core.ggUpdatePosition=function (useTransition) {
		}
		me._im_stark_hotspot_shell.appendChild(me._im_stark_hotspot_core);
		me._im_stark_hotspot.appendChild(me._im_stark_hotspot_shell);
		me._ht_stark_nav.appendChild(me._im_stark_hotspot);
		me.elementMouseOver['ht_stark_nav']=false;
		me._im_stark_hotspot_shell.logicBlock_size();
		me._im_stark_hotspot_core.logicBlock_size();
			me.ggEvent_sizechanged=function() {
				me._im_stark_hotspot_shell.logicBlock_size();
				me._im_stark_hotspot_core.logicBlock_size();
			};
			me.__div = me._ht_stark_nav;
	};
	me.addSkinHotspot=function(hotspot) {
		var hsinst = null;
			if (hotspot.skinid=='ht_stark_nav') {
				hotspot.skinid = 'ht_stark_nav';
				hsinst = new SkinHotspotClass_ht_stark_nav(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
			if (hotspot.skinid=='ht_stark_intro') {
				hotspot.skinid = 'ht_stark_intro';
				hsinst = new SkinHotspotClass_ht_stark_intro(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		} else
		{
				hotspot.skinid = 'ht_stark_ref_access';
				hsinst = new SkinHotspotClass_ht_stark_ref_access(me, hotspot);
			if (!hotspotTemplates.hasOwnProperty(hotspot.skinid)) {
				hotspotTemplates[hotspot.skinid] = [];
			}
			hotspotTemplates[hotspot.skinid].push(hsinst);
		}
		return hsinst;
	}
	me.removeSkinHotspots=function() {
		hotspotTemplates = {};
	}
	player.addListener('hotspotsremoved',function() {
			me.removeSkinHotspots();
	});
	player.addListener('changenode', function() {
		me.ggUserdata=player.userdata;
	});
	me.skinTimerEvent=function() {
		if (player.isInVR()) return;
		me.ggCurrentTime=new Date().getTime();
		for (const id in hotspotTemplates) {
			const tmpl=hotspotTemplates[id];
			tmpl.forEach(function(hotspot) {
				if (hotspot.hotspotTimerEvent) {
					hotspot.hotspotTimerEvent();
				}
			});
		};
	};
	player.addListener('timer', me.skinTimerEvent);
	me.addSkin();
	var style = document.createElement('style');
	style.type = 'text/css';
	style.appendChild(document.createTextNode('.ggskin { font-family: Verdana, Arial, Helvetica, sans-serif; font-size: 14px; line-height: normal; } .ggmarkdown p,.ggmarkdown h1,.ggmarkdown h2,.ggmarkdown h3,.ggmarkdown h4 { margin-top: 0px } .ggmarkdown { white-space:normal }'));
	document.head.appendChild(style);
	document.addEventListener('keyup', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onclick) activeElement.onclick();
		}
	});
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onmousedown) activeElement.onmousedown();
		}
	});
	document.addEventListener('keyup', function(e) {
		if (e.key === 'Enter' || e.key === ' ') {
			let activeElement = document.activeElement;
			if (activeElement.classList.contains('ggskin') && activeElement.onmouseup) activeElement.onmouseup();
		}
	});
	me.skinTimerEvent();
	document.fonts.onloadingdone = () => {
		me.updateSize(me.divSkin);
	}
};