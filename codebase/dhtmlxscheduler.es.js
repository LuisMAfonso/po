/** @license

dhtmlxScheduler v.7.2.15 Professional

This software is covered by DHTMLX Individual License. Usage without proper license is prohibited.

(c) XB Software Ltd.

*/
const I = typeof window < "u" ? window : global;
function ga(e) {
  let i = [], t = !1, a = null, o = null;
  function r() {
    return e.config.drag_highlight && e.markTimespan;
  }
  function s(d) {
    const l = e.getView(d);
    return l ? l.layout : d;
  }
  function _(d) {
    const { event: l, layout: u, viewName: g, sectionId: x, eventNode: y } = d;
    (function(c, p) {
      switch (p) {
        case "month":
          c.style.top = "", c.style.left = "";
          break;
        case "timeline":
          c.style.left = "", c.style.marginLeft = "1px";
          break;
        default:
          c.style.top = "";
      }
    })(y, u);
    const h = {};
    let v = { start_date: l.start_date, end_date: l.end_date, css: "dhx_scheduler_dnd_marker", html: y };
    if (u == "timeline") {
      const c = e.getView(g);
      if (c.round_position) {
        const p = e._get_date_index(c, l.start_date), m = c._trace_x[p];
        v.start_date = m;
      }
    }
    return u != "timeline" && u != "month" || (v = { ...v, end_date: e.date.add(l.start_date, 1, "minute") }), x && (h[g] = x, v.sections = h), v;
  }
  function n(d) {
    const { layout: l } = d;
    let u;
    switch (l) {
      case "month":
        u = function(g) {
          let x = [];
          const { event: y, layout: h, viewName: v, sectionId: c } = g, p = [];
          let m = new Date(y.start_date);
          for (; m.valueOf() < y.end_date.valueOf(); ) {
            let D = { start_date: m };
            p.push(D), m = e.date.week_start(e.date.add(m, 1, "week"));
          }
          let b = e.$container.querySelectorAll(`[${e.config.event_attribute}='${y.id}']`);
          for (let D = 0; D < b.length; D++) {
            const k = { event: p[D], layout: h, viewName: v, sectionId: c, eventNode: b[D].cloneNode(!0) };
            x.push(_(k));
          }
          return x;
        }(d);
        break;
      case "timeline":
      case "units":
        u = function(g) {
          let x = [];
          const { event: y, layout: h, viewName: v, eventNode: c } = g;
          let p = function(m) {
            const b = e.getView(m);
            return b.y_property ? b.y_property : b.map_to ? b.map_to : void 0;
          }(v);
          if (p) {
            const m = String(y[p]).split(e.config.section_delimiter).map((D) => String(D)), b = [];
            for (let D = 0; D < m.length; D++) {
              b[D] = c.cloneNode(!0);
              const k = { event: y, layout: h, viewName: v, sectionId: m[D], eventNode: b[D] };
              x.push(_(k));
            }
          }
          return x;
        }(d);
        break;
      default:
        u = function(g) {
          const { event: x, layout: y, viewName: h, sectionId: v } = g;
          let c = [], p = e.$container.querySelectorAll(`[${e.config.event_attribute}='${x.id}']:not(.dhx_cal_select_menu):not(.dhx_drag_marker)`);
          if (p)
            for (let m = 0; m < p.length; m++) {
              let b = p[m].cloneNode(!0);
              const D = { event: { start_date: /* @__PURE__ */ new Date(+b.getAttribute("data-bar-start")), end_date: /* @__PURE__ */ new Date(+b.getAttribute("data-bar-end")) }, layout: y, viewName: h, sectionId: v, eventNode: b };
              c.push(_(D));
            }
          return c;
        }(d);
    }
    u.forEach((g) => {
      i.push(e.markTimespan(g));
    });
  }
  e.attachEvent("onBeforeDrag", function(d, l, u) {
    return r() && (t = !0, o = e.getEvent(d), a = u.target.closest(`[${e.config.event_attribute}]`), s(e.getState().mode) == "units" && e.config.cascade_event_display && (e.unselect(d), a = u.target.closest(`[${e.config.event_attribute}]`))), !0;
  }), e.attachEvent("onEventDrag", function(d, l, u) {
    if (t && r()) {
      t = !1;
      const g = e.getState().mode, x = s(g), y = e.getActionData(u).section;
      o && n({ event: o, layout: x, viewName: g, sectionId: y, eventNode: a });
    }
  }), e.attachEvent("onDragEnd", function(d, l, u) {
    for (let g = 0; g < i.length; g++)
      e.unmarkTimespan(i[g]);
    i = [], a = null, o = null;
  });
}
function ma(e) {
  e.config.mark_now = !0, e.config.display_marked_timespans = !0, e.config.overwrite_marked_timespans = !0;
  var i = "dhx_time_block", t = "default", a = function(r, s, _) {
    var n = typeof r == "object" ? r : { days: r };
    return n.type = i, n.css = "", s && (_ && (n.sections = _), n = function(d, l, u) {
      return l instanceof Date && u instanceof Date ? (d.start_date = l, d.end_date = u) : (d.days = l, d.zones = u), d;
    }(n, r, s)), n;
  };
  function o(r, s, _, n, d) {
    var l = e, u = [], g = { _props: "map_to", matrix: "y_property" };
    for (var x in g) {
      var y = g[x];
      if (l[x])
        for (var h in l[x]) {
          var v = l[x][h][y];
          r[v] && (u = l._add_timespan_zones(u, e._get_blocked_zones(s[h], r[v], _, n, d)));
        }
    }
    return u = l._add_timespan_zones(u, e._get_blocked_zones(s, "global", _, n, d));
  }
  e.blockTime = function(r, s, _) {
    var n = a(r, s, _);
    return e.addMarkedTimespan(n);
  }, e.unblockTime = function(r, s, _) {
    var n = a(r, s = s || "fullday", _);
    return e.deleteMarkedTimespan(n);
  }, e.checkInMarkedTimespan = function(r, s, _) {
    s = s || t;
    for (var n = !0, d = new Date(r.start_date.valueOf()), l = e.date.add(d, 1, "day"), u = e._marked_timespans; d < r.end_date; d = e.date.date_part(l), l = e.date.add(d, 1, "day")) {
      var g = +e.date.date_part(new Date(d)), x = o(r, u, d.getDay(), g, s);
      if (x)
        for (var y = 0; y < x.length; y += 2) {
          var h = e._get_zone_minutes(d), v = r.end_date > l || r.end_date.getDate() != d.getDate() ? 1440 : e._get_zone_minutes(r.end_date), c = x[y], p = x[y + 1];
          if (c < v && p > h && !(n = typeof _ == "function" && _(r, h, v, c, p)))
            break;
        }
    }
    return !n;
  }, e.checkLimitViolation = function(r) {
    if (!r || !e.config.check_limits)
      return !0;
    var s = e, _ = s.config, n = [];
    if (r.rec_type && r._end_date || r.rrule) {
      const x = r._end_date || r.end_date;
      return !_.limit_start || !_.limit_end || x.valueOf() >= _.limit_start.valueOf() && r.start_date.valueOf() <= _.limit_end.valueOf();
    }
    n = [r];
    for (var d = !0, l = 0; l < n.length; l++) {
      var u = !0, g = n[l];
      g._timed = e.isOneDayEvent(g), (u = !_.limit_start || !_.limit_end || g.start_date.valueOf() >= _.limit_start.valueOf() && g.end_date.valueOf() <= _.limit_end.valueOf()) && (u = !e.checkInMarkedTimespan(g, i, function(x, y, h, v, c) {
        var p = !0;
        return y <= c && y >= v && ((c == 1440 || h <= c) && (p = !1), x._timed && s._drag_id && s._drag_mode == "new-size" ? (x.start_date.setHours(0), x.start_date.setMinutes(c)) : p = !1), (h >= v && h <= c || y < v && h > c) && (x._timed && s._drag_id && s._drag_mode == "new-size" ? (x.end_date.setHours(0), x.end_date.setMinutes(v)) : p = !1), p;
      })), u || (u = s.checkEvent("onLimitViolation") ? s.callEvent("onLimitViolation", [g.id, g]) : u), d = d && u;
    }
    return d || (s._drag_id = null, s._drag_mode = null), d;
  }, e._get_blocked_zones = function(r, s, _, n, d) {
    var l = [];
    if (r && r[s])
      for (var u = r[s], g = this._get_relevant_blocked_zones(_, n, u, d), x = 0; x < g.length; x++)
        l = this._add_timespan_zones(l, g[x].zones);
    return l;
  }, e._get_relevant_blocked_zones = function(r, s, _, n) {
    var d;
    return e.config.overwrite_marked_timespans ? d = _[s] && _[s][n] ? _[s][n] : _[r] && _[r][n] ? _[r][n] : [] : (d = [], _[s] && _[s][n] && (d = d.concat(_[s][n])), _[r] && _[r][n] && (d = d.concat(_[r][n]))), d;
  }, e._mark_now = function(r) {
    var s = "dhx_now_time";
    this._els[s] || (this._els[s] = []);
    var _ = e._currentDate(), n = this.config;
    if (e._remove_mark_now(), !r && n.mark_now && _ < this._max_date && _ > this._min_date && _.getHours() >= n.first_hour && _.getHours() < n.last_hour) {
      var d = this.locate_holder_day(_);
      this._els[s] = e._append_mark_now(d, _);
    }
  }, e._append_mark_now = function(r, s) {
    var _ = "dhx_now_time", n = e._get_zone_minutes(s), d = { zones: [n, n + 1], css: _, type: _ };
    if (!this._table_view) {
      if (this._props && this._props[this._mode]) {
        var l, u, g = this._props[this._mode], x = g.size || g.options.length;
        g.days > 1 ? (g.size && g.options.length && (r = (g.position + r) / g.options.length * g.size), l = r, u = r + x) : u = (l = 0) + x;
        for (var y = [], h = l; h < u; h++) {
          var v = h;
          d.days = v;
          var c = e._render_marked_timespan(d, null, v)[0];
          y.push(c);
        }
        return y;
      }
      return d.days = r, e._render_marked_timespan(d, null, r);
    }
    if (this._mode == "month")
      return d.days = +e.date.date_part(s), e._render_marked_timespan(d, null, null);
  }, e._remove_mark_now = function() {
    for (var r = "dhx_now_time", s = this._els[r], _ = 0; _ < s.length; _++) {
      var n = s[_], d = n.parentNode;
      d && d.removeChild(n);
    }
    this._els[r] = [];
  }, e._marked_timespans = { global: {} }, e._get_zone_minutes = function(r) {
    return 60 * r.getHours() + r.getMinutes();
  }, e._prepare_timespan_options = function(r) {
    var s = [], _ = [];
    if (r.days == "fullweek" && (r.days = [0, 1, 2, 3, 4, 5, 6]), r.days instanceof Array) {
      for (var n = r.days.slice(), d = 0; d < n.length; d++) {
        var l = e._lame_clone(r);
        l.days = n[d], s.push.apply(s, e._prepare_timespan_options(l));
      }
      return s;
    }
    if (!r || !(r.start_date && r.end_date && r.end_date > r.start_date || r.days !== void 0 && r.zones) && !r.type)
      return s;
    r.zones == "fullday" && (r.zones = [0, 1440]), r.zones && r.invert_zones && (r.zones = e.invertZones(r.zones)), r.id = e.uid(), r.css = r.css || "", r.type = r.type || t;
    var u = r.sections;
    if (u) {
      for (var g in u)
        if (u.hasOwnProperty(g)) {
          var x = u[g];
          for (x instanceof Array || (x = [x]), d = 0; d < x.length; d++)
            (b = e._lame_copy({}, r)).sections = {}, b.sections[g] = x[d], _.push(b);
        }
    } else
      _.push(r);
    for (var y = 0; y < _.length; y++) {
      var h = _[y], v = h.start_date, c = h.end_date;
      if (v && c)
        for (var p = e.date.date_part(new Date(v)), m = e.date.add(p, 1, "day"); p < c; ) {
          var b;
          delete (b = e._lame_copy({}, h)).start_date, delete b.end_date, b.days = p.valueOf();
          var D = v > p ? e._get_zone_minutes(v) : 0, k = c > m || c.getDate() != p.getDate() ? 1440 : e._get_zone_minutes(c);
          b.zones = [D, k], s.push(b), p = m, m = e.date.add(m, 1, "day");
        }
      else
        h.days instanceof Date && (h.days = e.date.date_part(h.days).valueOf()), h.zones = r.zones.slice(), s.push(h);
    }
    return s;
  }, e._get_dates_by_index = function(r, s, _) {
    var n = [];
    s = e.date.date_part(new Date(s || e._min_date)), _ = new Date(_ || e._max_date);
    for (var d = s.getDay(), l = r - d >= 0 ? r - d : 7 - s.getDay() + r, u = e.date.add(s, l, "day"); u < _; u = e.date.add(u, 1, "week"))
      n.push(u);
    return n;
  }, e._get_css_classes_by_config = function(r) {
    var s = [];
    return r.type == i && (s.push(i), r.css && s.push(i + "_reset")), s.push("dhx_marked_timespan", r.css), s.join(" ");
  }, e._get_block_by_config = function(r) {
    var s = document.createElement("div");
    if (r.html) {
      let _ = r.html;
      typeof _ == "function" && (_ = _(r)), typeof _ == "string" ? s.innerHTML = r.html : e.config.external_render && e.config.external_render.isElement(_) ? e.config.external_render.renderElement(_, s) : s.appendChild(_);
    }
    return s;
  }, e._render_marked_timespan = function(r, s, _) {
    var n = [], d = e.config, l = this._min_date, u = this._max_date, g = !1;
    if (!d.display_marked_timespans)
      return n;
    if (!_ && _ !== 0) {
      if (r.days < 7)
        _ = r.days;
      else {
        var x = new Date(r.days);
        if (g = +x, !(+u > +x && +l <= +x))
          return n;
        _ = x.getDay();
      }
      var y = l.getDay();
      y > _ ? _ = 7 - (y - _) : _ -= y;
    }
    var h = r.zones, v = e._get_css_classes_by_config(r);
    if (e._table_view && e._mode == "month") {
      var c = [], p = [];
      if (s)
        c.push(s), p.push(_);
      else {
        p = g ? [g] : e._get_dates_by_index(_);
        for (var m = 0; m < p.length; m++)
          c.push(this._scales[p[m]]);
      }
      for (m = 0; m < c.length; m++) {
        s = c[m], _ = p[m];
        var b = this.locate_holder_day(_, !1) % this._cols.length;
        if (!this._ignores[b]) {
          var D = e._get_block_by_config(r);
          D.className = v, D.style.top = "0px", D.style.height = "100%";
          for (var k = 0; k < h.length; k += 2) {
            var S = h[m];
            if ((M = h[m + 1]) <= S)
              return [];
            (N = D.cloneNode(!0)).style.left = "0px", N.style.width = "100%", s.appendChild(N), n.push(N);
          }
        }
      }
    } else {
      var f = _;
      if (this._ignores[this.locate_holder_day(_, !1)])
        return n;
      if (this._props && this._props[this._mode] && r.sections && r.sections[this._mode]) {
        var w = this._props[this._mode];
        f = w.order[r.sections[this._mode]];
        var E = w.order[r.sections[this._mode]];
        w.days > 1 ? f = f * (w.size || w.options.length) + E : (f = E, w.size && f > w.position + w.size && (f = 0));
      }
      for (s = s || e.locate_holder(f), m = 0; m < h.length; m += 2) {
        var M, N;
        if (S = Math.max(h[m], 60 * d.first_hour), (M = Math.min(h[m + 1], 60 * d.last_hour)) <= S) {
          if (m + 2 < h.length)
            continue;
          return [];
        }
        (N = e._get_block_by_config(r)).className = v;
        var T = 24 * this.config.hour_size_px + 1, C = 36e5;
        N.style.top = Math.round((60 * S * 1e3 - this.config.first_hour * C) * this.config.hour_size_px / C) % T + "px", N.style.height = Math.max(Math.round(60 * (M - S) * 1e3 * this.config.hour_size_px / C) % T, 1) + "px", s.appendChild(N), n.push(N);
      }
    }
    return n;
  }, e._mark_timespans = function() {
    var r = this._els.dhx_cal_data[0], s = [];
    if (e._table_view && e._mode == "month")
      for (var _ in this._scales) {
        var n = /* @__PURE__ */ new Date(+_);
        s.push.apply(s, e._on_scale_add_marker(this._scales[_], n));
      }
    else {
      n = new Date(e._min_date);
      for (var d = 0, l = r.childNodes.length; d < l; d++) {
        var u = r.childNodes[d];
        u.firstChild && e._getClassName(u.firstChild).indexOf("dhx_scale_hour") > -1 || (s.push.apply(s, e._on_scale_add_marker(u, n)), n = e.date.add(n, 1, "day"));
      }
    }
    return s;
  }, e.markTimespan = function(r) {
    if (!this._els)
      throw new Error("`scheduler.markTimespan` can't be used before scheduler initialization. Place `scheduler.markTimespan` call after `scheduler.init`.");
    var s = !1;
    this._els.dhx_cal_data || (e.get_elements(), s = !0);
    var _ = e._marked_timespans_ids, n = e._marked_timespans_types, d = e._marked_timespans;
    e.deleteMarkedTimespan(), e.addMarkedTimespan(r);
    var l = e._mark_timespans();
    return s && (e._els = []), e._marked_timespans_ids = _, e._marked_timespans_types = n, e._marked_timespans = d, l;
  }, e.unmarkTimespan = function(r) {
    if (r)
      for (var s = 0; s < r.length; s++) {
        var _ = r[s];
        _.parentNode && _.parentNode.removeChild(_);
      }
  }, e._addMarkerTimespanConfig = function(r) {
    var s = "global", _ = e._marked_timespans, n = r.id, d = e._marked_timespans_ids;
    d[n] || (d[n] = []);
    var l = r.days, u = r.sections, g = r.type;
    if (r.id = n, u) {
      for (var x in u)
        if (u.hasOwnProperty(x)) {
          _[x] || (_[x] = {});
          var y = u[x], h = _[x];
          h[y] || (h[y] = {}), h[y][l] || (h[y][l] = {}), h[y][l][g] || (h[y][l][g] = [], e._marked_timespans_types || (e._marked_timespans_types = {}), e._marked_timespans_types[g] || (e._marked_timespans_types[g] = !0));
          var v = h[y][l][g];
          r._array = v, v.push(r), d[n].push(r);
        }
    } else
      _[s][l] || (_[s][l] = {}), _[s][l][g] || (_[s][l][g] = []), e._marked_timespans_types || (e._marked_timespans_types = {}), e._marked_timespans_types[g] || (e._marked_timespans_types[g] = !0), v = _[s][l][g], r._array = v, v.push(r), d[n].push(r);
  }, e._marked_timespans_ids = {}, e.addMarkedTimespan = function(r) {
    var s = e._prepare_timespan_options(r);
    if (s.length) {
      for (var _ = s[0].id, n = 0; n < s.length; n++)
        e._addMarkerTimespanConfig(s[n]);
      return _;
    }
  }, e._add_timespan_zones = function(r, s) {
    var _ = r.slice();
    if (s = s.slice(), !_.length)
      return s;
    for (var n = 0; n < _.length; n += 2)
      for (var d = _[n], l = _[n + 1], u = n + 2 == _.length, g = 0; g < s.length; g += 2) {
        var x = s[g], y = s[g + 1];
        if (y > l && x <= l || x < d && y >= d)
          _[n] = Math.min(d, x), _[n + 1] = Math.max(l, y), n -= 2;
        else {
          if (!u)
            continue;
          var h = d > x ? 0 : 2;
          _.splice(n + h, 0, x, y);
        }
        s.splice(g--, 2);
        break;
      }
    return _;
  }, e._subtract_timespan_zones = function(r, s) {
    for (var _ = r.slice(), n = 0; n < _.length; n += 2)
      for (var d = _[n], l = _[n + 1], u = 0; u < s.length; u += 2) {
        var g = s[u], x = s[u + 1];
        if (x > d && g < l) {
          var y = !1;
          d >= g && l <= x && _.splice(n, 2), d < g && (_.splice(n, 2, d, g), y = !0), l > x && _.splice(y ? n + 2 : n, y ? 0 : 2, x, l), n -= 2;
          break;
        }
      }
    return _;
  }, e.invertZones = function(r) {
    return e._subtract_timespan_zones([0, 1440], r.slice());
  }, e._delete_marked_timespan_by_id = function(r) {
    var s = e._marked_timespans_ids[r];
    if (s) {
      for (var _ = 0; _ < s.length; _++)
        for (var n = s[_], d = n._array, l = 0; l < d.length; l++)
          if (d[l] == n) {
            d.splice(l, 1);
            break;
          }
    }
  }, e._delete_marked_timespan_by_config = function(r) {
    var s, _ = e._marked_timespans, n = r.sections, d = r.days, l = r.type || t;
    if (n) {
      for (var u in n)
        if (n.hasOwnProperty(u) && _[u]) {
          var g = n[u];
          _[u][g] && (s = _[u][g]);
        }
    } else
      s = _.global;
    if (s) {
      if (d !== void 0)
        s[d] && s[d][l] && (e._addMarkerTimespanConfig(r), e._delete_marked_timespans_list(s[d][l], r));
      else
        for (var x in s)
          if (s[x][l]) {
            var y = e._lame_clone(r);
            r.days = x, e._addMarkerTimespanConfig(y), e._delete_marked_timespans_list(s[x][l], r);
          }
    }
  }, e._delete_marked_timespans_list = function(r, s) {
    for (var _ = 0; _ < r.length; _++) {
      var n = r[_], d = e._subtract_timespan_zones(n.zones, s.zones);
      if (d.length)
        n.zones = d;
      else {
        r.splice(_, 1), _--;
        for (var l = e._marked_timespans_ids[n.id], u = 0; u < l.length; u++)
          if (l[u] == n) {
            l.splice(u, 1);
            break;
          }
      }
    }
  }, e.deleteMarkedTimespan = function(r) {
    if (arguments.length || (e._marked_timespans = { global: {} }, e._marked_timespans_ids = {}, e._marked_timespans_types = {}), typeof r != "object")
      e._delete_marked_timespan_by_id(r);
    else {
      r.start_date && r.end_date || (r.days !== void 0 || r.type || (r.days = "fullweek"), r.zones || (r.zones = "fullday"));
      var s = [];
      if (r.type)
        s.push(r.type);
      else
        for (var _ in e._marked_timespans_types)
          s.push(_);
      for (var n = e._prepare_timespan_options(r), d = 0; d < n.length; d++)
        for (var l = n[d], u = 0; u < s.length; u++) {
          var g = e._lame_clone(l);
          g.type = s[u], e._delete_marked_timespan_by_config(g);
        }
    }
  }, e._get_types_to_render = function(r, s) {
    var _ = r ? e._lame_copy({}, r) : {};
    for (var n in s || {})
      s.hasOwnProperty(n) && (_[n] = s[n]);
    return _;
  }, e._get_configs_to_render = function(r) {
    var s = [];
    for (var _ in r)
      r.hasOwnProperty(_) && s.push.apply(s, r[_]);
    return s;
  }, e._on_scale_add_marker = function(r, s) {
    if (!e._table_view || e._mode == "month") {
      var _ = s.getDay(), n = s.valueOf(), d = this._mode, l = e._marked_timespans, u = [], g = [];
      if (this._props && this._props[d]) {
        var x = this._props[d], y = x.options, h = y[e._get_unit_index(x, s)];
        if (x.days > 1) {
          var v = Math.round((s - e._min_date) / 864e5), c = x.size || y.length;
          s = e.date.add(e._min_date, Math.floor(v / c), "day"), s = e.date.date_part(s);
        } else
          s = e.date.date_part(new Date(this._date));
        if (_ = s.getDay(), n = s.valueOf(), l[d] && l[d][h.key]) {
          var p = l[d][h.key], m = e._get_types_to_render(p[_], p[n]);
          u.push.apply(u, e._get_configs_to_render(m));
        }
      }
      var b = l.global;
      if (e.config.overwrite_marked_timespans) {
        var D = b[n] || b[_];
        u.push.apply(u, e._get_configs_to_render(D));
      } else
        b[n] && u.push.apply(u, e._get_configs_to_render(b[n])), b[_] && u.push.apply(u, e._get_configs_to_render(b[_]));
      for (var k = 0; k < u.length; k++)
        g.push.apply(g, e._render_marked_timespan(u[k], r, s));
      return g;
    }
  }, e.attachEvent("onScaleAdd", function() {
    e._on_scale_add_marker.apply(e, arguments);
  }), e.dblclick_dhx_marked_timespan = function(r, s) {
    e.callEvent("onScaleDblClick", [e.getActionData(r).date, s, r]), e.config.dblclick_create && e.addEventNow(e.getActionData(r).date, null, r);
  };
}
function va(e) {
  var i = {}, t = !1;
  function a(n, d) {
    d = typeof d == "function" ? d : function() {
    }, i[n] || (i[n] = this[n], this[n] = d);
  }
  function o(n) {
    i[n] && (this[n] = i[n], i[n] = null);
  }
  function r(n) {
    for (var d in n)
      a.call(this, d, n[d]);
  }
  function s() {
    for (var n in i)
      o.call(this, n);
  }
  function _(n) {
    try {
      n();
    } catch (d) {
      window.console.error(d);
    }
  }
  return e.$stateProvider.registerProvider("batchUpdate", function() {
    return { batch_update: t };
  }, !1), function(n, d) {
    if (t)
      return void _(n);
    var l, u = this._dp && this._dp.updateMode != "off";
    u && (l = this._dp.updateMode, this._dp.setUpdateMode("off"));
    const g = { setModeDate: { date: null, mode: null }, needRender: !1, needUpdateView: !1, repaintEvents: {} }, x = (h, v) => {
      h && (g.setModeDate.date = h), v && (g.setModeDate.mode = v);
    };
    var y = { render: (h, v) => {
      g.needRender = !0, x(h, v);
    }, setCurrentView: (h, v) => {
      g.needRender = !0, x(h, v);
    }, updateView: (h, v) => {
      g.needUpdateView = !0, x(h, v);
    }, render_data: () => g.needRender = !0, render_view_data: (h) => {
      h && h.length ? h.forEach((v) => g.repaintEvents[v.id] = !0) : g.needRender = !0;
    } };
    if (r.call(this, y), t = !0, this.callEvent("onBeforeBatchUpdate", []), _(n), this.callEvent("onAfterBatchUpdate", []), s.call(this), t = !1, !d)
      if (g.needRender)
        e.render(g.setModeDate.date, g.setModeDate.mode);
      else if (g.needUpdateView)
        e.updateView(g.setModeDate.date, g.setModeDate.mode);
      else
        for (const h in g.repaintEvents)
          e.updateEvent(h);
    u && (this._dp.setUpdateMode(l), this._dp.sendData());
  };
}
class ya {
  constructor(i) {
    const { url: t, token: a } = i;
    this._url = t, this._token = a, this._mode = 1, this._seed = 1, this._queue = [], this.data = {}, this.api = {}, this._events = {};
  }
  headers() {
    return { Accept: "application/json", "Content-Type": "application/json", "Remote-Token": this._token };
  }
  fetch(i, t) {
    const a = { credentials: "include", headers: this.headers() };
    return t && (a.method = "POST", a.body = t), fetch(i, a).then((o) => o.json());
  }
  load(i) {
    return i && (this._url = i), this.fetch(this._url).then((t) => this.parse(t));
  }
  parse(i) {
    const { key: t, websocket: a } = i;
    t !== void 0 && (this._token = t);
    for (const o in i.data)
      this.data[o] = i.data[o];
    for (const o in i.api) {
      const r = this.api[o] = {}, s = i.api[o];
      for (const _ in s)
        r[_] = this._wrapper(o + "." + _);
    }
    return a && this.connect(), this;
  }
  connect() {
    const i = this._socket;
    i && (this._socket = null, i.onclose = function() {
    }, i.close()), this._mode = 2, this._socket = function(t, a, o, r) {
      let s = a;
      s[0] === "/" && (s = document.location.protocol + "//" + document.location.host + a), s = s.replace(/^http(s|):/, "ws$1:");
      const _ = s.indexOf("?") != -1 ? "&" : "?";
      s = `${s}${_}token=${o}&ws=1`;
      const n = new WebSocket(s);
      return n.onclose = () => setTimeout(() => t.connect(), 2e3), n.onmessage = (d) => {
        const l = JSON.parse(d.data);
        switch (l.action) {
          case "result":
            t.result(l.body, []);
            break;
          case "event":
            t.fire(l.body.name, l.body.value);
            break;
          case "start":
            r();
            break;
          default:
            t.onError(l.data);
        }
      }, n;
    }(this, this._url, this._token, () => {
      this._mode = 3, this._send(), this._resubscribe();
    });
  }
  _wrapper(i) {
    return (function() {
      const t = [].slice.call(arguments);
      let a = null;
      const o = new Promise((r, s) => {
        a = { data: { id: this._uid(), name: i, args: t }, status: 1, resolve: r, reject: s }, this._queue.push(a);
      });
      return a && this.onCall(a, o), a && this._mode === 3 ? this._send(a) : setTimeout(() => this._send(), 1), o;
    }).bind(this);
  }
  _uid() {
    return (this._seed++).toString();
  }
  _send(i) {
    if (this._mode == 2)
      return void setTimeout(() => this._send(), 100);
    const t = i ? [i] : this._queue.filter((o) => o.status === 1);
    if (!t.length)
      return;
    const a = t.map((o) => (o.status = 2, o.data));
    this._mode !== 3 ? this.fetch(this._url, JSON.stringify(a)).catch((o) => this.onError(o)).then((o) => this.result(o, a)) : this._socket.send(JSON.stringify({ action: "call", body: a }));
  }
  result(i, t) {
    const a = {};
    if (i)
      for (let o = 0; o < i.length; o++)
        a[i[o].id] = i[o];
    else
      for (let o = 0; o < t.length; o++)
        a[t[o].id] = { id: t[o].id, error: "Network Error", data: null };
    for (let o = this._queue.length - 1; o >= 0; o--) {
      const r = this._queue[o], s = a[r.data.id];
      s && (this.onResponse(r, s), s.error ? r.reject(s.error) : r.resolve(s.data), this._queue.splice(o, 1));
    }
  }
  on(i, t) {
    const a = this._uid();
    let o = this._events[i];
    const r = !!o;
    return r || (o = this._events[i] = []), o.push({ id: a, handler: t }), r || this._mode != 3 || this._socket.send(JSON.stringify({ action: "subscribe", name: i })), { name: i, id: a };
  }
  _resubscribe() {
    if (this._mode == 3)
      for (const i in this._events)
        this._socket.send(JSON.stringify({ action: "subscribe", name: i }));
  }
  detach(i) {
    if (!i) {
      if (this._mode == 3)
        for (const r in this._events)
          this._socket.send(JSON.stringify({ action: "unsubscribe", key: r }));
      return void (this._events = {});
    }
    const { id: t, name: a } = i, o = this._events[a];
    if (o) {
      const r = o.filter((s) => s.id != t);
      r.length ? this._events[a] = r : (delete this._events[a], this._mode == 3 && this._socket.send(JSON.stringify({ action: "unsubscribe", name: a })));
    }
  }
  fire(i, t) {
    const a = this._events[i];
    if (a)
      for (let o = 0; o < a.length; o++)
        a[o].handler(t);
  }
  onError(i) {
    return null;
  }
  onCall(i, t) {
  }
  onResponse(i, t) {
  }
}
class ba {
  constructor(i, t) {
    const a = new ya({ url: i, token: t });
    a.fetch = function(o, r) {
      const s = { headers: this.headers() };
      return r && (s.method = "POST", s.body = r), fetch(o, s).then((_) => _.json());
    }, this._ready = a.load().then((o) => this._remote = o);
  }
  ready() {
    return this._ready;
  }
  on(i, t) {
    this.ready().then((a) => {
      if (typeof i == "string")
        a.on(i, t);
      else
        for (const o in i)
          a.on(o, i[o]);
    });
  }
}
function xa(e) {
  function i(a, o) {
    switch (a) {
      case "add-event":
        (function(r) {
          if (e.getEvent(r.id))
            return void console.warn(`Event with ID ${r.id} already exists. Skipping add.`);
          typeof r.start_date == "string" && (r.start_date = e.templates.parse_date(r.start_date)), typeof r.end_date == "string" && (r.end_date = e.templates.parse_date(r.end_date)), r.original_start && typeof r.original_start == "string" && (r.original_start = e.templates.parse_date(r.original_start)), t(() => {
            e.addEvent(r);
          });
        })(o);
        break;
      case "update-event":
        (function(r) {
          const s = r.id;
          if (!e.getEvent(s))
            return void console.warn(`Event with ID ${s} does not exist. Skipping update.`);
          const _ = e.getEvent(s);
          t(() => {
            for (let n in r)
              n !== "start_date" && n !== "end_date" && (_[n] = r[n]);
            typeof r.start_date == "string" && (_.start_date = e.templates.parse_date(r.start_date)), typeof r.end_date == "string" && (_.end_date = e.templates.parse_date(r.end_date)), r.original_start && typeof r.original_start == "string" && (_.original_start = e.templates.parse_date(r.original_start)), e.callEvent("onEventChanged", [s, _]), e.updateEvent(s), s !== r.id && e.changeEventId(s, r.id);
          });
        })(o);
        break;
      case "delete-event":
        (function(r) {
          const s = r.id;
          if (!e.getEvent(s))
            return void ((r.event_pid || r.recurring_event_id) && t(() => {
              e.addEvent(r);
            }));
          t(() => {
            const _ = e.getEvent(s);
            if (_) {
              if (_.rec_type || _.rrule) {
                e._roll_back_dates(_);
                const n = e._get_rec_markers(s);
                for (const d in n)
                  e.getEvent(d) && e.deleteEvent(d, !0);
              }
              if (e.getState().lightbox_id == s && (this._new_event = this._lightbox_id, r.id = this._lightbox_id, this._events[this._lightbox_id] = r, e.callEvent("onLiveUpdateCollision", [s, null, "delete", r]) === !1))
                return void e.endLightbox(!1, e._lightbox);
              e.deleteEvent(s, !0);
            }
          });
        })(o);
    }
  }
  function t(a) {
    e._dp ? e._dp.ignore(a) : a();
  }
  return { events: function(a) {
    if (!a || !a.event || !a.event.id)
      return void console.error("Invalid message format:", a);
    const { type: o, event: r } = a;
    if (!e._dp || !e._dp._in_progress[r.id]) {
      if (o === "add-event" && e._dp) {
        for (const s in e._dp._in_progress)
          if (e._dp.getState(s) === "inserted")
            return void e._dp.attachEvent("onFullSync", function() {
              e.getEvent(r.id) || i(o, r);
            }, { once: !0 });
      }
      i(o, r);
    }
  } };
}
function wa(e) {
  (function(i) {
    const t = {};
    i.attachEvent("onConfirmedBeforeEventDelete", function(a) {
      return t[a] = !0, !0;
    }), i.attachEvent("onEventDeleted", function(a, o) {
      if (!t[a])
        return;
      delete t[a];
      let r = i.copy(o);
      i.config.undo_deleted && !i.getState().new_event && i.message({ text: `<div class="dhx_info_message">
                            <span class="undo_popup_text">Event deleted</span>
                            <button class="undo_button" data-deleted-event-id="${o.id}">Undo</button>
                        </div>`, expire: 1e4, type: "popup_after_delete", callback: function(s) {
        s.target.closest(`[data-deleted-event-id="${o.id}"]`) && (r.rrule && r.duration && (r.end_date = new Date(r.start_date.valueOf() + 1e3 * r.duration), i.addEvent(r)), i.addEvent(r), i.render());
      } });
    });
  })(e), ga(e), ma(e), function(i) {
    i.batchUpdate = va(i);
  }(e), function(i) {
    i.ext || (i.ext = {}), i.ext.liveUpdates = { RemoteEvents: ba, remoteUpdates: xa(i) };
  }(e);
}
let ka = Date.now();
function st(e) {
  return !!(e && typeof e == "object" && e.getFullYear && e.getMonth && e.getDate);
}
const ve = { uid: function() {
  return ka++;
}, mixin: function(e, i, t) {
  const a = e, o = i;
  for (const r in o)
    (a[r] === void 0 || t) && (a[r] = o[r]);
  return e;
}, copy: function e(i) {
  let t;
  if (i && typeof i == "object")
    switch (!0) {
      case st(i):
        t = new Date(i);
        break;
      case (a = i, Array.isArray ? Array.isArray(a) : !!(a && typeof a == "object" && "length" in a && a.pop && a.push)):
        t = new Array(i.length);
        for (let o = 0; o < i.length; o++)
          t[o] = e(i[o]);
        break;
      case function(o) {
        return !(!o || typeof o != "object" || Function.prototype.toString.call(o.constructor) !== "function String() { [native code] }");
      }(i):
        t = new String(i);
        break;
      case function(o) {
        return !(!o || typeof o != "object" || Function.prototype.toString.call(o.constructor) !== "function Number() { [native code] }");
      }(i):
        t = new Number(i);
        break;
      case function(o) {
        return !(!o || typeof o != "object" || Function.prototype.toString.call(o.constructor) !== "function Boolean() { [native code] }");
      }(i):
        t = new Boolean(i);
        break;
      default:
        t = {};
        for (const o in i)
          if (Object.prototype.hasOwnProperty.call(i, o)) {
            const r = i[o], s = typeof r;
            s === "string" || s === "number" || s === "boolean" ? t[o] = r : st(r) ? t[o] = new Date(r) : t[o] = e(r);
          }
    }
  var a;
  return t || i;
}, defined: function(e) {
  return e !== void 0;
}, isDate: st, delay: function(e, i) {
  let t;
  const a = function(...o) {
    a.$cancelTimeout(), a.$pending = !0, t = setTimeout(function() {
      e.apply(this, o), a.$pending = !1;
    }, i);
  };
  return a.$pending = !1, a.$cancelTimeout = function() {
    clearTimeout(t), a.$pending = !1;
  }, a.$execute = function(...o) {
    e.apply(this, o), a.$cancelTimeout();
  }, a;
} };
function Ea(e) {
  function i(y) {
    var h = document.createElement("div");
    return (y || "").split(" ").forEach(function(v) {
      h.classList.add(v);
    }), h;
  }
  var t = function() {
    return i("dhx_cal_navbar_rows_container");
  }, a = function() {
    return i("dhx_cal_navbar_row");
  }, o = function(y) {
    var h = i("dhx_cal_tab");
    return h.setAttribute("name", y.view + "_tab"), h.setAttribute("data-tab", y.view), e.config.fix_tab_position && (y.$firstTab ? h.classList.add("dhx_cal_tab_first") : y.$lastTab ? h.classList.add("dhx_cal_tab_last") : y.view !== "week" && h.classList.add("dhx_cal_tab_standalone"), y.$segmentedTab && h.classList.add("dhx_cal_tab_segmented")), h;
  }, r = function() {
    return i("dhx_cal_date");
  }, s = function(y) {
    return i("dhx_cal_nav_button dhx_cal_nav_button_custom dhx_cal_tab");
  }, _ = function(y) {
    return i("dhx_cal_" + y.view + "_button dhx_cal_nav_button");
  }, n = function() {
    return i("dhx_cal_line_spacer");
  }, d = function(y) {
    var h = i("dhx_minical_icon");
    return y.click || h.$_eventAttached || e.event(h, "click", function() {
      e.isCalendarVisible() ? e.destroyCalendar() : e.renderCalendar({ position: this, date: e.getState().date, navigation: !0, handler: function(v, c) {
        e.setCurrentView(v), e.destroyCalendar();
      } });
    }), h;
  };
  function l(y) {
    var h = function(p) {
      var m;
      if (p.view)
        switch (p.view) {
          case "today":
          case "next":
          case "prev":
            m = _;
            break;
          case "date":
            m = r;
            break;
          case "spacer":
            m = n;
            break;
          case "button":
            m = s;
            break;
          case "minicalendar":
            m = d;
            break;
          default:
            m = o;
        }
      else
        p.rows ? m = t : p.cols && (m = a);
      return m;
    }(y);
    if (h) {
      var v = h(y);
      if (y.css && v.classList.add(y.css), y.width && ((c = y.width) === 1 * c && (c += "px"), v.style.width = c), y.height && ((c = y.height) === 1 * c && (c += "px"), v.style.height = c), y.click && e.event(v, "click", y.click), y.html && (v.innerHTML = y.html), y.align) {
        var c = "";
        y.align == "right" ? c = "flex-end" : y.align == "left" && (c = "flex-start"), v.style.justifyContent = c;
      }
      return v;
    }
  }
  function u(y) {
    return typeof y == "string" && (y = { view: y }), y.view || y.rows || y.cols || (y.view = "button"), y;
  }
  function g(y) {
    var h, v = document.createDocumentFragment();
    h = Array.isArray(y) ? y : [y];
    for (var c = 0; c < h.length; c++) {
      var p, m = u(h[c]);
      m.view === "day" && h[c + 1] && ((p = u(h[c + 1])).view !== "week" && p.view !== "month" || (m.$firstTab = !0, m.$segmentedTab = !0)), m.view === "week" && h[c - 1] && ((p = u(h[c + 1])).view !== "week" && p.view !== "month" || (m.$segmentedTab = !0)), m.view === "month" && h[c - 1] && ((p = u(h[c - 1])).view !== "week" && p.view !== "day" || (m.$lastTab = !0, m.$segmentedTab = !0));
      var b = l(m);
      v.appendChild(b), (m.cols || m.rows) && b.appendChild(g(m.cols || m.rows));
    }
    return v;
  }
  e._init_nav_bar = function(y) {
    var h = this.$container.querySelector(".dhx_cal_navline");
    return h || ((h = document.createElement("div")).className = "dhx_cal_navline dhx_cal_navline_flex", e._update_nav_bar(y, h), h);
  };
  var x = null;
  e._update_nav_bar = function(y, h) {
    if (y) {
      var v = !1, c = y.height || e.xy.nav_height;
      x !== null && x === c || (v = !0), v && (e.xy.nav_height = c), h.innerHTML = "", h.appendChild(g(y)), e.unset_actions(), e._els = [], e.get_elements(), e.set_actions(), h.style.display = c === 0 ? "none" : "", x = c;
    }
  };
}
function Da(e) {
  function i(r) {
    return r.isConnected !== void 0 ? r.isConnected : document.body.contains(r);
  }
  function t(r) {
    return { w: r.innerWidth || document.documentElement.clientWidth, h: r.innerHeight || document.documentElement.clientHeight };
  }
  function a(r, s) {
    var _, n = t(s);
    r.event(s, "resize", function() {
      clearTimeout(_), _ = setTimeout(function() {
        if (i(r.$container) && !r.$destroyed) {
          var d, l, u = t(s);
          l = u, ((d = n).w != l.w || d.h != l.h) && (n = u, o(r));
        }
      }, 150);
    });
  }
  function o(r) {
    r.$initialized && !r.$destroyed && r.$root && i(r.$root) && r.callEvent("onSchedulerResize", []) && (r.updateView(), r.callEvent("onAfterSchedulerResize", []));
  }
  (function(r) {
    var s = r.$container;
    if (window.getComputedStyle(s).getPropertyValue("position") == "static" && (s.style.position = "relative"), window.ResizeObserver) {
      let n = !0;
      const d = new ResizeObserver(function(l) {
        n ? n = !1 : o(r);
      });
      d.observe(s), r.attachEvent("onDestroy", function() {
        d.unobserve(s);
      });
    } else {
      var _ = document.createElement("iframe");
      _.className = "scheduler_container_resize_watcher", _.tabIndex = -1, r.config.wai_aria_attributes && (_.setAttribute("role", "none"), _.setAttribute("aria-hidden", !0)), window.Sfdc || window.$A || window.Aura ? function(n) {
        var d = n.$root.offsetHeight, l = n.$root.offsetWidth;
        (function u() {
          n.$destroyed || (n.$root && (n.$root.offsetHeight == d && n.$root.offsetWidth == l || o(n), d = n.$root.offsetHeight, l = n.$root.offsetWidth), setTimeout(u, 200));
        })();
      }(r) : (s.appendChild(_), _.contentWindow ? a(r, _.contentWindow) : (s.removeChild(_), a(r, window)));
    }
  })(e);
}
class Sa {
  constructor() {
    this._silent_mode = !1, this.listeners = {};
  }
  _silentStart() {
    this._silent_mode = !0;
  }
  _silentEnd() {
    this._silent_mode = !1;
  }
}
function it(e) {
  const i = new Sa();
  e.attachEvent = function(t, a, o) {
    t = "ev_" + t.toLowerCase(), i.listeners[t] || (i.listeners[t] = function(s) {
      let _ = {}, n = 0;
      const d = function(...l) {
        let u = !0;
        for (const g in _) {
          const x = _[g].apply(s, l);
          u = u && x;
        }
        return u;
      };
      return d.addEvent = function(l, u) {
        if (typeof l == "function") {
          let g;
          if (u && u.id ? g = u.id : (g = n, n++), u && u.once) {
            const x = l;
            l = function() {
              x(), d.removeEvent(g);
            };
          }
          return _[g] = l, g;
        }
        return !1;
      }, d.removeEvent = function(l) {
        delete _[l];
      }, d.clear = function() {
        _ = {};
      }, d;
    }(this)), o && o.thisObject && (a = a.bind(o.thisObject));
    let r = t + ":" + i.listeners[t].addEvent(a, o);
    return o && o.id && (r = o.id), r;
  }, e.attachAll = function(t) {
    this.attachEvent("listen_all", t);
  }, e.callEvent = function(t, a) {
    if (i._silent_mode)
      return !0;
    const o = "ev_" + t.toLowerCase(), r = i.listeners;
    return r.ev_listen_all && r.ev_listen_all.apply(this, [t].concat(a)), !r[o] || r[o].apply(this, a);
  }, e.checkEvent = function(t) {
    return !!i.listeners["ev_" + t.toLowerCase()];
  }, e.detachEvent = function(t) {
    if (t) {
      let a = i.listeners;
      for (const r in a)
        a[r].removeEvent(t);
      const o = String(t).split(":");
      if (a = i.listeners, o.length === 2) {
        const r = o[0], s = o[1];
        a[r] && a[r].removeEvent(s);
      }
    }
  }, e.detachAllEvents = function() {
    for (const t in i.listeners)
      i.listeners[t].clear();
  };
}
const Ma = function(e, i, t) {
  e.addEventListener ? e.addEventListener(i, t, !1) : e.attachEvent && e.attachEvent("on" + i, t);
}, Na = function(e, i, t) {
  e.removeEventListener ? e.removeEventListener(i, t, !1) : e.detachEvent && e.detachEvent("on" + i, t);
};
function Ta(e) {
  var i = function() {
    const t = (a = Ma, o = Na) => {
      const r = [], s = { attach(_, n, d, l) {
        r.push({ element: _, event: n, callback: d, capture: l }), a(_, n, d, l);
      }, detach(_, n, d, l) {
        o(_, n, d, l);
        for (let u = 0; u < r.length; u++) {
          const g = r[u];
          g.element === _ && g.event === n && g.callback === d && g.capture === l && (r.splice(u, 1), u--);
        }
      }, detachAll() {
        const _ = r.slice();
        for (let n = 0; n < _.length; n++) {
          const d = _[n];
          s.detach(d.element, d.event, d.callback, d.capture), s.detach(d.element, d.event, d.callback, void 0), s.detach(d.element, d.event, d.callback, !1), s.detach(d.element, d.event, d.callback, !0);
        }
        r.splice(0, r.length);
      }, extend() {
        return t(this.event, this.eventRemove);
      } };
      return s;
    };
    return t();
  }();
  e.event = i.attach, e.eventRemove = i.detach, e._eventRemoveAll = i.detachAll, e._createDomEventScope = i.extend, e._trim = function(t) {
    return (String.prototype.trim || function() {
      return this.replace(/^\s+|\s+$/g, "");
    }).apply(t);
  }, e._isDate = function(t) {
    return !(!t || typeof t != "object") && !!(t.getFullYear && t.getMonth && t.getDate);
  }, e._isObject = function(t) {
    return t && typeof t == "object";
  };
}
function Ct(e) {
  let i = 0, t = 0, a = 0, o = 0;
  const r = e;
  if (e.getBoundingClientRect) {
    const s = e.getBoundingClientRect(), _ = document.body, n = document.documentElement || document.body.parentNode || document.body, d = window.pageYOffset || n.scrollTop || _.scrollTop, l = window.pageXOffset || n.scrollLeft || _.scrollLeft, u = n.clientTop || _.clientTop || 0, g = n.clientLeft || _.clientLeft || 0;
    i = s.top + d - u, t = s.left + l - g, a = document.body.offsetWidth - s.right, o = document.body.offsetHeight - s.bottom;
  } else {
    let s = e;
    for (; s; )
      i += parseInt(String(s.offsetTop), 10), t += parseInt(String(s.offsetLeft), 10), s = s.offsetParent;
    a = document.body.offsetWidth - r.offsetWidth - t, o = document.body.offsetHeight - r.offsetHeight - i;
  }
  return { y: Math.round(i), x: Math.round(t), width: r.offsetWidth, height: r.offsetHeight, right: Math.round(a), bottom: Math.round(o) };
}
function Zt(e) {
  if (!e)
    return "";
  let i = e.className || "";
  return typeof i != "string" && e.className.baseVal && (i = e.className.baseVal), typeof i == "string" && i.indexOf || (i = ""), i || "";
}
function Qt(e, i, t = !0) {
  let a = e.target || ("srcElement" in e ? e.srcElement : null);
  for (; a; ) {
    const o = Zt(a);
    if (o) {
      const r = o.indexOf(i);
      if (r >= 0) {
        if (!t)
          return a;
        const s = r === 0 || !(o.charAt(r - 1) || "").trim(), _ = r + i.length >= o.length || !o.charAt(r + i.length).trim();
        if (s && _)
          return a;
      }
    }
    a = a.parentNode;
  }
  return null;
}
function Aa(e) {
  let i = !1, t = !1;
  if (window.getComputedStyle) {
    const r = window.getComputedStyle(e, null);
    i = r.display, t = r.visibility;
  } else
    e.currentStyle && (i = e.currentStyle.display, t = e.currentStyle.visibility);
  let a = !1;
  const o = Qt({ target: e }, "dhx_form_repeat", !1);
  return o && (a = o.style.height === "0px"), a = a || !e.offsetHeight, i !== "none" && t !== "hidden" && !a;
}
function Ca(e) {
  const i = e.getAttribute("tabindex");
  return i !== null && !Number.isNaN(Number(i)) && Number(i) >= 0;
}
function Oa(e) {
  return !{ a: !0, area: !0 }[e.nodeName.toLowerCase()] || !!e.getAttribute("href");
}
function La(e) {
  return !{ input: !0, select: !0, textarea: !0, button: !0, object: !0 }[e.nodeName.toLowerCase()] || !e.hasAttribute("disabled");
}
function ea() {
  const e = document.head;
  return !(!e.createShadowRoot && !e.attachShadow);
}
function Ot(e) {
  if (!e || !ea())
    return document.body;
  let i = e;
  for (; i.parentNode; )
    if (i = i.parentNode, i instanceof ShadowRoot)
      return i.host;
  return document.body;
}
const Ce = { getAbsoluteLeft(e) {
  return this.getOffset(e).left + (parseInt(window.getComputedStyle(e).paddingLeft, 10) || 0);
}, getAbsoluteTop(e) {
  return this.getOffset(e).top + (parseInt(window.getComputedStyle(e).paddingTop, 10) || 0);
}, getOffsetSum(e) {
  let i = 0, t = 0, a = e;
  for (; a; )
    i += parseInt(String(a.offsetTop), 10), t += parseInt(String(a.offsetLeft), 10), a = a.offsetParent;
  return { top: i, left: t };
}, getOffsetRect(e) {
  var o;
  const i = e.getBoundingClientRect();
  let t = 0, a = 0;
  if (/Mobi/.test(navigator.userAgent)) {
    const r = document.createElement("div");
    r.style.position = "absolute", r.style.left = "0px", r.style.top = "0px", r.style.width = "1px", r.style.height = "1px", document.body.appendChild(r);
    const s = r.getBoundingClientRect();
    t = i.top - s.top, a = i.left - s.left, (o = r.parentNode) == null || o.removeChild(r);
  } else {
    const r = document.body, s = document.documentElement, _ = window.pageYOffset || s.scrollTop || r.scrollTop, n = window.pageXOffset || s.scrollLeft || r.scrollLeft, d = s.clientTop || r.clientTop || 0, l = s.clientLeft || r.clientLeft || 0;
    t = i.top + _ - d, a = i.left + n - l;
  }
  return { top: Math.round(t), left: Math.round(a) };
}, getOffset(e) {
  return this.getOffsetSum(e);
}, closest: (e, i) => e && i ? function(t, a) {
  if (typeof t.closest == "function")
    return t.closest(a);
  let o = t;
  if (!document.documentElement.contains(o))
    return null;
  do {
    const r = o, s = r.matches || r.msMatchesSelector || r.webkitMatchesSelector;
    if (s != null && s.call(o, a))
      return o;
    o = o.parentElement || o.parentNode;
  } while (o !== null && o.nodeType === 1);
  return console.error("Your browser is not supported"), null;
}(e, i) : null, insertAfter(e, i) {
  i.parentNode && (i.nextSibling ? i.parentNode.insertBefore(e, i.nextSibling) : i.parentNode.appendChild(e));
}, remove(e) {
  e != null && e.parentNode && e.parentNode.removeChild(e);
}, isChildOf: (e, i) => i.contains(e), getFocusableNodes: function(e) {
  const i = e.querySelectorAll(["a[href]", "area[href]", "input", "select", "textarea", "button", "iframe", "object", "embed", "[tabindex]", "[contenteditable]"].join(", ")), t = Array.from(i);
  for (let a = 0; a < t.length; a++)
    t[a].$position = a;
  t.sort((a, o) => a.tabIndex === 0 && o.tabIndex !== 0 ? 1 : a.tabIndex !== 0 && o.tabIndex === 0 ? -1 : a.tabIndex === o.tabIndex ? (a.$position || 0) - (o.$position || 0) : a.tabIndex < o.tabIndex ? -1 : 1);
  for (let a = 0; a < t.length; a++) {
    const o = t[a];
    (Ca(o) || La(o) || Oa(o)) && Aa(o) || (t.splice(a, 1), a--);
  }
  return t;
}, getClassName: Zt, locateCss: Qt, getRootNode: Ot, hasShadowParent: function(e) {
  return !!Ot(e);
}, isShadowDomSupported: ea, getActiveElement: function() {
  var i, t;
  let e = document.activeElement;
  return e != null && e.shadowRoot && (e = ((i = e.shadowRoot) == null ? void 0 : i.activeElement) || e), e === document.body && document.getSelection && (e = ((t = document.getSelection()) == null ? void 0 : t.focusNode) || document.body), e;
}, getRelativeEventPosition: function(e, i) {
  const t = document.documentElement, a = Ct(i);
  return { x: e.clientX - t.clientLeft - a.x + i.scrollLeft, y: e.clientY - t.clientTop - a.y + i.scrollTop };
}, getTargetNode: function(e) {
  let i;
  if ("tagName" in e)
    i = e;
  else {
    const t = e || window.event;
    i = t.target || t.srcElement, i != null && i.shadowRoot && t.composedPath && (i = t.composedPath()[0]);
  }
  return i;
}, getNodePosition: function(e) {
  return Ct(e);
} }, ta = typeof window < "u", Se = ta && typeof navigator < "u" ? navigator.userAgent : "", $a = { isIE: Se.includes("MSIE") || Se.includes("Trident"), isOpera: Se.includes("Opera"), isChrome: Se.includes("Chrome"), isKHTML: Se.includes("Safari") || Se.includes("Konqueror"), isFF: Se.includes("Firefox"), isIPad: /iPad/i.test(Se), isEdge: Se.includes("Edge"), isNode: !ta || typeof navigator > "u" };
function aa(e) {
  if (typeof e == "string")
    return e;
  if (typeof e == "number")
    return String(e);
  var i = "";
  for (var t in e) {
    var a = "";
    e.hasOwnProperty(t) && (a = t + "=" + (a = typeof e[t] == "string" ? encodeURIComponent(e[t]) : typeof e[t] == "number" ? e[t] : encodeURIComponent(JSON.stringify(e[t]))), i.length && (a = "&" + a), i += a);
  }
  return i;
}
function Lt(e) {
  return e ? typeof e == "string" ? e : aa(e) : "";
}
function je(e, i) {
  const t = Array.from(i);
  if (t.length === 0)
    throw new Error("Arguments list of query is wrong.");
  const a = { method: e, url: "" };
  if (t.length === 1) {
    const o = t[0];
    return typeof o == "string" ? (a.url = o, a.async = !0) : (a.url = o.url, a.async = o.async ?? !0, a.callback = o.callback, a.headers = o.headers), e !== "POST" && e !== "PUT" || (a.data = Lt(o.data)), a;
  }
  switch (a.url = t[0], e) {
    case "GET":
    case "DELETE":
      a.callback = t[1], a.headers = t[2];
      break;
    case "POST":
    case "PUT":
      a.data = Lt(t[1]), a.callback = t[2], a.headers = t[3];
  }
  return a;
}
function Ha(e) {
  var i = function(r, s) {
    for (var _ = "var temp=date.match(/[a-zA-Z]+|[0-9]+/g);", n = r.match(/%[a-zA-Z]/g), d = 0; d < n.length; d++)
      switch (n[d]) {
        case "%j":
        case "%d":
          _ += "set[2]=temp[" + d + "]||1;";
          break;
        case "%n":
        case "%m":
          _ += "set[1]=(temp[" + d + "]||1)-1;";
          break;
        case "%y":
          _ += "set[0]=temp[" + d + "]*1+(temp[" + d + "]>50?1900:2000);";
          break;
        case "%g":
        case "%G":
        case "%h":
        case "%H":
          _ += "set[3]=temp[" + d + "]||0;";
          break;
        case "%i":
          _ += "set[4]=temp[" + d + "]||0;";
          break;
        case "%Y":
          _ += "set[0]=temp[" + d + "]||0;";
          break;
        case "%a":
        case "%A":
          _ += "set[3]=set[3]%12+((temp[" + d + "]||'').toLowerCase()=='am'?0:12);";
          break;
        case "%s":
          _ += "set[5]=temp[" + d + "]||0;";
          break;
        case "%M":
          _ += "set[1]=this.locale.date.month_short_hash[temp[" + d + "]]||0;";
          break;
        case "%F":
          _ += "set[1]=this.locale.date.month_full_hash[temp[" + d + "]]||0;";
      }
    var l = "set[0],set[1],set[2],set[3],set[4],set[5]";
    return s && (l = " Date.UTC(" + l + ")"), new Function("date", "var set=[0,0,1,0,0,0]; " + _ + " return new Date(" + l + ");");
  }, t = function(r, s) {
    const _ = r.match(/%[a-zA-Z]/g);
    return function(n) {
      for (var d = [0, 0, 1, 0, 0, 0], l = n.match(/[a-zA-Z]+|[0-9]+/g), u = 0; u < _.length; u++)
        switch (_[u]) {
          case "%j":
          case "%d":
            d[2] = l[u] || 1;
            break;
          case "%n":
          case "%m":
            d[1] = (l[u] || 1) - 1;
            break;
          case "%y":
            d[0] = 1 * l[u] + (l[u] > 50 ? 1900 : 2e3);
            break;
          case "%g":
          case "%G":
          case "%h":
          case "%H":
            d[3] = l[u] || 0;
            break;
          case "%i":
            d[4] = l[u] || 0;
            break;
          case "%Y":
            d[0] = l[u] || 0;
            break;
          case "%a":
          case "%A":
            d[3] = d[3] % 12 + ((l[u] || "").toLowerCase() == "am" ? 0 : 12);
            break;
          case "%s":
            d[5] = l[u] || 0;
            break;
          case "%M":
            d[1] = e.locale.date.month_short_hash[l[u]] || 0;
            break;
          case "%F":
            d[1] = e.locale.date.month_full_hash[l[u]] || 0;
        }
      return s ? new Date(Date.UTC(d[0], d[1], d[2], d[3], d[4], d[5])) : new Date(d[0], d[1], d[2], d[3], d[4], d[5]);
    };
  };
  let a;
  function o() {
    var r = !1;
    return e.config.csp === "auto" ? (a === void 0 && (a = function() {
      try {
        new Function("cspEnabled = false;"), a = !1;
      } catch {
        a = !0;
      }
      return a;
    }()), r = a) : r = e.config.csp, r;
  }
  e.date = { init: function() {
    for (var r = e.locale.date.month_short, s = e.locale.date.month_short_hash = {}, _ = 0; _ < r.length; _++)
      s[r[_]] = _;
    for (r = e.locale.date.month_full, s = e.locale.date.month_full_hash = {}, _ = 0; _ < r.length; _++)
      s[r[_]] = _;
  }, date_part: function(r) {
    const s = new Date(r);
    var _ = new Date(s);
    return s.setHours(0), s.setMinutes(0), s.setSeconds(0), s.setMilliseconds(0), s.getHours() && (s.getDate() < _.getDate() || s.getMonth() < _.getMonth() || s.getFullYear() < _.getFullYear()) && s.setTime(s.getTime() + 36e5 * (24 - s.getHours())), s;
  }, time_part: function(r) {
    return (r.valueOf() / 1e3 - 60 * r.getTimezoneOffset()) % 86400;
  }, week_start: function(r) {
    var s = r.getDay();
    return e.config.start_on_monday && (s === 0 ? s = 6 : s--), this.date_part(this.add(r, -1 * s, "day"));
  }, month_start: function(r) {
    const s = new Date(r);
    return s.setDate(1), this.date_part(s);
  }, year_start: function(r) {
    const s = new Date(r);
    return s.setMonth(0), this.month_start(s);
  }, day_start: function(r) {
    const s = new Date(r);
    return this.date_part(s);
  }, _add_days: function(r, s) {
    var _ = new Date(r.valueOf());
    if (_.setDate(_.getDate() + s), s == Math.round(s) && s > 0) {
      var n = (+_ - +r) % 864e5;
      if (n && r.getTimezoneOffset() == _.getTimezoneOffset()) {
        var d = n / 36e5;
        _.setTime(_.getTime() + 60 * (24 - d) * 60 * 1e3);
      }
    }
    return s >= 0 && !r.getHours() && _.getHours() && (_.getDate() < r.getDate() || _.getMonth() < r.getMonth() || _.getFullYear() < r.getFullYear()) && _.setTime(_.getTime() + 36e5 * (24 - _.getHours())), _;
  }, add: function(r, s, _) {
    var n = new Date(r.valueOf());
    switch (_) {
      case "day":
        n = e.date._add_days(n, s);
        break;
      case "week":
        n = e.date._add_days(n, 7 * s);
        break;
      case "month":
        n.setMonth(n.getMonth() + s);
        break;
      case "year":
        n.setYear(n.getFullYear() + s);
        break;
      case "hour":
        n.setTime(n.getTime() + 60 * s * 60 * 1e3);
        break;
      case "minute":
        n.setTime(n.getTime() + 60 * s * 1e3);
        break;
      default:
        return e.date["add_" + _](r, s, _);
    }
    return n;
  }, to_fixed: function(r) {
    return r < 10 ? "0" + r : r;
  }, copy: function(r) {
    return new Date(r.valueOf());
  }, date_to_str: function(r, s) {
    return o() ? function(_, n) {
      return function(d) {
        return _.replace(/%[a-zA-Z]/g, function(l) {
          switch (l) {
            case "%d":
              return n ? e.date.to_fixed(d.getUTCDate()) : e.date.to_fixed(d.getDate());
            case "%m":
              return n ? e.date.to_fixed(d.getUTCMonth() + 1) : e.date.to_fixed(d.getMonth() + 1);
            case "%j":
              return n ? d.getUTCDate() : d.getDate();
            case "%n":
              return n ? d.getUTCMonth() + 1 : d.getMonth() + 1;
            case "%y":
              return n ? e.date.to_fixed(d.getUTCFullYear() % 100) : e.date.to_fixed(d.getFullYear() % 100);
            case "%Y":
              return n ? d.getUTCFullYear() : d.getFullYear();
            case "%D":
              return n ? e.locale.date.day_short[d.getUTCDay()] : e.locale.date.day_short[d.getDay()];
            case "%l":
              return n ? e.locale.date.day_full[d.getUTCDay()] : e.locale.date.day_full[d.getDay()];
            case "%M":
              return n ? e.locale.date.month_short[d.getUTCMonth()] : e.locale.date.month_short[d.getMonth()];
            case "%F":
              return n ? e.locale.date.month_full[d.getUTCMonth()] : e.locale.date.month_full[d.getMonth()];
            case "%h":
              return n ? e.date.to_fixed((d.getUTCHours() + 11) % 12 + 1) : e.date.to_fixed((d.getHours() + 11) % 12 + 1);
            case "%g":
              return n ? (d.getUTCHours() + 11) % 12 + 1 : (d.getHours() + 11) % 12 + 1;
            case "%G":
              return n ? d.getUTCHours() : d.getHours();
            case "%H":
              return n ? e.date.to_fixed(d.getUTCHours()) : e.date.to_fixed(d.getHours());
            case "%i":
              return n ? e.date.to_fixed(d.getUTCMinutes()) : e.date.to_fixed(d.getMinutes());
            case "%a":
              return n ? d.getUTCHours() > 11 ? "pm" : "am" : d.getHours() > 11 ? "pm" : "am";
            case "%A":
              return n ? d.getUTCHours() > 11 ? "PM" : "AM" : d.getHours() > 11 ? "PM" : "AM";
            case "%s":
              return n ? e.date.to_fixed(d.getUTCSeconds()) : e.date.to_fixed(d.getSeconds());
            case "%W":
              return n ? e.date.to_fixed(e.date.getUTCISOWeek(d)) : e.date.to_fixed(e.date.getISOWeek(d));
            default:
              return l;
          }
        });
      };
    }(r, s) : (r = r.replace(/%[a-zA-Z]/g, function(_) {
      switch (_) {
        case "%d":
          return '"+this.date.to_fixed(date.getDate())+"';
        case "%m":
          return '"+this.date.to_fixed((date.getMonth()+1))+"';
        case "%j":
          return '"+date.getDate()+"';
        case "%n":
          return '"+(date.getMonth()+1)+"';
        case "%y":
          return '"+this.date.to_fixed(date.getFullYear()%100)+"';
        case "%Y":
          return '"+date.getFullYear()+"';
        case "%D":
          return '"+this.locale.date.day_short[date.getDay()]+"';
        case "%l":
          return '"+this.locale.date.day_full[date.getDay()]+"';
        case "%M":
          return '"+this.locale.date.month_short[date.getMonth()]+"';
        case "%F":
          return '"+this.locale.date.month_full[date.getMonth()]+"';
        case "%h":
          return '"+this.date.to_fixed((date.getHours()+11)%12+1)+"';
        case "%g":
          return '"+((date.getHours()+11)%12+1)+"';
        case "%G":
          return '"+date.getHours()+"';
        case "%H":
          return '"+this.date.to_fixed(date.getHours())+"';
        case "%i":
          return '"+this.date.to_fixed(date.getMinutes())+"';
        case "%a":
          return '"+(date.getHours()>11?"pm":"am")+"';
        case "%A":
          return '"+(date.getHours()>11?"PM":"AM")+"';
        case "%s":
          return '"+this.date.to_fixed(date.getSeconds())+"';
        case "%W":
          return '"+this.date.to_fixed(this.date.getISOWeek(date))+"';
        default:
          return _;
      }
    }), s && (r = r.replace(/date\.get/g, "date.getUTC")), new Function("date", 'return "' + r + '";').bind(e));
  }, str_to_date: function(r, s, _) {
    var n = o() ? t : i, d = n(r, s), l = /^[0-9]{4}(\-|\/)[0-9]{2}(\-|\/)[0-9]{2} ?(([0-9]{1,2}:[0-9]{1,2})(:[0-9]{1,2})?)?$/, u = /^[0-9]{2}\/[0-9]{2}\/[0-9]{4} ?(([0-9]{1,2}:[0-9]{2})(:[0-9]{1,2})?)?$/, g = /^[0-9]{2}\-[0-9]{2}\-[0-9]{4} ?(([0-9]{1,2}:[0-9]{1,2})(:[0-9]{1,2})?)?$/, x = /^([\+-]?\d{4}(?!\d{2}\b))((-?)((0[1-9]|1[0-2])(\3([12]\d|0[1-9]|3[01]))?|W([0-4]\d|5[0-2])(-?[1-7])?|(00[1-9]|0[1-9]\d|[12]\d{2}|3([0-5]\d|6[1-6])))([T\s]((([01]\d|2[0-3])((:?)[0-5]\d)?|24\:?00)([\.,]\d+(?!:))?)?(\17[0-5]\d([\.,]\d+)?)?([zZ]|([\+-])([01]\d|2[0-3]):?([0-5]\d)?)?)?)?$/, y = n("%Y-%m-%d %H:%i:%s", s), h = n("%m/%d/%Y %H:%i:%s", s), v = n("%d-%m-%Y %H:%i:%s", s);
    return function(c) {
      if (!_ && !e.config.parse_exact_format) {
        if (c && c.getISOWeek)
          return new Date(c);
        if (typeof c == "number")
          return new Date(c);
        if (p = c, l.test(String(p)))
          return y(c);
        if (function(m) {
          return u.test(String(m));
        }(c))
          return h(c);
        if (function(m) {
          return g.test(String(m));
        }(c))
          return v(c);
        if (function(m) {
          return x.test(m);
        }(c))
          return new Date(c);
      }
      var p;
      return d.call(e, c);
    };
  }, getISOWeek: function(r) {
    if (!r)
      return !1;
    var s = (r = this.date_part(new Date(r))).getDay();
    s === 0 && (s = 7);
    var _ = new Date(r.valueOf());
    _.setDate(r.getDate() + (4 - s));
    var n = _.getFullYear(), d = Math.round((_.getTime() - new Date(n, 0, 1).getTime()) / 864e5);
    return 1 + Math.floor(d / 7);
  }, getUTCISOWeek: function(r) {
    return this.getISOWeek(this.convert_to_utc(r));
  }, convert_to_utc: function(r) {
    return new Date(r.getUTCFullYear(), r.getUTCMonth(), r.getUTCDate(), r.getUTCHours(), r.getUTCMinutes(), r.getUTCSeconds());
  } };
}
const za = [];
function qa(e) {
  let i = null, t = null, a = 0, o = null;
  function r(n) {
    return n.getAttribute(e.config.event_attribute);
  }
  function s(n) {
    const d = r(n);
    if (d === null)
      return;
    const l = i.get(d);
    l ? l.push(n) : i.set(d, [n]);
  }
  function _() {
    o = a > 0 ? t[a - 1] : null;
  }
  return { sync() {
    const n = e._rendered;
    if (i === null || t !== n || n.length < a || a > 0 && n[a - 1] !== o)
      (function(d) {
        i = /* @__PURE__ */ new Map(), t = d, a = d.length;
        for (let l = 0; l < d.length; l++)
          s(d[l]);
        _();
      })(n);
    else if (a !== n.length) {
      for (; a < n.length; a++)
        s(n[a]);
      _();
    }
  }, lookup(n) {
    return this.sync(), i.get(String(n)) || za;
  }, forget(n) {
    if (i === null)
      return;
    const d = r(n), l = d === null ? null : i.get(d);
    if (l) {
      const u = l.indexOf(n);
      u > -1 && l.splice(u, 1), l.length || i.delete(d);
    }
    a > 0 && a--, _();
  }, invalidate() {
    i = null, t = null, a = 0, o = null;
  } };
}
function na(e) {
  return (function() {
    var i = {};
    for (var t in this._events) {
      var a = this._events[t];
      a.id.toString().indexOf("#") == -1 && (i[a.id] = a);
    }
    return i;
  }).bind(e);
}
function Pa(e) {
  e._loaded = {}, e._load = function(t, a) {
    if (t = t || this._load_url) {
      var o;
      if (t += (t.indexOf("?") == -1 ? "?" : "&") + "timeshift=" + (/* @__PURE__ */ new Date()).getTimezoneOffset(), this.config.prevent_cache && (t += "&uid=" + this.uid()), a = a || this._date, this._load_mode) {
        var r = this.templates.load_format;
        for (a = this.date[this._load_mode + "_start"](new Date(a.valueOf())); a > this._min_date; )
          a = this.date.add(a, -1, this._load_mode);
        o = a;
        for (var s = !0; o < this._max_date; )
          o = this.date.add(o, 1, this._load_mode), this._loaded[r(a)] && s ? a = this.date.add(a, 1, this._load_mode) : s = !1;
        var _ = o;
        do
          o = _, _ = this.date.add(o, -1, this._load_mode);
        while (_ > a && this._loaded[r(_)]);
        if (o <= a)
          return !1;
        for (e.ajax.get(t + "&from=" + r(a) + "&to=" + r(o), n); a < o; )
          this._loaded[r(a)] = !0, a = this.date.add(a, 1, this._load_mode);
      } else
        e.ajax.get(t, n);
      return this.callEvent("onXLS", []), this.callEvent("onLoadStart", []), !0;
    }
    function n(d) {
      e.on_load(d), e.callEvent("onLoadEnd", []);
    }
  }, e._parsers = {}, function(t) {
    t._parsers.xml = { canParse: function(a, o) {
      if (o.responseXML && o.responseXML.firstChild)
        return !0;
      try {
        var r = t.ajax.parse(o.responseText), s = t.ajax.xmltop("data", r);
        if (s && s.tagName === "data")
          return !0;
      } catch {
      }
      return !1;
    }, parse: function(a) {
      var o;
      if (a.xmlDoc.responseXML || (a.xmlDoc.responseXML = t.ajax.parse(a.xmlDoc.responseText)), (o = t.ajax.xmltop("data", a.xmlDoc)).tagName != "data")
        return null;
      var r = o.getAttribute("dhx_security");
      r && (window.dhtmlx && (window.dhtmlx.security_key = r), t.security_key = r);
      for (var s = t.ajax.xpath("//coll_options", a.xmlDoc), _ = 0; _ < s.length; _++) {
        var n = s[_].getAttribute("for"), d = t.serverList[n];
        d || (t.serverList[n] = d = []), d.splice(0, d.length);
        for (var l = t.ajax.xpath(".//item", s[_]), u = 0; u < l.length; u++) {
          for (var g = l[u].attributes, x = { key: l[u].getAttribute("value"), label: l[u].getAttribute("label") }, y = 0; y < g.length; y++) {
            var h = g[y];
            h.nodeName != "value" && h.nodeName != "label" && (x[h.nodeName] = h.nodeValue);
          }
          d.push(x);
        }
      }
      s.length && t.callEvent("onOptionsLoad", []);
      var v = t.ajax.xpath("//userdata", a.xmlDoc);
      for (_ = 0; _ < v.length; _++) {
        var c = t._xmlNodeToJSON(v[_]);
        t._userdata[c.name] = c.text;
      }
      var p = [];
      for (o = t.ajax.xpath("//event", a.xmlDoc), _ = 0; _ < o.length; _++) {
        var m = p[_] = t._xmlNodeToJSON(o[_]);
        t._init_event(m);
      }
      return p;
    } };
  }(e), function(t) {
    t.json = t._parsers.json = { canParse: function(a) {
      if (a && typeof a == "object")
        return !0;
      if (typeof a == "string")
        try {
          var o = JSON.parse(a);
          return Object.prototype.toString.call(o) === "[object Object]" || Object.prototype.toString.call(o) === "[object Array]";
        } catch {
          return !1;
        }
      return !1;
    }, parse: function(a) {
      var o = [];
      typeof a == "string" && (a = JSON.parse(a)), Object.prototype.toString.call(a) === "[object Array]" ? o = a : a && (a.events ? o = a.events : a.data && (o = a.data)), o = o || [], a.dhx_security && (window.dhtmlx && (window.dhtmlx.security_key = a.dhx_security), t.security_key = a.dhx_security);
      var r = a && a.collections ? a.collections : {}, s = !1;
      for (var _ in r)
        if (r.hasOwnProperty(_)) {
          s = !0;
          var n = r[_], d = t.serverList[_];
          d || (t.serverList[_] = d = []), d.splice(0, d.length);
          for (var l = 0; l < n.length; l++) {
            var u = n[l], g = { key: u.value, label: u.label };
            for (var x in u)
              if (u.hasOwnProperty(x)) {
                if (x == "value" || x == "label")
                  continue;
                g[x] = u[x];
              }
            d.push(g);
          }
        }
      s && t.callEvent("onOptionsLoad", []);
      for (var y = [], h = 0; h < o.length; h++) {
        var v = o[h];
        t._init_event(v), y.push(v);
      }
      return y;
    } };
  }(e), function(t) {
    t.ical = t._parsers.ical = { canParse: function(a) {
      return typeof a == "string" && new RegExp("^BEGIN:VCALENDAR").test(a);
    }, parse: function(a) {
      var o = a.match(RegExp(this.c_start + "[^\f]*" + this.c_end, ""));
      if (o.length) {
        o[0] = o[0].replace(/[\r\n]+ /g, ""), o[0] = o[0].replace(/[\r\n]+(?=[a-z \t])/g, " "), o[0] = o[0].replace(/;[^:\r\n]*:/g, ":");
        for (var r, s = [], _ = RegExp("(?:" + this.e_start + ")([^\f]*?)(?:" + this.e_end + ")", "g"); (r = _.exec(o)) !== null; ) {
          for (var n, d = {}, l = /[^\r\n]+[\r\n]+/g; (n = l.exec(r[1])) !== null; )
            this.parse_param(n.toString(), d);
          d.uid && !d.id && (d.id = d.uid), s.push(d);
        }
        return s;
      }
    }, parse_param: function(a, o) {
      var r = a.indexOf(":");
      if (r != -1) {
        var s = a.substr(0, r).toLowerCase(), _ = a.substr(r + 1).replace(/\\,/g, ",").replace(/[\r\n]+$/, "");
        s == "summary" ? s = "text" : s == "dtstart" ? (s = "start_date", _ = this.parse_date(_, 0, 0)) : s == "dtend" && (s = "end_date", _ = this.parse_date(_, 0, 0)), o[s] = _;
      }
    }, parse_date: function(a, o, r) {
      var s = a.split("T"), _ = !1;
      s[1] && (o = s[1].substr(0, 2), r = s[1].substr(2, 2), _ = s[1][6] == "Z");
      var n = s[0].substr(0, 4), d = parseInt(s[0].substr(4, 2), 10) - 1, l = s[0].substr(6, 2);
      return t.config.server_utc || _ ? new Date(Date.UTC(n, d, l, o, r)) : new Date(n, d, l, o, r);
    }, c_start: "BEGIN:VCALENDAR", e_start: "BEGIN:VEVENT", e_end: "END:VEVENT", c_end: "END:VCALENDAR" };
  }(e), e.on_load = function(t) {
    var a;
    this.callEvent("onBeforeParse", []);
    var o = !1, r = !1;
    for (var s in this._parsers) {
      var _ = this._parsers[s];
      if (_.canParse(t.xmlDoc.responseText, t.xmlDoc)) {
        try {
          var n = t.xmlDoc.responseText;
          s === "xml" && (n = t), (a = _.parse(n)) || (o = !0);
        } catch {
          o = !0;
        }
        r = !0;
        break;
      }
    }
    if (!r)
      if (this._process && this[this._process])
        try {
          a = this[this._process].parse(t.xmlDoc.responseText);
        } catch {
          o = !0;
        }
      else
        o = !0;
    (o || t.xmlDoc.status && t.xmlDoc.status >= 400) && (this.callEvent("onLoadError", [t.xmlDoc]), a = []), this._process_loading(a), this.callEvent("onXLE", []), this.callEvent("onParse", []);
  }, e._process_loading = function(t) {
    this._loading = !0, this._not_render = !0;
    for (var a = 0; a < t.length; a++)
      this.callEvent("onEventLoading", [t[a]]) && this.addEvent(t[a]);
    this._not_render = !1, this._render_wait && this.render_view_data(), this._loading = !1, this._after_call && this._after_call(), this._after_call = null;
  }, e._init_event = function(t) {
    t.text = t.text || t._tagvalue || "", t.start_date = e._init_date(t.start_date), t.end_date = e._init_date(t.end_date);
  }, e._init_date = function(t) {
    return t ? typeof t == "string" ? e._helpers.parseDate(t) : new Date(t) : null;
  };
  const i = na(e);
  e.serialize = function() {
    const t = [], a = i();
    for (var o in a) {
      const _ = {};
      var r = a[o];
      for (var s in r) {
        if (s.charAt(0) == "$" || s.charAt(0) == "_")
          continue;
        let n;
        const d = r[s];
        n = e.utils.isDate(d) ? e.defined(e.templates.xml_format) ? e.templates.xml_format(d) : e.templates.format_date(d) : d, _[s] = n;
      }
      t.push(_);
    }
    return t;
  }, e.parse = function(t, a) {
    this._process = a, this.on_load({ xmlDoc: { responseText: t } });
  }, e.load = function(t, a) {
    typeof a == "string" && (this._process = a, a = arguments[2]), this._load_url = t, this._after_call = a, this._load(t, this._date);
  }, e.setLoadMode = function(t) {
    t == "all" && (t = ""), this._load_mode = t;
  }, e.serverList = function(t, a) {
    return a ? (this.serverList[t] = a.slice(0), this.serverList[t]) : (this.serverList[t] = this.serverList[t] || [], this.serverList[t]);
  }, e._userdata = {}, e._xmlNodeToJSON = function(t) {
    for (var a = {}, o = 0; o < t.attributes.length; o++)
      a[t.attributes[o].name] = t.attributes[o].value;
    for (o = 0; o < t.childNodes.length; o++) {
      var r = t.childNodes[o];
      r.nodeType == 1 && (a[r.tagName] = r.firstChild ? r.firstChild.nodeValue : "");
    }
    return a.text || (a.text = t.firstChild ? t.firstChild.nodeValue : ""), a;
  }, e.attachEvent("onXLS", function() {
    var t;
    this.config.show_loading === !0 && ((t = this.config.show_loading = document.createElement("div")).className = "dhx_loading", t.style.left = Math.round((this._x - 128) / 2) + "px", t.style.top = Math.round((this._y - 15) / 2) + "px", this._obj.appendChild(t));
  }), e.attachEvent("onXLE", function() {
    var t = this.config.show_loading;
    t && typeof t == "object" && (t.parentNode && t.parentNode.removeChild(t), this.config.show_loading = !0);
  });
}
function Ra(e) {
  function i() {
    const t = e.config.csp === !0, a = !!window.Sfdc || !!window.$A || window.Aura || "$shadowResolver$" in document.body;
    return t || a ? e.$root : document.body;
  }
  e._lightbox_controls = {}, e.formSection = function(t) {
    for (var a = this.config.lightbox.sections, o = 0; o < a.length && a[o].name != t; o++)
      ;
    if (o === a.length)
      return null;
    var r = a[o];
    e._lightbox || e.getLightbox();
    var s = e._lightbox.querySelector(`#${r.id}`), _ = s.nextSibling, n = { section: r, header: s, node: _, getValue: function(l) {
      return e.form_blocks[r.type].get_value(_, l || {}, r);
    }, setValue: function(l, u) {
      return e.form_blocks[r.type].set_value(_, l, u || {}, r);
    } }, d = e._lightbox_controls["get_" + r.type + "_control"];
    return d ? d(n) : n;
  }, e._lightbox_controls.get_template_control = function(t) {
    return t.control = t.node, t;
  }, e._lightbox_controls.get_select_control = function(t) {
    return t.control = t.node.getElementsByTagName("select")[0], t;
  }, e._lightbox_controls.get_textarea_control = function(t) {
    return t.control = t.node.getElementsByTagName("textarea")[0], t;
  }, e._lightbox_controls.get_time_control = function(t) {
    return t.control = t.node.getElementsByTagName("select"), t;
  }, e._lightbox_controls.defaults = { template: { height: 30 }, textarea: { height: 200 }, select: { height: 23 }, time: { height: 20 } }, e.form_blocks = { template: { render: function(t) {
    return `<div class='dhx_cal_ltext dhx_cal_template' ${t.height ? `style='height:${t.height}px;'` : ""}></div>`;
  }, set_value: function(t, a, o, r) {
    t.innerHTML = a || "";
  }, get_value: function(t, a, o) {
    return t.innerHTML || "";
  }, focus: function(t) {
  } }, textarea: { render: function(t) {
    return `<div class='dhx_cal_ltext' ${t.height ? `style='height:${t.height}px;'` : ""}><textarea ${t.placeholder ? `placeholder='${t.placeholder}'` : ""}></textarea></div>`;
  }, set_value: function(t, a, o) {
    e.form_blocks.textarea._get_input(t).value = a || "";
  }, get_value: function(t, a) {
    return e.form_blocks.textarea._get_input(t).value;
  }, focus: function(t) {
    var a = e.form_blocks.textarea._get_input(t);
    e._focus(a, !0);
  }, _get_input: function(t) {
    return t.getElementsByTagName("textarea")[0];
  } }, select: { render: function(t) {
    for (var a = `<div class='dhx_cal_ltext dhx_cal_select' ${t.height ? `style='height:${t.height}px;'` : ""}><select style='width:100%;'>`, o = 0; o < t.options.length; o++)
      a += "<option value='" + t.options[o].key + "'>" + t.options[o].label + "</option>";
    return a += "</select></div>";
  }, set_value: function(t, a, o, r) {
    var s = t.firstChild;
    !s._dhx_onchange && r.onchange && (e.event(s, "change", r.onchange), s._dhx_onchange = !0), a === void 0 && (a = (s.options[0] || {}).value), s.value = a || "";
  }, get_value: function(t, a) {
    return t.firstChild.value;
  }, focus: function(t) {
    var a = t.firstChild;
    e._focus(a, !0);
  } }, time: { render: function(t) {
    t.time_format || (t.time_format = ["%H:%i", "%d", "%m", "%Y"]), t._time_format_order = {};
    var a = t.time_format, o = e.config, r = e.date.date_part(e._currentDate()), s = 1440, _ = 0;
    e.config.limit_time_select && (s = 60 * o.last_hour + 1, _ = 60 * o.first_hour, r.setHours(o.first_hour));
    for (var n = "", d = 0; d < a.length; d++) {
      var l = a[d];
      d > 0 && (n += " ");
      var u = "", g = "";
      switch (l) {
        case "%Y":
          var x, y, h;
          u = "dhx_lightbox_year_select", t._time_format_order[3] = d, t.year_range && (isNaN(t.year_range) ? t.year_range.push && (y = t.year_range[0], h = t.year_range[1]) : x = t.year_range), x = x || 10;
          var v = v || Math.floor(x / 2);
          y = y || r.getFullYear() - v, h = h || y + x;
          for (var c = y; c < h; c++)
            g += "<option value='" + c + "'>" + c + "</option>";
          break;
        case "%m":
          for (u = "dhx_lightbox_month_select", t._time_format_order[2] = d, c = 0; c < 12; c++)
            g += "<option value='" + c + "'>" + this.locale.date.month_full[c] + "</option>";
          break;
        case "%d":
          for (u = "dhx_lightbox_day_select", t._time_format_order[1] = d, c = 1; c < 32; c++)
            g += "<option value='" + c + "'>" + c + "</option>";
          break;
        case "%H:%i":
          u = "dhx_lightbox_time_select", t._time_format_order[0] = d, c = _;
          var p = r.getDate();
          for (t._time_values = []; c < s; )
            g += "<option value='" + c + "'>" + this.templates.time_picker(r) + "</option>", t._time_values.push(c), r.setTime(r.valueOf() + 60 * this.config.time_step * 1e3), c = 24 * (r.getDate() != p ? 1 : 0) * 60 + 60 * r.getHours() + r.getMinutes();
      }
      if (g) {
        var m = e._waiAria.lightboxSelectAttrString(l);
        n += "<select class='" + u + "' " + (t.readonly ? "disabled='disabled'" : "") + m + ">" + g + "</select> ";
      }
    }
    return `<div class='dhx_section_time' ${t.height ? `style='height:${t.height}px;'` : ""}>${n}<span style='font-weight:normal; font-size:10pt;' class='dhx_section_time_spacer'> &nbsp;&ndash;&nbsp; </span>${n}</div>`;
  }, set_value: function(t, a, o, r) {
    var s, _, n = e.config, d = t.getElementsByTagName("select"), l = r._time_format_order;
    if (n.full_day) {
      if (!t._full_day) {
        var u = "<label class='dhx_fullday'><input type='checkbox' name='full_day' value='true'> " + e.locale.labels.full_day + "&nbsp;</label></input>";
        e.config.wide_form || (u = t.previousSibling.innerHTML + u), t.previousSibling.innerHTML = u, t._full_day = !0;
      }
      var g = t.previousSibling.getElementsByTagName("input")[0];
      g.checked = e.date.time_part(o.start_date) === 0 && e.date.time_part(o.end_date) === 0, d[l[0]].disabled = g.checked, d[l[0] + d.length / 2].disabled = g.checked, g.$_eventAttached || (g.$_eventAttached = !0, e.event(g, "click", function() {
        if (g.checked) {
          var v = {};
          e.form_blocks.time.get_value(t, v, r), s = e.date.date_part(v.start_date), (+(_ = e.date.date_part(v.end_date)) == +s || +_ >= +s && (o.end_date.getHours() !== 0 || o.end_date.getMinutes() !== 0)) && (_ = e.date.add(_, 1, "day"));
        } else
          s = null, _ = null;
        d[l[0]].disabled = g.checked, d[l[0] + d.length / 2].disabled = g.checked, h(d, 0, s || o.start_date), h(d, 4, _ || o.end_date);
      }));
    }
    if (n.auto_end_date && n.event_duration)
      for (var x = function() {
        n.auto_end_date && n.event_duration && (s = new Date(d[l[3]].value, d[l[2]].value, d[l[1]].value, 0, d[l[0]].value), _ = new Date(s.getTime() + 60 * e.config.event_duration * 1e3), h(d, 4, _));
      }, y = 0; y < 4; y++)
        d[y].$_eventAttached || (d[y].$_eventAttached = !0, e.event(d[y], "change", x));
    function h(v, c, p) {
      for (var m = r._time_values, b = 60 * p.getHours() + p.getMinutes(), D = b, k = !1, S = 0; S < m.length; S++) {
        var f = m[S];
        if (f === b) {
          k = !0;
          break;
        }
        f < b && (D = f);
      }
      v[c + l[0]].value = k ? b : D, k || D || (v[c + l[0]].selectedIndex = -1), v[c + l[1]].value = p.getDate(), v[c + l[2]].value = p.getMonth(), v[c + l[3]].value = p.getFullYear();
    }
    h(d, 0, o.start_date), h(d, 4, o.end_date);
  }, get_value: function(t, a, o) {
    var r = t.getElementsByTagName("select"), s = o._time_format_order;
    if (a.start_date = new Date(r[s[3]].value, r[s[2]].value, r[s[1]].value, 0, r[s[0]].value), a.end_date = new Date(r[s[3] + 4].value, r[s[2] + 4].value, r[s[1] + 4].value, 0, r[s[0] + 4].value), !r[s[3]].value || !r[s[3] + 4].value) {
      var _ = e.getEvent(e._lightbox_id);
      _ && (a.start_date = _.start_date, a.end_date = _.end_date);
    }
    return a.end_date <= a.start_date && (a.end_date = e.date.add(a.start_date, e.config.time_step, "minute")), { start_date: new Date(a.start_date), end_date: new Date(a.end_date) };
  }, focus: function(t) {
    e._focus(t.getElementsByTagName("select")[0]);
  } } }, e._setLbPosition = function(t) {
    t && (t.style.top = Math.max(i().offsetHeight / 2 - t.offsetHeight / 2, 0) + "px", t.style.left = Math.max(i().offsetWidth / 2 - t.offsetWidth / 2, 0) + "px");
  }, e.showCover = function(t) {
    t && (t.style.display = "block", this._setLbPosition(t)), e.config.responsive_lightbox && (document.documentElement.classList.add("dhx_cal_overflow_container"), i().classList.add("dhx_cal_overflow_container")), this.show_cover(), this._cover.style.display = "";
  }, e.showLightbox = function(t) {
    if (t)
      if (this.callEvent("onBeforeLightbox", [t])) {
        this.showCover(a);
        var a = this.getLightbox();
        this._setLbPosition(a), this._fill_lightbox(t, a), this._waiAria.lightboxVisibleAttr(a), this.callEvent("onLightbox", [t]);
      } else
        this._new_event && (this._new_event = null, e.getEvent(t) && delete e.getEvent(t).$new);
  }, e._fill_lightbox = function(t, a) {
    var o = this.getEvent(t), r = a.getElementsByTagName("span"), s = [];
    if (e.templates.lightbox_header) {
      s.push("");
      var _ = e.templates.lightbox_header(o.start_date, o.end_date, o);
      s.push(_), r[1].innerHTML = "", r[2].innerHTML = _;
    } else {
      var n = this.templates.event_header(o.start_date, o.end_date, o), d = (this.templates.event_bar_text(o.start_date, o.end_date, o) || "").substr(0, 70);
      s.push(n), s.push(d), r[1].innerHTML = n, r[2].innerHTML = d;
    }
    this._waiAria.lightboxHeader(a, s.join(" "));
    for (var l = this.config.lightbox.sections, u = 0; u < l.length; u++) {
      var g = l[u], x = e._get_lightbox_section_node(g), y = this.form_blocks[g.type], h = o[g.map_to] !== void 0 ? o[g.map_to] : g.default_value;
      y.set_value.call(this, x, h, o, g), l[u].focus && y.focus.call(this, x);
    }
    e._lightbox_id = t;
  }, e._get_lightbox_section_node = function(t) {
    return e._lightbox.querySelector(`#${t.id}`).nextSibling;
  }, e._lightbox_out = function(t) {
    for (var a = this.config.lightbox.sections, o = 0; o < a.length; o++) {
      var r = e._lightbox.querySelector(`#${a[o].id}`);
      r = r && r.nextSibling;
      var s = this.form_blocks[a[o].type].get_value.call(this, r, t, a[o]);
      a[o].map_to != "auto" && (t[a[o].map_to] = s);
    }
    return t;
  }, e._empty_lightbox = function(t) {
    var a = e._lightbox_id, o = this.getEvent(a);
    o && (this._lame_copy(o, t), this.setEvent(o.id, o), this._edit_stop_event(o, !0)), this.render_view_data();
  }, e.hide_lightbox = function(t) {
    e.endLightbox(!1, this.getLightbox());
  }, e.hideCover = function(t) {
    t && (t.style.display = "none"), this.hide_cover(), e.config.responsive_lightbox && (document.documentElement.classList.remove("dhx_cal_overflow_container"), i().classList.remove("dhx_cal_overflow_container"));
  }, e.hide_cover = function() {
    this._cover && this._cover.parentNode.removeChild(this._cover), this._cover = null;
  }, e.show_cover = function() {
    this._cover || (this._cover = document.createElement("div"), this._cover.className = "dhx_cal_cover", this._cover.style.display = "none", e.event(this._cover, "mousemove", e._move_while_dnd), e.event(this._cover, "mouseup", e._finish_dnd), i().appendChild(this._cover));
  }, e.save_lightbox = function() {
    var t = this._lightbox_out({}, this._lame_copy(this.getEvent(this._lightbox_id)));
    this.checkEvent("onEventSave") && !this.callEvent("onEventSave", [this._lightbox_id, t, this._new_event]) || (this.checkEvent("onRecurringEventSave") && e.callEvent("onRecurringEventSave", [this._lightbox_id, t, this._new_event]), this._empty_lightbox(t), this.hide_lightbox());
  }, e.startLightbox = function(t, a) {
    this._lightbox_id = t, this._custom_lightbox = !0, this._temp_lightbox = this._lightbox, this._lightbox = a, this.showCover(a);
  }, e.endLightbox = function(t, a) {
    a = a || e.getLightbox();
    var o = e.getEvent(this._lightbox_id);
    o && this._edit_stop_event(o, t), t && e.render_view_data(), this.hideCover(a), this._custom_lightbox && (this._lightbox = this._temp_lightbox, this._custom_lightbox = !1), this._temp_lightbox = this._lightbox_id = null, this._waiAria.lightboxHiddenAttr(a), this.resetLightbox(), this.callEvent("onAfterLightbox", []);
  }, e.resetLightbox = function() {
    e._lightbox && !e._custom_lightbox && e._lightbox.parentNode.removeChild(e._lightbox), e._lightbox = null;
  }, e.cancel_lightbox = function() {
    this._lightbox_id && this.callEvent("onEventCancel", [this._lightbox_id, !!this._new_event]), this.hide_lightbox();
  }, e.hideLightbox = e.cancel_lightbox, e._delete_event_confirm = function({ event: t, message: a, title: o, callback: r, ok: s }) {
    e._dhtmlx_confirm({ message: a, title: o, callback: r, ok: s });
  }, e._init_lightbox_events = function() {
    if (this.getLightbox().$_eventAttached)
      return;
    const t = this.getLightbox();
    t.$_eventAttached = !0, e.event(t, "click", function(a) {
      a.target.closest(".dhx_cal_ltitle_close_btn") && e.cancel_lightbox();
      const o = e.$domHelpers.closest(a.target, ".dhx_btn_set");
      if (!o) {
        const _ = e.$domHelpers.closest(a.target, ".dhx_custom_button[data-section-index]");
        if (_) {
          const n = Number(_.getAttribute("data-section-index"));
          e.form_blocks[e.config.lightbox.sections[n].type].button_click(e.$domHelpers.closest(_, ".dhx_cal_lsection"), _, a);
        }
        return;
      }
      const r = o ? o.getAttribute("data-action") : null;
      switch (r) {
        case "dhx_save_btn":
        case "save":
          if (e.config.readonly_active)
            return;
          e.save_lightbox();
          break;
        case "dhx_delete_btn":
        case "delete":
          if (e.config.readonly_active)
            return;
          var s = e.locale.labels.confirm_deleting;
          e._delete_event_confirm({ event: e.getEvent(e._lightbox_id), message: s, title: e.locale.labels.title_confirm_deleting, callback: function() {
            let _ = e.getEvent(e._lightbox_id);
            _._thisAndFollowing ? (_._removeFollowing = !0, e.callEvent("onRecurringEventSave", [_.id, _, e._new_event])) : e.deleteEvent(e._lightbox_id), e._new_event = null, delete _.$new, e.hide_lightbox();
          }, config: { ok: e.locale.labels.icon_delete } });
          break;
        case "dhx_cancel_btn":
        case "cancel":
          e.cancel_lightbox();
          break;
        default:
          e.callEvent("onLightboxButton", [r, o, a]);
      }
    }), e.event(t, "keydown", function(a) {
      var o = a || window.event, r = a.target || a.srcElement, s = r.querySelector("[dhx_button]");
      switch (s || (s = r.parentNode.querySelector(".dhx_custom_button, .dhx_readonly")), (a || o).keyCode) {
        case 32:
          if ((a || o).shiftKey)
            return;
          s && s.click && s.click();
          break;
        case e.keys.edit_save:
          if ((a || o).shiftKey)
            return;
          if (s && s.click)
            s.click();
          else {
            if (e.config.readonly_active)
              return;
            e.save_lightbox();
          }
          break;
        case e.keys.edit_cancel:
          e.cancel_lightbox();
      }
    }), e.event(t, "click", function(a) {
      if (a.target.closest(".dhx_lightbox_day_select") || a.target.closest(".dhx_lightbox_month_select")) {
        const o = t.querySelectorAll(".dhx_lightbox_month_select"), r = t.querySelectorAll(".dhx_lightbox_day_select"), s = t.querySelectorAll(".dhx_lightbox_year_select");
        o.length && r.length && s && o.forEach((_, n) => {
          const d = r[n], l = parseInt(_.value, 10);
          let u = parseInt(s[n].value, 10);
          u || (u = new Date(e.getState().date).getFullYear());
          const g = function(h, v) {
            return new Date(h, v + 1, 0).getDate();
          }(u, l), x = g || 31;
          let y = d.value;
          d.innerHTML = "";
          for (let h = 1; h <= x; h++) {
            const v = document.createElement("option");
            v.value = h, v.textContent = h, d.appendChild(v);
          }
          d.value = Math.min(y, x);
        });
      }
    });
  }, e.setLightboxSize = function() {
  }, e._init_dnd_events = function() {
    e.event(i(), "mousemove", e._move_while_dnd), e.event(i(), "mouseup", e._finish_dnd), e._init_dnd_events = function() {
    };
  }, e._move_while_dnd = function(t) {
    if (e._dnd_start_lb) {
      document.dhx_unselectable || (i().classList.add("dhx_unselectable"), document.dhx_unselectable = !0);
      var a = e.getLightbox(), o = [t.pageX, t.pageY];
      a.style.top = e._lb_start[1] + o[1] - e._dnd_start_lb[1] + "px", a.style.left = e._lb_start[0] + o[0] - e._dnd_start_lb[0] + "px";
    }
  }, e._ready_to_dnd = function(t) {
    var a = e.getLightbox();
    e._lb_start = [a.offsetLeft, a.offsetTop], e._dnd_start_lb = [t.pageX, t.pageY];
  }, e._finish_dnd = function() {
    e._lb_start && (e._lb_start = e._dnd_start_lb = !1, i().classList.remove("dhx_unselectable"), document.dhx_unselectable = !1);
  }, e.getLightbox = function() {
    if (!this._lightbox) {
      var t = document.createElement("div");
      t.className = "dhx_cal_light", e.config.wide_form && (t.className += " dhx_cal_light_wide"), e.form_blocks.recurring && (t.className += " dhx_cal_light_rec"), e.config.rtl && (t.className += " dhx_cal_light_rtl"), e.config.responsive_lightbox && (t.className += " dhx_cal_light_responsive"), t.style.visibility = "hidden";
      var a = this._lightbox_template, o = this.config.buttons_right;
      a += "<div class='dhx_cal_lcontrols'>";
      for (var r = 0; r < o.length; r++)
        a += "<div " + this._waiAria.lightboxButtonAttrString(o[r]) + " data-action='" + o[r] + "' class='dhx_btn_set dhx_" + (e.config.rtl ? "right" : "left") + "_btn_set " + o[r] + "_set'><div class='dhx_btn_inner " + o[r] + "'></div><div>" + e.locale.labels[o[r]] + "</div></div>";
      o = this.config.buttons_left;
      var s = e.config.rtl;
      for (r = 0; r < o.length; r++)
        a += "<div class='dhx_cal_lcontrols_push_right'></div>", a += "<div " + this._waiAria.lightboxButtonAttrString(o[r]) + " data-action='" + o[r] + "' class='dhx_btn_set dhx_" + (s ? "left" : "right") + "_btn_set " + o[r] + "_set'><div class='dhx_btn_inner " + o[r] + "'></div><div>" + e.locale.labels[o[r]] + "</div></div>";
      a += "</div>", a += "</div>", t.innerHTML = a, e.config.drag_lightbox && (e.event(t.firstChild, "mousedown", e._ready_to_dnd), e.event(t.firstChild, "selectstart", function(x) {
        return x.preventDefault(), !1;
      }), t.firstChild.style.cursor = "move", e._init_dnd_events()), this._waiAria.lightboxAttr(t), this.show_cover(), this._cover.insertBefore(t, this._cover.firstChild), this._lightbox = t;
      var _ = this.config.lightbox.sections;
      for (a = "", r = 0; r < _.length; r++) {
        var n = this.form_blocks[_[r].type];
        if (n) {
          _[r].id = "area_" + this.uid();
          var d = "";
          _[r].button && (d = "<div " + e._waiAria.lightboxSectionButtonAttrString(this.locale.labels["button_" + _[r].button]) + " class='dhx_custom_button' data-section-index='" + r + "' index='" + r + "'><div class='dhx_custom_button_" + _[r].button + "'></div><div>" + this.locale.labels["button_" + _[r].button] + "</div></div>"), this.config.wide_form && (a += "<div class='dhx_wrap_section'>");
          var l = this.locale.labels["section_" + _[r].name];
          typeof l != "string" && (l = _[r].name), a += "<div id='" + _[r].id + "' class='dhx_cal_lsection dhx_cal_lsection_" + _[r].name + "'>" + d + "<label>" + l + "</label></div>" + n.render.call(this, _[r]), a += "</div>";
        }
      }
      var u = t.getElementsByTagName("div");
      for (r = 0; r < u.length; r++) {
        var g = u[r];
        if (e._getClassName(g) == "dhx_cal_larea") {
          g.innerHTML = a;
          break;
        }
      }
      e._bindLightboxLabels(_), this.setLightboxSize(), this._init_lightbox_events(this), t.style.visibility = "visible";
    }
    return this._lightbox;
  }, e._bindLightboxLabels = function(t) {
    for (var a = 0; a < t.length; a++) {
      var o = t[a];
      if (o.id && e._lightbox.querySelector(`#${o.id}`)) {
        for (var r = e._lightbox.querySelector(`#${o.id}`).querySelector("label"), s = e._get_lightbox_section_node(o); s && !s.querySelector; )
          s = s.nextSibling;
        var _ = !0;
        if (s) {
          var n = s.querySelector("input, select, textarea");
          n && (o.inputId = n.id || "input_" + e.uid(), n.id || (n.id = o.inputId), r.setAttribute("for", o.inputId), _ = !1);
        }
        _ && e.form_blocks[o.type].focus && e.event(r, "click", function(d) {
          return function() {
            var l = e.form_blocks[d.type], u = e._get_lightbox_section_node(d);
            l && l.focus && l.focus.call(e, u);
          };
        }(o));
      }
    }
  }, e.attachEvent("onEventIdChange", function(t, a) {
    this._lightbox_id == t && (this._lightbox_id = a);
  }), e._lightbox_template = `<div class='dhx_cal_ltitle'><div class="dhx_cal_ltitle_descr"><span class='dhx_mark'>&nbsp;</span><span class='dhx_time'></span><span class='dhx_title'></span>
</div>
<div class="dhx_cal_ltitle_controls">
<a class="dhx_cal_ltitle_close_btn scheduler_icon close"></a>
</div></div><div class='dhx_cal_larea'></div>`;
}
function ja(e) {
  e._init_touch_events = function() {
    if ((this.config.touch && (navigator.userAgent.indexOf("Mobile") != -1 || navigator.userAgent.indexOf("iPad") != -1 || navigator.userAgent.indexOf("Android") != -1 || navigator.userAgent.indexOf("Touch") != -1) && !window.MSStream || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) && (this.xy.scroll_width = 0, this._mobile = !0), this.config.touch) {
      var i = !0;
      try {
        document.createEvent("TouchEvent");
      } catch {
        i = !1;
      }
      i ? this._touch_events(["touchmove", "touchstart", "touchend"], function(t) {
        return t.touches && t.touches.length > 1 ? null : t.touches[0] ? { target: t.target, pageX: t.touches[0].pageX, pageY: t.touches[0].pageY, clientX: t.touches[0].clientX, clientY: t.touches[0].clientY } : t;
      }, function() {
        return !1;
      }) : window.PointerEvent || window.navigator.pointerEnabled ? this._touch_events(["pointermove", "pointerdown", "pointerup"], function(t) {
        return t.pointerType == "mouse" ? null : t;
      }, function(t) {
        return !t || t.pointerType == "mouse";
      }) : window.navigator.msPointerEnabled && this._touch_events(["MSPointerMove", "MSPointerDown", "MSPointerUp"], function(t) {
        return t.pointerType == t.MSPOINTER_TYPE_MOUSE ? null : t;
      }, function(t) {
        return !t || t.pointerType == t.MSPOINTER_TYPE_MOUSE;
      });
    }
  }, e._touch_events = function(i, t, a) {
    var o, r, s, _, n, d, l = 0;
    function u(x, y, h) {
      e.event(x, y, function(v) {
        return !!e._is_lightbox_open() || (a(v) ? void 0 : h(v));
      }, { passive: !1 });
    }
    function g(x) {
      a(x) || (e._hide_global_tip(), _ && (e._on_mouse_up(t(x)), e._temp_touch_block = !1), e._drag_id = null, e._drag_mode = null, e._drag_pos = null, e._pointerDragId = null, clearTimeout(s), _ = d = !1, n = !0);
    }
    u(document.body, i[0], function(x) {
      if (!a(x)) {
        var y = t(x);
        if (y) {
          if (_)
            return function(h) {
              if (!a(h)) {
                var v = e.getState().drag_mode, c = !!e.matrix && e.matrix[e._mode], p = e.render_view_data;
                v == "create" && c && (e.render_view_data = function() {
                  for (var m = e.getState().drag_id, b = e.getEvent(m), D = c.y_property, k = e.getEvents(b.start_date, b.end_date), S = 0; S < k.length; S++)
                    k[S][D] != b[D] && (k.splice(S, 1), S--);
                  b._sorder = k.length - 1, b._count = k.length, this.render_data([b], e.getState().mode);
                }), e._on_mouse_move(h), v == "create" && c && (e.render_view_data = p), h.preventDefault && h.preventDefault(), h.cancelBubble = !0;
              }
            }(y), x.preventDefault && x.preventDefault(), x.cancelBubble = !0, e._update_global_tip(), !1;
          r = t(x), d && (r ? (o.target != r.target || Math.abs(o.pageX - r.pageX) > 5 || Math.abs(o.pageY - r.pageY) > 5) && (n = !0, clearTimeout(s)) : n = !0);
        }
      }
    }), u(this._els.dhx_cal_data[0], "touchcancel", g), u(this._els.dhx_cal_data[0], "contextmenu", function(x) {
      if (!a(x))
        return d ? (x && x.preventDefault && x.preventDefault(), x.cancelBubble = !0, !1) : void 0;
    }), u(this._obj, i[1], function(x) {
      var y;
      if (document && document.body && document.body.classList.add("dhx_cal_touch_active"), !a(x))
        if (e._pointerDragId = x.pointerId, _ = n = !1, d = !0, y = r = t(x)) {
          var h = /* @__PURE__ */ new Date();
          if (!n && !_ && h - l < 250)
            return e._click.dhx_cal_data(y), window.setTimeout(function() {
              e.$destroyed || e._on_dbl_click(y);
            }, 50), x.preventDefault && x.preventDefault(), x.cancelBubble = !0, e._block_next_stop = !0, !1;
          if (l = h, !n && !_ && e.config.touch_drag) {
            var v = e._locate_event(document.activeElement), c = e._locate_event(y.target), p = o ? e._locate_event(o.target) : null;
            if (v && c && v == c && v != p)
              return x.preventDefault && x.preventDefault(), x.cancelBubble = !0, e._ignore_next_click = !1, e._click.dhx_cal_data(y), o = y, !1;
            s = setTimeout(function() {
              if (!e.$destroyed) {
                _ = !0;
                var m = o.target, b = e._getClassName(m);
                m && b.indexOf("dhx_body") != -1 && (m = m.previousSibling), e._on_mouse_down(o, m), e._drag_mode && e._drag_mode != "create" && e.for_rendered(e._drag_id, function(D, k) {
                  D.style.display = "none", e._forget_rendered_event(D, k);
                }), e.config.touch_tip && e._show_global_tip(), e.updateEvent(e._drag_id);
              }
            }, e.config.touch_drag), o = y;
          }
        } else
          n = !0;
    }), u(this._els.dhx_cal_data[0], i[2], function(x) {
      if (document && document.body && document.body.classList.remove("dhx_cal_touch_active"), !a(x))
        return e.config.touch_swipe_dates && !_ && function(y, h, v, c) {
          if (!y || !h)
            return !1;
          for (var p = y.target; p && p != e._obj; )
            p = p.parentNode;
          if (p != e._obj || e.matrix && e.matrix[e.getState().mode] && e.matrix[e.getState().mode].scrollable)
            return !1;
          var m = Math.abs(y.pageY - h.pageY), b = Math.abs(y.pageX - h.pageX);
          return m < c && b > v && (!m || b / m > 3) && (y.pageX > h.pageX ? e._click.dhx_cal_next_button() : e._click.dhx_cal_prev_button(), !0);
        }(o, r, 200, 100) && (e._block_next_stop = !0), _ && (e._ignore_next_click = !0, setTimeout(function() {
          e._ignore_next_click = !1;
        }, 100)), g(x), e._block_next_stop ? (e._block_next_stop = !1, x.preventDefault && x.preventDefault(), x.cancelBubble = !0, !1) : void 0;
    }), e.event(document.body, i[2], g);
  }, e._show_global_tip = function() {
    e._hide_global_tip();
    var i = e._global_tip = document.createElement("div");
    i.className = "dhx_global_tip", e._update_global_tip(1), document.body.appendChild(i);
  }, e._update_global_tip = function(i) {
    var t = e._global_tip;
    if (t) {
      var a = "";
      if (e._drag_id && !i) {
        var o = e.getEvent(e._drag_id);
        o && (a = "<div>" + (o._timed ? e.templates.event_header(o.start_date, o.end_date, o) : e.templates.day_date(o.start_date, o.end_date, o)) + "</div>");
      }
      e._drag_mode == "create" || e._drag_mode == "new-size" ? t.innerHTML = (e.locale.labels.drag_to_create || "Drag to create") + a : t.innerHTML = (e.locale.labels.drag_to_move || "Drag to move") + a;
    }
  }, e._hide_global_tip = function() {
    var i = e._global_tip;
    i && i.parentNode && (i.parentNode.removeChild(i), e._global_tip = 0);
  };
}
function Ia(e) {
  var i, t;
  function a() {
    if (e._is_material_skin())
      return !0;
    if (t !== void 0)
      return t;
    var _ = document.createElement("div");
    _.style.position = "absolute", _.style.left = "-9999px", _.style.top = "-9999px", _.innerHTML = "<div class='dhx_cal_container'><div class='dhx_cal_data'><div class='dhx_cal_event'><div class='dhx_body'></div></div><div>", document.body.appendChild(_);
    var n = window.getComputedStyle(_.querySelector(".dhx_body")).getPropertyValue("box-sizing");
    document.body.removeChild(_), (t = n === "border-box") || setTimeout(function() {
      t = void 0;
    }, 1e3);
  }
  function o() {
    if (!e._is_material_skin() && !e._border_box_events()) {
      var _ = t;
      t = void 0, i = void 0, _ !== a() && e.$container && e.getState().mode && e.setCurrentView();
    }
  }
  function r(_) {
    var n = _.getMinutes();
    return n = n < 10 ? "0" + n : n, "<span class='dhx_scale_h'>" + _.getHours() + "</span><span class='dhx_scale_m'>&nbsp;" + n + "</span>";
  }
  e._addThemeClass = function() {
    document.documentElement.setAttribute("data-scheduler-theme", e.skin);
  }, e._skin_settings = { fix_tab_position: [1, 0], use_select_menu_space: [1, 0], wide_form: [1, 0], hour_size_px: [44, 42], displayed_event_color: ["#ff4a4a", "ffc5ab"], displayed_event_text_color: ["#ffef80", "7e2727"] }, e._skin_xy = { lightbox_additional_height: [90, 50], nav_height: [59, 22], bar_height: [24, 20] }, e._is_material_skin = function() {
    return e.skin ? (e.skin + "").indexOf("material") > -1 : function() {
      if (i === void 0) {
        var _ = document.createElement("div");
        _.style.position = "absolute", _.style.left = "-9999px", _.style.top = "-9999px", _.innerHTML = "<div class='dhx_cal_container'><div class='dhx_cal_scale_placeholder'></div><div>", document.body.appendChild(_);
        var n = window.getComputedStyle(_.querySelector(".dhx_cal_scale_placeholder")).getPropertyValue("position");
        i = n === "absolute", setTimeout(function() {
          i = null, _ && _.parentNode && _.parentNode.removeChild(_);
        }, 500);
      }
      return i;
    }();
  }, e._build_skin_info = function() {
    (function() {
      const x = e.$container;
      clearInterval(s), x && (s = setInterval(() => {
        const y = getComputedStyle(x).getPropertyValue("--dhx-scheduler-theme");
        y && y !== e.skin && e.setSkin(y);
      }, 100));
    })();
    const _ = getComputedStyle(this.$container), n = _.getPropertyValue("--dhx-scheduler-theme");
    let d, l = !!n, u = {}, g = !1;
    if (l) {
      d = n;
      for (let x in e.xy)
        u[x] = _.getPropertyValue(`--dhx-scheduler-xy-${x}`);
      u.hour_size_px = _.getPropertyValue("--dhx-scheduler-config-hour_size_px"), u.wide_form = _.getPropertyValue("--dhx-scheduler-config-form_wide");
    } else
      d = function() {
        for (var x = document.getElementsByTagName("link"), y = 0; y < x.length; y++) {
          var h = x[y].href.match("dhtmlxscheduler_([a-z]+).css");
          if (h)
            return h[1];
        }
      }(), g = e._is_material_skin();
    if (e._theme_info = { theme: d, cssVarTheme: l, oldMaterialTheme: g, values: u }, e._theme_info.cssVarTheme) {
      const x = this._theme_info.values;
      for (let y in e.xy)
        isNaN(parseInt(x[y])) || (e.xy[y] = parseInt(x[y]));
    }
  }, typeof window < "u" && (e.event(window, "DOMContentLoaded", o), e.event(window, "load", o)), e._border_box_events = function() {
    return a();
  }, e._configure = function(_, n, d) {
    for (var l in n)
      _[l] === void 0 && (_[l] = n[l][d]);
  }, e.setSkin = function(_) {
    this.skin = _, e._addThemeClass(), e.$container && (this._skin_init(), this.render());
  };
  let s = null;
  e.attachEvent("onDestroy", function() {
    clearInterval(s);
  }), e._skin_init = function() {
    this._build_skin_info(), this.skin || (this.skin = this._theme_info.theme), e._addThemeClass(), e.skin === "flat" ? e.templates.hour_scale = r : e.templates.hour_scale === r && (e.templates.hour_scale = e.date.date_to_str(e.config.hour_date)), e.attachEvent("onTemplatesReady", function() {
      var _ = e.date.date_to_str("%d");
      e.templates._old_month_day || (e.templates._old_month_day = e.templates.month_day);
      var n = e.templates._old_month_day;
      e.templates.month_day = function(d) {
        if (this._mode == "month") {
          var l = _(d);
          return d.getDate() == 1 && (l = e.locale.date.month_full[d.getMonth()] + " " + l), +d == +e.date.date_part(this._currentDate()) && (l = e.locale.labels.dhx_cal_today_button + " " + l), l;
        }
        return n.call(this, d);
      }, e.config.fix_tab_position && (e._els.dhx_cal_navline[0].querySelectorAll("[data-tab]").forEach((d) => {
        switch (d.getAttribute("data-tab") || d.getAttribute("name")) {
          case "day":
          case "day_tab":
            d.classList.add("dhx_cal_tab_first"), d.classList.add("dhx_cal_tab_segmented");
            break;
          case "week":
          case "week_tab":
            d.classList.add("dhx_cal_tab_segmented");
            break;
          case "month":
          case "month_tab":
            d.classList.add("dhx_cal_tab_last"), d.classList.add("dhx_cal_tab_segmented");
            break;
          default:
            d.classList.add("dhx_cal_tab_standalone");
        }
      }), function(d) {
        if (e.config.header)
          return;
        const l = Array.from(d.querySelectorAll(".dhx_cal_tab")), u = ["day", "week", "month"].map((x) => l.find((y) => y.getAttribute("data-tab") === x)).filter((x) => x !== void 0);
        let g = l.length > 0 ? l[0] : null;
        u.reverse().forEach((x) => {
          d.insertBefore(x, g), g = x;
        });
      }(e._els.dhx_cal_navline[0]));
    }, { once: !0 });
  };
}
function Va(e, i) {
  this.$scheduler = e, this.$dp = i, this._dataProcessorHandlers = [], this.attach = function() {
    var t = this.$dp, a = this.$scheduler;
    this._dataProcessorHandlers.push(a.attachEvent("onEventAdded", function(o) {
      !this._loading && this._validId(o) && t.setUpdated(o, !0, "inserted");
    })), this._dataProcessorHandlers.push(a.attachEvent("onConfirmedBeforeEventDelete", function(o) {
      if (this._validId(o)) {
        var r = t.getState(o);
        return r == "inserted" || this._new_event ? (t.setUpdated(o, !1), !0) : r != "deleted" && (r == "true_deleted" || (t.setUpdated(o, !0, "deleted"), !1));
      }
    })), this._dataProcessorHandlers.push(a.attachEvent("onEventChanged", function(o) {
      !this._loading && this._validId(o) && t.setUpdated(o, !0, "updated");
    })), this._dataProcessorHandlers.push(a.attachEvent("onClearAll", function() {
      t._in_progress = {}, t._invalid = {}, t.updatedRows = [], t._waitMode = 0;
    })), t.attachEvent("insertCallback", a._update_callback), t.attachEvent("updateCallback", a._update_callback), t.attachEvent("deleteCallback", function(o, r) {
      a.getEvent(r) ? (a.setUserData(r, this.action_param, "true_deleted"), a.deleteEvent(r)) : a._add_rec_marker && a._update_callback(o, r);
    });
  }, this.detach = function() {
    for (var t in this._dataProcessorHandlers) {
      var a = this._dataProcessorHandlers[t];
      this.$scheduler.detachEvent(a);
    }
    this._dataProcessorHandlers = [];
  };
}
function ct(e) {
  return this.serverProcessor = e, this.action_param = "!nativeeditor_status", this.object = null, this.updatedRows = [], this.autoUpdate = !0, this.updateMode = "cell", this._tMode = "GET", this._headers = null, this._payload = null, this.post_delim = "_", this._waitMode = 0, this._in_progress = {}, this._invalid = {}, this.messages = [], this.styles = { updated: "font-weight:bold;", inserted: "font-weight:bold;", deleted: "text-decoration : line-through;", invalid: "background-color:FFE0E0;", invalid_cell: "border-bottom:2px solid red;", error: "color:red;", clear: "font-weight:normal;text-decoration:none;" }, this.enableUTFencoding(!0), it(this), this;
}
function Ya(e) {
  var i = "data-dhxbox", t = null;
  function a(c, p, m) {
    var b = c.callback;
    b && b(p, m), y.hide(c.box), t = c.box = null;
  }
  function o(c) {
    if (t) {
      var p = c.which || c.keyCode, m = !1;
      if (h.keyboard) {
        if (p == 13 || p == 32) {
          var b = c.target || c.srcElement;
          Ce.getClassName(b).indexOf("scheduler_popup_button") > -1 && b.click ? b.click() : (a(t, !0), m = !0);
        }
        p == 27 && (a(t, !1), m = !0);
      }
      return m ? (c.preventDefault && c.preventDefault(), !(c.cancelBubble = !0)) : void 0;
    }
  }
  function r(c) {
    r.cover || (r.cover = document.createElement("div"), e.event(r.cover, "keydown", o), r.cover.className = "dhx_modal_cover", document.body.appendChild(r.cover)), r.cover.style.display = c ? "inline-block" : "none";
  }
  function s(c, p, m) {
    var b = e._waiAria.messageButtonAttrString(c), D = (p || "").toLowerCase().replace(/ /g, "_");
    return `<div ${b} class='scheduler_popup_button dhtmlx_popup_button ${`scheduler_${D}_button dhtmlx_${D}_button`}' data-result='${m}' result='${m}' ><div>${c}</div></div>`;
  }
  function _() {
    for (var c = [].slice.apply(arguments, [0]), p = 0; p < c.length; p++)
      if (c[p])
        return c[p];
  }
  function n(c, p, m) {
    var b = c.tagName ? c : function(S, f, w) {
      var E = document.createElement("div"), M = ve.uid();
      e._waiAria.messageModalAttr(E, M), E.className = " scheduler_modal_box dhtmlx_modal_box scheduler-" + S.type + " dhtmlx-" + S.type, E.setAttribute(i, 1);
      var N = "";
      if (S.width && (E.style.width = S.width), S.height && (E.style.height = S.height), S.title && (N += '<div class="scheduler_popup_title dhtmlx_popup_title">' + S.title + "</div>"), N += '<div class="scheduler_popup_text dhtmlx_popup_text" id="' + M + '"><span>' + (S.content ? "" : S.text) + '</span></div><div  class="scheduler_popup_controls dhtmlx_popup_controls">', f && (N += s(_(S.ok, e.locale.labels.message_ok, "OK"), "ok", !0)), w && (N += s(_(S.cancel, e.locale.labels.message_cancel, "Cancel"), "cancel", !1)), S.buttons)
        for (var T = 0; T < S.buttons.length; T++) {
          var C = S.buttons[T];
          N += typeof C == "object" ? s(C.label, C.css || "scheduler_" + C.label.toLowerCase() + "_button dhtmlx_" + C.label.toLowerCase() + "_button", C.value || T) : s(C, C, T);
        }
      if (N += "</div>", E.innerHTML = N, S.content) {
        var A = S.content;
        typeof A == "string" && (A = document.getElementById(A)), A.style.display == "none" && (A.style.display = ""), E.childNodes[S.title ? 1 : 0].appendChild(A);
      }
      return e.event(E, "click", function(H) {
        var $ = H.target || H.srcElement;
        if ($.className || ($ = $.parentNode), Ce.closest($, ".scheduler_popup_button")) {
          var O = $.getAttribute("data-result");
          a(S, O = O == "true" || O != "false" && O, H);
        }
      }), S.box = E, (f || w) && (t = S), E;
    }(c, p, m);
    c.hidden || r(!0), document.body.appendChild(b);
    var D = Math.abs(Math.floor(((window.innerWidth || document.documentElement.offsetWidth) - b.offsetWidth) / 2)), k = Math.abs(Math.floor(((window.innerHeight || document.documentElement.offsetHeight) - b.offsetHeight) / 2));
    return c.position == "top" ? b.style.top = "-3px" : b.style.top = k + "px", b.style.left = D + "px", e.event(b, "keydown", o), y.focus(b), c.hidden && y.hide(b), e.callEvent("onMessagePopup", [b]), b;
  }
  function d(c) {
    return n(c, !0, !1);
  }
  function l(c) {
    return n(c, !0, !0);
  }
  function u(c) {
    return n(c);
  }
  function g(c, p, m) {
    return typeof c != "object" && (typeof p == "function" && (m = p, p = ""), c = { text: c, type: p, callback: m }), c;
  }
  function x(c, p, m, b, D) {
    return typeof c != "object" && (c = { text: c, type: p, expire: m, id: b, callback: D }), c.id = c.id || ve.uid(), c.expire = c.expire || h.expire, c;
  }
  typeof window < "u" && e.event(document, "keydown", o, !0);
  var y = function() {
    var c = g.apply(this, arguments);
    return c.type = c.type || "alert", u(c);
  };
  y.hide = function(c) {
    for (; c && c.getAttribute && !c.getAttribute(i); )
      c = c.parentNode;
    c && (c.parentNode.removeChild(c), r(!1), e.callEvent("onAfterMessagePopup", [c]));
  }, y.focus = function(c) {
    setTimeout(function() {
      var p = Ce.getFocusableNodes(c);
      p.length && p[0].focus && p[0].focus();
    }, 1);
  };
  var h = function(c, p, m, b) {
    switch ((c = x.apply(this, arguments)).type = c.type || "info", c.type.split("-")[0]) {
      case "alert":
        return d(c);
      case "confirm":
        return l(c);
      case "modalbox":
        return u(c);
      default:
        return function(D) {
          h.area || (h.area = document.createElement("div"), h.area.className = "scheduler_message_area dhtmlx_message_area", h.area.style[h.position] = "5px", document.body.appendChild(h.area)), h.hide(D.id);
          var k = document.createElement("div");
          return k.innerHTML = "<div>" + D.text + "</div>", k.className = "scheduler-info dhtmlx-info scheduler-" + D.type + " dhtmlx-" + D.type, e.event(k, "click", function(S) {
            D.callback && D.callback.call(this, S), h.hide(D.id), D = null;
          }), e._waiAria.messageInfoAttr(k), h.position == "bottom" && h.area.firstChild ? h.area.insertBefore(k, h.area.firstChild) : h.area.appendChild(k), D.expire > 0 && (h.timers[D.id] = window.setTimeout(function() {
            h && h.hide(D.id);
          }, D.expire)), h.pull[D.id] = k, k = null, D.id;
        }(c);
    }
  };
  h.seed = (/* @__PURE__ */ new Date()).valueOf(), h.uid = ve.uid, h.expire = 4e3, h.keyboard = !0, h.position = "top", h.pull = {}, h.timers = {}, h.hideAll = function() {
    for (var c in h.pull)
      h.hide(c);
  }, h.hide = function(c) {
    var p = h.pull[c];
    p && p.parentNode && (window.setTimeout(function() {
      p.parentNode.removeChild(p), p = null;
    }, 2e3), p.className += " hidden", h.timers[c] && window.clearTimeout(h.timers[c]), delete h.pull[c]);
  };
  var v = [];
  return e.attachEvent("onMessagePopup", function(c) {
    v.push(c);
  }), e.attachEvent("onAfterMessagePopup", function(c) {
    for (var p = 0; p < v.length; p++)
      v[p] === c && (v.splice(p, 1), p--);
  }), e.attachEvent("onDestroy", function() {
    r.cover && r.cover.parentNode && r.cover.parentNode.removeChild(r.cover);
    for (var c = 0; c < v.length; c++)
      v[c].parentNode && v[c].parentNode.removeChild(v[c]);
    v = null, h.area && h.area.parentNode && h.area.parentNode.removeChild(h.area), h = null;
  }), { alert: function() {
    var c = g.apply(this, arguments);
    return c.type = c.type || "confirm", d(c);
  }, confirm: function() {
    var c = g.apply(this, arguments);
    return c.type = c.type || "alert", l(c);
  }, message: h, modalbox: y };
}
ct.prototype = { setTransactionMode: function(e, i) {
  typeof e == "object" ? (this._tMode = e.mode || this._tMode, e.headers !== void 0 && (this._headers = e.headers), e.payload !== void 0 && (this._payload = e.payload), this._tSend = !!i) : (this._tMode = e, this._tSend = i), this._tMode == "REST" && (this._tSend = !1, this._endnm = !0), this._tMode === "JSON" || this._tMode === "REST-JSON" ? (this._tSend = !1, this._endnm = !0, this._serializeAsJson = !0, this._headers = this._headers || {}, this._headers["Content-Type"] = "application/json") : this._headers && !this._headers["Content-Type"] && (this._headers["Content-Type"] = "application/x-www-form-urlencoded"), this._tMode === "CUSTOM" && (this._tSend = !1, this._endnm = !0, this._router = e.router);
}, escape: function(e) {
  return this._utf ? encodeURIComponent(e) : escape(e);
}, enableUTFencoding: function(e) {
  this._utf = !!e;
}, setDataColumns: function(e) {
  this._columns = typeof e == "string" ? e.split(",") : e;
}, getSyncState: function() {
  return !this.updatedRows.length;
}, enableDataNames: function(e) {
  this._endnm = !!e;
}, enablePartialDataSend: function(e) {
  this._changed = !!e;
}, setUpdateMode: function(e, i) {
  this.autoUpdate = e == "cell", this.updateMode = e, this.dnd = i;
}, ignore: function(e, i) {
  this._silent_mode = !0, e.call(i || window), this._silent_mode = !1;
}, setUpdated: function(e, i, t) {
  if (!this._silent_mode) {
    var a = this.findRow(e);
    t = t || "updated";
    var o = this.$scheduler.getUserData(e, this.action_param);
    o && t == "updated" && (t = o), i ? (this.set_invalid(e, !1), this.updatedRows[a] = e, this.$scheduler.setUserData(e, this.action_param, t), this._in_progress[e] && (this._in_progress[e] = "wait")) : this.is_invalid(e) || (this.updatedRows.splice(a, 1), this.$scheduler.setUserData(e, this.action_param, "")), this.markRow(e, i, t), i && this.autoUpdate && this.sendData(e);
  }
}, markRow: function(e, i, t) {
  var a = "", o = this.is_invalid(e);
  if (o && (a = this.styles[o], i = !0), this.callEvent("onRowMark", [e, i, t, o]) && (a = this.styles[i ? t : "clear"] + a, this.$scheduler[this._methods[0]](e, a), o && o.details)) {
    a += this.styles[o + "_cell"];
    for (var r = 0; r < o.details.length; r++)
      o.details[r] && this.$scheduler[this._methods[1]](e, r, a);
  }
}, getActionByState: function(e) {
  return e === "inserted" ? "create" : e === "updated" ? "update" : e === "deleted" ? "delete" : "update";
}, getState: function(e) {
  return this.$scheduler.getUserData(e, this.action_param);
}, is_invalid: function(e) {
  return this._invalid[e];
}, set_invalid: function(e, i, t) {
  t && (i = { value: i, details: t, toString: function() {
    return this.value.toString();
  } }), this._invalid[e] = i;
}, checkBeforeUpdate: function(e) {
  return !0;
}, sendData: function(e) {
  return this.$scheduler.editStop && this.$scheduler.editStop(), e === void 0 || this._tSend ? this.sendAllData() : !this._in_progress[e] && (this.messages = [], !(!this.checkBeforeUpdate(e) && this.callEvent("onValidationError", [e, this.messages])) && void this._beforeSendData(this._getRowData(e), e));
}, _beforeSendData: function(e, i) {
  if (!this.callEvent("onBeforeUpdate", [i, this.getState(i), e]))
    return !1;
  this._sendData(e, i);
}, serialize: function(e, i) {
  if (this._serializeAsJson)
    return this._serializeAsJSON(e);
  if (typeof e == "string")
    return e;
  if (i !== void 0)
    return this.serialize_one(e, "");
  var t = [], a = [];
  for (var o in e)
    e.hasOwnProperty(o) && (t.push(this.serialize_one(e[o], o + this.post_delim)), a.push(o));
  return t.push("ids=" + this.escape(a.join(","))), this.$scheduler.security_key && t.push("dhx_security=" + this.$scheduler.security_key), t.join("&");
}, serialize_one: function(e, i) {
  if (typeof e == "string")
    return e;
  var t = [], a = "";
  for (var o in e)
    if (e.hasOwnProperty(o)) {
      if ((o == "id" || o == this.action_param) && this._tMode == "REST")
        continue;
      a = typeof e[o] == "string" || typeof e[o] == "number" ? e[o] : JSON.stringify(e[o]), t.push(this.escape((i || "") + o) + "=" + this.escape(a));
    }
  return t.join("&");
}, _applyPayload: function(e) {
  var i = this.$scheduler.ajax;
  if (this._payload)
    for (var t in this._payload)
      e = e + i.urlSeparator(e) + this.escape(t) + "=" + this.escape(this._payload[t]);
  return e;
}, _sendData: function(e, i) {
  if (e) {
    if (!this.callEvent("onBeforeDataSending", i ? [i, this.getState(i), e] : [null, null, e]))
      return !1;
    i && (this._in_progress[i] = (/* @__PURE__ */ new Date()).valueOf());
    var t = this, a = this.$scheduler.ajax;
    if (this._tMode === "CUSTOM") {
      var o = this.getState(i), r = this.getActionByState(o);
      delete e[this.action_param];
      var s = function(h) {
        var v = o;
        if (h && h.responseText && h.setRequestHeader) {
          h.status !== 200 && (v = "error");
          try {
            h = JSON.parse(h.responseText);
          } catch {
          }
        }
        v = v || "updated";
        var c = i, p = i;
        h && (v = h.action || v, c = h.sid || c, p = h.id || h.tid || p), t.afterUpdateCallback(c, p, v, h);
      };
      const y = "event";
      var _;
      if (this._router instanceof Function)
        _ = this._router(y, r, e, i);
      else
        switch (o) {
          case "inserted":
            _ = this._router[y].create(e);
            break;
          case "deleted":
            _ = this._router[y].delete(i);
            break;
          default:
            _ = this._router[y].update(e, i);
        }
      if (_) {
        if (!_.then && _.id === void 0 && _.tid === void 0 && _.action === void 0)
          throw new Error("Incorrect router return value. A Promise or a response object is expected");
        _.then ? _.then(s).catch(function(h) {
          h && h.action ? s(h) : s({ action: "error", value: h });
        }) : s(_);
      } else
        s(null);
      return;
    }
    var n, d = { callback: function(y) {
      var h = [];
      if (i)
        h.push(i);
      else if (e)
        for (var v in e)
          h.push(v);
      return t.afterUpdate(t, y, h);
    }, headers: t._headers }, l = this.serverProcessor + (this._user ? a.urlSeparator(this.serverProcessor) + ["dhx_user=" + this._user, "dhx_version=" + this.$scheduler.getUserData(0, "version")].join("&") : ""), u = this._applyPayload(l);
    switch (this._tMode) {
      case "GET":
        n = this._cleanupArgumentsBeforeSend(e), d.url = u + a.urlSeparator(u) + this.serialize(n, i), d.method = "GET";
        break;
      case "POST":
        n = this._cleanupArgumentsBeforeSend(e), d.url = u, d.method = "POST", d.data = this.serialize(n, i);
        break;
      case "JSON":
        n = {};
        var g = this._cleanupItemBeforeSend(e);
        for (var x in g)
          x !== this.action_param && x !== "id" && x !== "gr_id" && (n[x] = g[x]);
        d.url = u, d.method = "POST", d.data = JSON.stringify({ id: i, action: e[this.action_param], data: n });
        break;
      case "REST":
      case "REST-JSON":
        switch (u = l.replace(/(&|\?)editing=true/, ""), n = "", this.getState(i)) {
          case "inserted":
            d.method = "POST", d.data = this.serialize(e, i);
            break;
          case "deleted":
            d.method = "DELETE", u = u + (u.slice(-1) === "/" ? "" : "/") + i;
            break;
          default:
            d.method = "PUT", d.data = this.serialize(e, i), u = u + (u.slice(-1) === "/" ? "" : "/") + i;
        }
        d.url = this._applyPayload(u);
    }
    return this._waitMode++, a.query(d);
  }
}, sendAllData: function() {
  if (this.updatedRows.length && this.updateMode !== "off") {
    this.messages = [];
    var e = !0;
    if (this._forEachUpdatedRow(function(i) {
      e = e && this.checkBeforeUpdate(i);
    }), !e && !this.callEvent("onValidationError", ["", this.messages]))
      return !1;
    this._tSend ? this._sendData(this._getAllData()) : this._forEachUpdatedRow(function(i) {
      if (!this._in_progress[i]) {
        if (this.is_invalid(i))
          return;
        this._beforeSendData(this._getRowData(i), i);
      }
    });
  }
}, _getAllData: function(e) {
  var i = {}, t = !1;
  return this._forEachUpdatedRow(function(a) {
    if (!this._in_progress[a] && !this.is_invalid(a)) {
      var o = this._getRowData(a);
      this.callEvent("onBeforeUpdate", [a, this.getState(a), o]) && (i[a] = o, t = !0, this._in_progress[a] = (/* @__PURE__ */ new Date()).valueOf());
    }
  }), t ? i : null;
}, findRow: function(e) {
  var i = 0;
  for (i = 0; i < this.updatedRows.length && e != this.updatedRows[i]; i++)
    ;
  return i;
}, defineAction: function(e, i) {
  this._uActions || (this._uActions = {}), this._uActions[e] = i;
}, afterUpdateCallback: function(e, i, t, a) {
  if (this.$scheduler) {
    var o = e, r = t !== "error" && t !== "invalid";
    if (r || this.set_invalid(e, t), this._uActions && this._uActions[t] && !this._uActions[t](a))
      return delete this._in_progress[o];
    this._in_progress[o] !== "wait" && this.setUpdated(e, !1);
    var s = e;
    switch (t) {
      case "inserted":
      case "insert":
        i != e && (this.setUpdated(e, !1), this.$scheduler[this._methods[2]](e, i), e = i);
        break;
      case "delete":
      case "deleted":
        return this.$scheduler.setUserData(e, this.action_param, "true_deleted"), this.$scheduler[this._methods[3]](e, i), delete this._in_progress[o], this.callEvent("onAfterUpdate", [e, t, i, a]);
    }
    this._in_progress[o] !== "wait" ? (r && this.$scheduler.setUserData(e, this.action_param, ""), delete this._in_progress[o]) : (delete this._in_progress[o], this.setUpdated(i, !0, this.$scheduler.getUserData(e, this.action_param))), this.callEvent("onAfterUpdate", [s, t, i, a]);
  }
}, _errorResponse: function(e, i) {
  return this.$scheduler && this.$scheduler.callEvent && this.$scheduler.callEvent("onSaveError", [i, e.xmlDoc]), this.cleanUpdate(i);
}, _setDefaultTransactionMode: function() {
  this.serverProcessor && (this.setTransactionMode("POST", !0), this.serverProcessor += (this.serverProcessor.indexOf("?") !== -1 ? "&" : "?") + "editing=true", this._serverProcessor = this.serverProcessor);
}, afterUpdate: function(e, i, t) {
  var a = this.$scheduler.ajax;
  if (i.xmlDoc.status === 200) {
    var o;
    try {
      o = JSON.parse(i.xmlDoc.responseText);
    } catch {
      i.xmlDoc.responseText.length || (o = {});
    }
    if (o) {
      var r = o.action || this.getState(t) || "updated", s = o.sid || t[0], _ = o.tid || t[0];
      return e.afterUpdateCallback(s, _, r, o), void e.finalizeUpdate();
    }
    var n = a.xmltop("data", i.xmlDoc);
    if (!n)
      return this._errorResponse(i, t);
    var d = a.xpath("//data/action", n);
    if (!d.length)
      return this._errorResponse(i, t);
    for (var l = 0; l < d.length; l++) {
      var u = d[l];
      r = u.getAttribute("type"), s = u.getAttribute("sid"), _ = u.getAttribute("tid"), e.afterUpdateCallback(s, _, r, u);
    }
    e.finalizeUpdate();
  } else
    this._errorResponse(i, t);
}, cleanUpdate: function(e) {
  if (e)
    for (var i = 0; i < e.length; i++)
      delete this._in_progress[e[i]];
}, finalizeUpdate: function() {
  this._waitMode && this._waitMode--, this.callEvent("onAfterUpdateFinish", []), this.updatedRows.length || this.callEvent("onFullSync", []);
}, init: function(e) {
  if (!this._initialized) {
    this.$scheduler = e, this.$scheduler._dp_init && this.$scheduler._dp_init(this), this._setDefaultTransactionMode(), this._methods = this._methods || ["_set_event_text_style", "", "_dp_change_event_id", "_dp_hook_delete"], function(t, a) {
      t._validId = function(o) {
        return !this._is_virtual_event || !this._is_virtual_event(o);
      }, t.setUserData = function(o, r, s) {
        if (o) {
          var _ = this.getEvent(o);
          _ && (_[r] = s);
        } else
          this._userdata[r] = s;
      }, t.getUserData = function(o, r) {
        if (o) {
          var s = this.getEvent(o);
          return s ? s[r] : null;
        }
        return this._userdata[r];
      }, t._set_event_text_style = function(o, r) {
        if (t.getEvent(o)) {
          this.for_rendered(o, function(_) {
            _.style.cssText += ";" + r;
          });
          var s = this.getEvent(o);
          s._text_style = r, this.event_updated(s);
        }
      }, t._update_callback = function(o, r) {
        var s = t._xmlNodeToJSON(o.firstChild);
        s.rec_type == "none" && (s.rec_pattern = "none"), s.text = s.text || s._tagvalue, s.start_date = t._helpers.parseDate(s.start_date), s.end_date = t._helpers.parseDate(s.end_date), t.addEvent(s), t._add_rec_marker && t.setCurrentView();
      }, t._dp_change_event_id = function(o, r) {
        t.getEvent(o) && t.changeEventId(o, r);
      }, t._dp_hook_delete = function(o, r) {
        if (t.getEvent(o))
          return r && o != r && (this.getUserData(o, a.action_param) == "true_deleted" && this.setUserData(o, a.action_param, "updated"), this.changeEventId(o, r)), this.deleteEvent(r, !0);
      }, t.setDp = function() {
        this._dp = a;
      }, t.setDp();
    }(this.$scheduler, this);
    var i = new Va(this.$scheduler, this);
    i.attach(), this.attachEvent("onDestroy", function() {
      delete this._getRowData, delete this.$scheduler._dp, delete this.$scheduler._dataprocessor, delete this.$scheduler._set_event_text_style, delete this.$scheduler._dp_change_event_id, delete this.$scheduler._dp_hook_delete, delete this.$scheduler, i.detach();
    }), this.$scheduler.callEvent("onDataProcessorReady", [this]), this._initialized = !0, e._dataprocessor = this;
  }
}, setOnAfterUpdate: function(e) {
  this.attachEvent("onAfterUpdate", e);
}, setOnBeforeUpdateHandler: function(e) {
  this.attachEvent("onBeforeDataSending", e);
}, setAutoUpdate: function(e, i) {
  e = e || 2e3, this._user = i || (/* @__PURE__ */ new Date()).valueOf(), this._need_update = !1, this._update_busy = !1, this.attachEvent("onAfterUpdate", function(o, r, s, _) {
    this.afterAutoUpdate(o, r, s, _);
  }), this.attachEvent("onFullSync", function() {
    this.fullSync();
  });
  var t = this;
  let a = I.setInterval(function() {
    t.loadUpdate();
  }, e);
  this.attachEvent("onDestroy", function() {
    clearInterval(a);
  });
}, afterAutoUpdate: function(e, i, t, a) {
  return i != "collision" || (this._need_update = !0, !1);
}, fullSync: function() {
  return this._need_update && (this._need_update = !1, this.loadUpdate()), !0;
}, getUpdates: function(e, i) {
  var t = this.$scheduler.ajax;
  if (this._update_busy)
    return !1;
  this._update_busy = !0, t.get(e, i);
}, _getXmlNodeValue: function(e) {
  return e.firstChild ? e.firstChild.nodeValue : "";
}, loadUpdate: function() {
  var e = this, i = this.$scheduler.ajax, t = this.$scheduler.getUserData(0, "version"), a = this.serverProcessor + i.urlSeparator(this.serverProcessor) + ["dhx_user=" + this._user, "dhx_version=" + t].join("&");
  a = a.replace("editing=true&", ""), this.getUpdates(a, function(o) {
    var r = i.xpath("//userdata", o);
    e.$scheduler.setUserData(0, "version", e._getXmlNodeValue(r[0]));
    var s = i.xpath("//update", o);
    if (s.length) {
      e._silent_mode = !0;
      for (var _ = 0; _ < s.length; _++) {
        var n = s[_].getAttribute("status"), d = s[_].getAttribute("id"), l = s[_].getAttribute("parent");
        switch (n) {
          case "inserted":
            this.callEvent("insertCallback", [s[_], d, l]);
            break;
          case "updated":
            this.callEvent("updateCallback", [s[_], d, l]);
            break;
          case "deleted":
            this.callEvent("deleteCallback", [s[_], d, l]);
        }
      }
      e._silent_mode = !1;
    }
    e._update_busy = !1, e = null;
  });
}, destructor: function() {
  this.callEvent("onDestroy", []), this.detachAllEvents(), this.updatedRows = [], this._in_progress = {}, this._invalid = {}, this._headers = null, this._payload = null, delete this._initialized;
}, url: function(e) {
  this.serverProcessor = this._serverProcessor = e;
}, _serializeAsJSON: function(e) {
  if (typeof e == "string")
    return e;
  var i = this.$scheduler.utils.copy(e);
  return this._tMode === "REST-JSON" && (delete i.id, delete i[this.action_param]), JSON.stringify(i);
}, _cleanupArgumentsBeforeSend: function(e) {
  var i;
  if (e[this.action_param] === void 0)
    for (var t in i = {}, e)
      i[t] = this._cleanupArgumentsBeforeSend(e[t]);
  else
    i = this._cleanupItemBeforeSend(e);
  return i;
}, _cleanupItemBeforeSend: function(e) {
  var i = null;
  return e && (e[this.action_param] === "deleted" ? ((i = {}).id = e.id, i[this.action_param] = e[this.action_param]) : i = e), i;
}, _forEachUpdatedRow: function(e) {
  for (var i = this.updatedRows.slice(), t = 0; t < i.length; t++) {
    var a = i[t];
    this.$scheduler.getUserData(a, this.action_param) && e.call(this, a);
  }
}, _prepareItemForJson(e) {
  const i = {}, t = this.$scheduler, a = t.utils.copy(e);
  for (let o in a) {
    let r = a[o];
    o.indexOf("_") !== 0 && (r ? r.getUTCFullYear ? i[o] = t._helpers.formatDate(r) : i[o] = typeof r == "object" ? this._prepareItemForJson(r) : r : r !== void 0 && (i[o] = r));
  }
  return i[this.action_param] = t.getUserData(e.id, this.action_param), i;
}, _prepareItemForForm(e) {
  const i = {}, t = this.$scheduler, a = t.utils.copy(e);
  for (var o in a) {
    let r = a[o];
    o.indexOf("_") !== 0 && (r ? r.getUTCFullYear ? i[o] = t._helpers.formatDate(r) : i[o] = typeof r == "object" ? this._prepareItemForForm(r) : r : i[o] = "");
  }
  return i[this.action_param] = t.getUserData(e.id, this.action_param), i;
}, _prepareDataItem: function(e) {
  return this._serializeAsJson ? this._prepareItemForJson(e) : this._prepareItemForForm(e);
}, _getRowData: function(e) {
  var i = this.$scheduler.getEvent(e);
  return i || (i = { id: e }), this._prepareDataItem(i);
} };
class Fa {
  constructor(i) {
    this._locales = {};
    for (const t in i)
      this._locales[t] = i[t];
  }
  addLocale(i, t) {
    this._locales[i] = t;
  }
  getLocale(i) {
    return this._locales[i];
  }
}
const Ua = Object.freeze(Object.defineProperty({ __proto__: null, ar: { date: { month_full: ["كانون الثاني", "شباط", "آذار", "نيسان", "أيار", "حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني", "كانون الأول"], month_short: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"], day_full: ["الأحد", "الأثنين", "ألثلاثاء", "الأربعاء", "ألحميس", "ألجمعة", "السبت"], day_short: ["احد", "اثنين", "ثلاثاء", "اربعاء", "خميس", "جمعة", "سبت"] }, labels: { dhx_cal_today_button: "اليوم", day_tab: "يوم", week_tab: "أسبوع", month_tab: "شهر", new_event: "حدث جديد", icon_save: "اخزن", icon_cancel: "الغاء", icon_details: "تفاصيل", icon_edit: "تحرير", icon_delete: "حذف", confirm_closing: "التغييرات سوف تضيع, هل انت متأكد؟", confirm_deleting: "الحدث سيتم حذفها نهائيا ، هل أنت متأكد؟", section_description: "الوصف", section_time: "الفترة الزمنية", full_day: "طوال اليوم", confirm_recurring: "هل تريد تحرير مجموعة كاملة من الأحداث المتكررة؟", section_recurring: "تكرار الحدث", button_recurring: "تعطيل", button_recurring_open: "تمكين", button_edit_series: "تحرير سلسلة", button_edit_occurrence: "تعديل نسخة", button_edit_occurrence_and_following: "This and following events", grid_tab: "جدول", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "يومي", repeat_radio_week: "أسبوعي", repeat_radio_month: "شهري", repeat_radio_year: "سنوي", repeat_radio_day_type: "كل", repeat_text_day_count: "يوم", repeat_radio_day_type2: "كل يوم عمل", repeat_week: " تكرار كل", repeat_text_week_count: "أسبوع في الأيام التالية:", repeat_radio_month_type: "تكرار", repeat_radio_month_start: "في", repeat_text_month_day: "يوم كل", repeat_text_month_count: "شهر", repeat_text_month_count2_before: "كل", repeat_text_month_count2_after: "شهر", repeat_year_label: "في", select_year_day2: "من", repeat_text_year_day: "يوم", select_year_month: "شهر", repeat_radio_end: "بدون تاريخ انتهاء", repeat_text_occurrences_count: "تكرارات", repeat_radio_end2: "بعد", repeat_radio_end3: "ينتهي في", repeat_never: "أبداً", repeat_daily: "كل يوم", repeat_workdays: "كل يوم عمل", repeat_weekly: "كل أسبوع", repeat_monthly: "كل شهر", repeat_yearly: "كل سنة", repeat_custom: "تخصيص", repeat_freq_day: "يوم", repeat_freq_week: "أسبوع", repeat_freq_month: "شهر", repeat_freq_year: "سنة", repeat_on_date: "في التاريخ", repeat_ends: "ينتهي", month_for_recurring: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"], day_for_recurring: ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"] } }, be: { date: { month_full: ["Студзень", "Люты", "Сакавік", "Красавік", "Maй", "Чэрвень", "Ліпень", "Жнівень", "Верасень", "Кастрычнік", "Лістапад", "Снежань"], month_short: ["Студз", "Лют", "Сак", "Крас", "Maй", "Чэр", "Ліп", "Жнів", "Вер", "Каст", "Ліст", "Снеж"], day_full: ["Нядзеля", "Панядзелак", "Аўторак", "Серада", "Чацвер", "Пятніца", "Субота"], day_short: ["Нд", "Пн", "Аўт", "Ср", "Чцв", "Пт", "Сб"] }, labels: { dhx_cal_today_button: "Сёння", day_tab: "Дзень", week_tab: "Тыдзень", month_tab: "Месяц", new_event: "Новая падзея", icon_save: "Захаваць", icon_cancel: "Адмяніць", icon_details: "Дэталі", icon_edit: "Змяніць", icon_delete: "Выдаліць", confirm_closing: "", confirm_deleting: "Падзея будзе выдалена незваротна, працягнуць?", section_description: "Апісанне", section_time: "Перыяд часу", full_day: "Увесь дзень", confirm_recurring: "Вы хочаце змяніць усю серыю паўтаральных падзей?", section_recurring: "Паўтарэнне", button_recurring: "Адключана", button_recurring_open: "Уключана", button_edit_series: "Рэдагаваць серыю", button_edit_occurrence: "Рэдагаваць асобнік", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Спіс", date: "Дата", description: "Апісанне", year_tab: "Год", week_agenda_tab: "Спіс", grid_tab: "Спic", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Дзень", repeat_radio_week: "Тыдзень", repeat_radio_month: "Месяц", repeat_radio_year: "Год", repeat_radio_day_type: "Кожны", repeat_text_day_count: "дзень", repeat_radio_day_type2: "Кожны працоўны дзень", repeat_week: " Паўтараць кожны", repeat_text_week_count: "тыдзень", repeat_radio_month_type: "Паўтараць", repeat_radio_month_start: "", repeat_text_month_day: " чысла кожнага", repeat_text_month_count: "месяцу", repeat_text_month_count2_before: "кожны ", repeat_text_month_count2_after: "месяц", repeat_year_label: "", select_year_day2: "", repeat_text_year_day: "дзень", select_year_month: "", repeat_radio_end: "Без даты заканчэння", repeat_text_occurrences_count: "паўтораў", repeat_radio_end2: "", repeat_radio_end3: "Да ", repeat_never: "Ніколі", repeat_daily: "Кожны дзень", repeat_workdays: "Кожны працоўны дзень", repeat_weekly: "Кожны тыдзень", repeat_monthly: "Кожны месяц", repeat_yearly: "Кожны год", repeat_custom: "Наладжвальны", repeat_freq_day: "Дзень", repeat_freq_week: "Тыдзень", repeat_freq_month: "Месяц", repeat_freq_year: "Год", repeat_on_date: "На дату", repeat_ends: "Заканчваецца", month_for_recurring: ["Студзеня", "Лютага", "Сакавіка", "Красавіка", "Мая", "Чэрвеня", "Ліпeня", "Жніўня", "Верасня", "Кастрычніка", "Лістапада", "Снежня"], day_for_recurring: ["Нядзелю", "Панядзелак", "Аўторак", "Сераду", "Чацвер", "Пятніцу", "Суботу"] } }, ca: { date: { month_full: ["Gener", "Febrer", "Març", "Abril", "Maig", "Juny", "Juliol", "Agost", "Setembre", "Octubre", "Novembre", "Desembre"], month_short: ["Gen", "Feb", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Oct", "Nov", "Des"], day_full: ["Diumenge", "Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte"], day_short: ["Dg", "Dl", "Dm", "Dc", "Dj", "Dv", "Ds"] }, labels: { dhx_cal_today_button: "Hui", day_tab: "Dia", week_tab: "Setmana", month_tab: "Mes", new_event: "Nou esdeveniment", icon_save: "Guardar", icon_cancel: "Cancel·lar", icon_details: "Detalls", icon_edit: "Editar", icon_delete: "Esborrar", confirm_closing: "", confirm_deleting: "L'esdeveniment s'esborrarà definitivament, continuar ?", section_description: "Descripció", section_time: "Periode de temps", full_day: "Tot el dia", confirm_recurring: "¿Desitja modificar el conjunt d'esdeveniments repetits?", section_recurring: "Repeteixca l'esdeveniment", button_recurring: "Impedit", button_recurring_open: "Permés", button_edit_series: "Edit sèrie", button_edit_occurrence: "Edita Instància", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Data", description: "Descripció", year_tab: "Any", week_agenda_tab: "Agenda", grid_tab: "Taula", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Diari", repeat_radio_week: "Setmanal", repeat_radio_month: "Mensual", repeat_radio_year: "Anual", repeat_radio_day_type: "Cada", repeat_text_day_count: "dia", repeat_radio_day_type2: "Cada dia laborable", repeat_week: " Repetir cada", repeat_text_week_count: "setmana els dies següents:", repeat_radio_month_type: "Repetir", repeat_radio_month_start: "El", repeat_text_month_day: "dia cada", repeat_text_month_count: "mes", repeat_text_month_count2_before: "cada", repeat_text_month_count2_after: "mes", repeat_year_label: "El", select_year_day2: "de", repeat_text_year_day: "dia", select_year_month: "mes", repeat_radio_end: "Sense data de finalització", repeat_text_occurrences_count: "ocurrències", repeat_radio_end2: "Després", repeat_radio_end3: "Finalitzar el", repeat_never: "Mai", repeat_daily: "Cada dia", repeat_workdays: "Cada dia laborable", repeat_weekly: "Cada setmana", repeat_monthly: "Cada mes", repeat_yearly: "Cada any", repeat_custom: "Personalitzat", repeat_freq_day: "Dia", repeat_freq_week: "Setmana", repeat_freq_month: "Mes", repeat_freq_year: "Any", repeat_on_date: "En la data", repeat_ends: "Finalitza", month_for_recurring: ["Gener", "Febrer", "Març", "Abril", "Maig", "Juny", "Juliol", "Agost", "Setembre", "Octubre", "Novembre", "Desembre"], day_for_recurring: ["Diumenge", "Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte"] } }, cn: { date: { month_full: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"], month_short: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], day_full: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"], day_short: ["日", "一", "二", "三", "四", "五", "六"] }, labels: { dhx_cal_today_button: "今天", day_tab: "日", week_tab: "周", month_tab: "月", new_event: "新建日程", icon_save: "保存", icon_cancel: "关闭", icon_details: "详细", icon_edit: "编辑", icon_delete: "删除", confirm_closing: "请确认是否撤销修改!", confirm_deleting: "是否删除日程?", section_description: "描述", section_time: "时间范围", full_day: "整天", confirm_recurring: "请确认是否将日程设为重复模式?", section_recurring: "重复周期", button_recurring: "禁用", button_recurring_open: "启用", button_edit_series: "编辑系列", button_edit_occurrence: "编辑实例", button_edit_occurrence_and_following: "This and following events", agenda_tab: "议程", date: "日期", description: "说明", year_tab: "今年", week_agenda_tab: "议程", grid_tab: "电网", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "按天", repeat_radio_week: "按周", repeat_radio_month: "按月", repeat_radio_year: "按年", repeat_radio_day_type: "每", repeat_text_day_count: "天", repeat_radio_day_type2: "每个工作日", repeat_week: " 重复 每", repeat_text_week_count: "星期的:", repeat_radio_month_type: "重复", repeat_radio_month_start: "在", repeat_text_month_day: "日 每", repeat_text_month_count: "月", repeat_text_month_count2_before: "每", repeat_text_month_count2_after: "月", repeat_year_label: "在", select_year_day2: "的", repeat_text_year_day: "日", select_year_month: "月", repeat_radio_end: "无结束日期", repeat_text_occurrences_count: "次结束", repeat_radio_end2: "重复", repeat_radio_end3: "结束于", repeat_never: "从不", repeat_daily: "每天", repeat_workdays: "每个工作日", repeat_weekly: "每周", repeat_monthly: "每月", repeat_yearly: "每年", repeat_custom: "自定义", repeat_freq_day: "天", repeat_freq_week: "周", repeat_freq_month: "月", repeat_freq_year: "年", repeat_on_date: "在日期", repeat_ends: "结束", month_for_recurring: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"], day_for_recurring: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"] } }, cs: { date: { month_full: ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"], month_short: ["Led", "Ún", "Bře", "Dub", "Kvě", "Čer", "Čec", "Srp", "Září", "Říj", "List", "Pro"], day_full: ["Neděle", "Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek", "Sobota"], day_short: ["Ne", "Po", "Út", "St", "Čt", "Pá", "So"] }, labels: { dhx_cal_today_button: "Dnes", day_tab: "Den", week_tab: "Týden", month_tab: "Měsíc", new_event: "Nová událost", icon_save: "Uložit", icon_cancel: "Zpět", icon_details: "Detail", icon_edit: "Edituj", icon_delete: "Smazat", confirm_closing: "", confirm_deleting: "Událost bude trvale smazána, opravdu?", section_description: "Poznámky", section_time: "Doba platnosti", confirm_recurring: "Přejete si upravit celou řadu opakovaných událostí?", section_recurring: "Opakování události", button_recurring: "Vypnuto", button_recurring_open: "Zapnuto", button_edit_series: "Edit series", button_edit_occurrence: "Upravit instance", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Program", date: "Datum", description: "Poznámka", year_tab: "Rok", full_day: "Full day", week_agenda_tab: "Program", grid_tab: "Mřížka", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Denně", repeat_radio_week: "Týdně", repeat_radio_month: "Měsíčně", repeat_radio_year: "Ročně", repeat_radio_day_type: "každý", repeat_text_day_count: "Den", repeat_radio_day_type2: "pracovní dny", repeat_week: "Opakuje každých", repeat_text_week_count: "Týdnů na:", repeat_radio_month_type: "u každého", repeat_radio_month_start: "na", repeat_text_month_day: "Den každého", repeat_text_month_count: "Měsíc", repeat_text_month_count2_before: "každý", repeat_text_month_count2_after: "Měsíc", repeat_year_label: "na", select_year_day2: "v", repeat_text_year_day: "Den v", select_year_month: "", repeat_radio_end: "bez data ukončení", repeat_text_occurrences_count: "Události", repeat_radio_end2: "po", repeat_radio_end3: "Konec", repeat_never: "Nikdy", repeat_daily: "Každý den", repeat_workdays: "Každý pracovní den", repeat_weekly: "Každý týden", repeat_monthly: "Každý měsíc", repeat_yearly: "Každý rok", repeat_custom: "Vlastní", repeat_freq_day: "Den", repeat_freq_week: "Týden", repeat_freq_month: "Měsíc", repeat_freq_year: "Rok", repeat_on_date: "Na datum", repeat_ends: "Končí", month_for_recurring: ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"], day_for_recurring: ["Neděle ", "Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek", "Sobota"] } }, da: { date: { month_full: ["Januar", "Februar", "Marts", "April", "Maj", "Juni", "Juli", "August", "September", "Oktober", "November", "December"], month_short: ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"], day_full: ["Søndag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"], day_short: ["Søn", "Man", "Tir", "Ons", "Tor", "Fre", "Lør"] }, labels: { dhx_cal_today_button: "Idag", day_tab: "Dag", week_tab: "Uge", month_tab: "Måned", new_event: "Ny begivenhed", icon_save: "Gem", icon_cancel: "Fortryd", icon_details: "Detaljer", icon_edit: "Tilret", icon_delete: "Slet", confirm_closing: "Dine rettelser vil gå tabt.. Er dy sikker?", confirm_deleting: "Bigivenheden vil blive slettet permanent. Er du sikker?", section_description: "Beskrivelse", section_time: "Tidsperiode", confirm_recurring: "Vil du tilrette hele serien af gentagne begivenheder?", section_recurring: "Gentag begivenhed", button_recurring: "Frakoblet", button_recurring_open: "Tilkoblet", button_edit_series: "Rediger serien", button_edit_occurrence: "Rediger en kopi", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Dagsorden", date: "Dato", description: "Beskrivelse", year_tab: "År", week_agenda_tab: "Dagsorden", grid_tab: "Grid", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Daglig", repeat_radio_week: "Ugenlig", repeat_radio_month: "Månedlig", repeat_radio_year: "Årlig", repeat_radio_day_type: "Hver", repeat_text_day_count: "dag", repeat_radio_day_type2: "På hver arbejdsdag", repeat_week: " Gentager sig hver", repeat_text_week_count: "uge på følgende dage:", repeat_radio_month_type: "Hver den", repeat_radio_month_start: "Den", repeat_text_month_day: " i hver", repeat_text_month_count: "måned", repeat_text_month_count2_before: "hver", repeat_text_month_count2_after: "måned", repeat_year_label: "Den", select_year_day2: "i", repeat_text_year_day: "dag i", select_year_month: "", repeat_radio_end: "Ingen slutdato", repeat_text_occurrences_count: "gentagelse", repeat_radio_end2: "Efter", repeat_radio_end3: "Slut", repeat_never: "Aldrig", repeat_daily: "Hver dag", repeat_workdays: "Hver hverdag", repeat_weekly: "Hver uge", repeat_monthly: "Hver måned", repeat_yearly: "Hvert år", repeat_custom: "Brugerdefineret", repeat_freq_day: "Dag", repeat_freq_week: "Uge", repeat_freq_month: "Måned", repeat_freq_year: "År", repeat_on_date: "På dato", repeat_ends: "Slutter", month_for_recurring: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], day_for_recurring: ["Søndag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"] } }, de: { date: { month_full: [" Januar", " Februar", " März ", " April", " Mai", " Juni", " Juli", " August", " September ", " Oktober", " November ", " Dezember"], month_short: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"], day_full: ["Sonntag", "Montag", "Dienstag", " Mittwoch", " Donnerstag", "Freitag", "Samstag"], day_short: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"] }, labels: { dhx_cal_today_button: "Heute", day_tab: "Tag", week_tab: "Woche", month_tab: "Monat", new_event: "neuer Eintrag", icon_save: "Speichern", icon_cancel: "Abbrechen", icon_details: "Details", icon_edit: "Ändern", icon_delete: "Löschen", confirm_closing: "", confirm_deleting: "Der Eintrag wird gelöscht", section_description: "Beschreibung", section_time: "Zeitspanne", full_day: "Ganzer Tag", confirm_recurring: "Wollen Sie alle Einträge bearbeiten oder nur diesen einzelnen Eintrag?", section_recurring: "Wiederholung", button_recurring: "Aus", button_recurring_open: "An", button_edit_series: "Bearbeiten Sie die Serie", button_edit_occurrence: "Bearbeiten Sie eine Kopie", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Datum", description: "Beschreibung", year_tab: "Jahre", week_agenda_tab: "Agenda", grid_tab: "Grid", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Täglich", repeat_radio_week: "Wöchentlich", repeat_radio_month: "Monatlich", repeat_radio_year: "Jährlich", repeat_radio_day_type: "jeden", repeat_text_day_count: "Tag", repeat_radio_day_type2: "an jedem Arbeitstag", repeat_week: " Wiederholt sich jede", repeat_text_week_count: "Woche am:", repeat_radio_month_type: "an jedem", repeat_radio_month_start: "am", repeat_text_month_day: "Tag eines jeden", repeat_text_month_count: "Monats", repeat_text_month_count2_before: "jeden", repeat_text_month_count2_after: "Monats", repeat_year_label: "am", select_year_day2: "im", repeat_text_year_day: "Tag im", select_year_month: "", repeat_radio_end: "kein Enddatum", repeat_text_occurrences_count: "Ereignissen", repeat_radio_end3: "Schluß", repeat_radio_end2: "nach", repeat_never: "Nie", repeat_daily: "Jeden Tag", repeat_workdays: "Jeden Werktag", repeat_weekly: "Jede Woche", repeat_monthly: "Jeden Monat", repeat_yearly: "Jedes Jahr", repeat_custom: "Benutzerdefiniert", repeat_freq_day: "Tag", repeat_freq_week: "Woche", repeat_freq_month: "Monat", repeat_freq_year: "Jahr", repeat_on_date: "Am Datum", repeat_ends: "Endet", month_for_recurring: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], day_for_recurring: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"] } }, el: { date: { month_full: ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάϊος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"], month_short: ["ΙΑΝ", "ΦΕΒ", "ΜΑΡ", "ΑΠΡ", "ΜΑΙ", "ΙΟΥΝ", "ΙΟΥΛ", "ΑΥΓ", "ΣΕΠ", "ΟΚΤ", "ΝΟΕ", "ΔΕΚ"], day_full: ["Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο"], day_short: ["ΚΥ", "ΔΕ", "ΤΡ", "ΤΕ", "ΠΕ", "ΠΑ", "ΣΑ"] }, labels: { dhx_cal_today_button: "Σήμερα", day_tab: "Ημέρα", week_tab: "Εβδομάδα", month_tab: "Μήνας", new_event: "Νέο έργο", icon_save: "Αποθήκευση", icon_cancel: "Άκυρο", icon_details: "Λεπτομέρειες", icon_edit: "Επεξεργασία", icon_delete: "Διαγραφή", confirm_closing: "", confirm_deleting: "Το έργο θα διαγραφεί οριστικά. Θέλετε να συνεχίσετε;", section_description: "Περιγραφή", section_time: "Χρονική περίοδος", full_day: "Πλήρης Ημέρα", confirm_recurring: "Θέλετε να επεξεργασθείτε ολόκληρη την ομάδα των επαναλαμβανόμενων έργων;", section_recurring: "Επαναλαμβανόμενο έργο", button_recurring: "Ανενεργό", button_recurring_open: "Ενεργό", button_edit_series: "Επεξεργαστείτε τη σειρά", button_edit_occurrence: "Επεξεργασία ένα αντίγραφο", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Ημερήσια Διάταξη", date: "Ημερομηνία", description: "Περιγραφή", year_tab: "Έτος", week_agenda_tab: "Ημερήσια Διάταξη", grid_tab: "Πλέγμα", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Ημερησίως", repeat_radio_week: "Εβδομαδιαίως", repeat_radio_month: "Μηνιαίως", repeat_radio_year: "Ετησίως", repeat_radio_day_type: "Κάθε", repeat_text_day_count: "ημέρα", repeat_radio_day_type2: "Κάθε εργάσιμη", repeat_week: " Επανάληψη κάθε", repeat_text_week_count: "εβδομάδα τις επόμενες ημέρες:", repeat_radio_month_type: "Επανάληψη", repeat_radio_month_start: "Την", repeat_text_month_day: "ημέρα κάθε", repeat_text_month_count: "μήνα", repeat_text_month_count2_before: "κάθε", repeat_text_month_count2_after: "μήνα", repeat_year_label: "Την", select_year_day2: "του", repeat_text_year_day: "ημέρα", select_year_month: "μήνα", repeat_radio_end: "Χωρίς ημερομηνία λήξεως", repeat_text_occurrences_count: "επαναλήψεις", repeat_radio_end3: "Λήγει την", repeat_radio_end2: "Μετά από", repeat_never: "Ποτέ", repeat_daily: "Κάθε μέρα", repeat_workdays: "Κάθε εργάσιμη μέρα", repeat_weekly: "Κάθε εβδομάδα", repeat_monthly: "Κάθε μήνα", repeat_yearly: "Κάθε χρόνο", repeat_custom: "Προσαρμοσμένο", repeat_freq_day: "Ημέρα", repeat_freq_week: "Εβδομάδα", repeat_freq_month: "Μήνας", repeat_freq_year: "Χρόνος", repeat_on_date: "Σε ημερομηνία", repeat_ends: "Λήγει", month_for_recurring: ["Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", "Μάϊος", "Ιούνιος", "Ιούλιος", "Αύγουστος", "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"], day_for_recurring: ["Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο"] } }, en: { date: { month_full: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], month_short: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], day_full: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], day_short: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] }, labels: { dhx_cal_today_button: "Today", day_tab: "Day", week_tab: "Week", month_tab: "Month", new_event: "New event", icon_save: "Save", icon_cancel: "Cancel", icon_details: "Details", icon_edit: "Edit", icon_delete: "Delete", confirm_closing: "", confirm_deleting: "Event will be deleted permanently, are you sure?", section_description: "Description", section_time: "Time period", full_day: "Full day", confirm_recurring: "Edit recurring event", section_recurring: "Repeat event", button_recurring: "Disabled", button_recurring_open: "Enabled", button_edit_series: "All events", button_edit_occurrence: "This event", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Date", description: "Description", year_tab: "Year", week_agenda_tab: "Agenda", grid_tab: "Grid", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Daily", repeat_radio_week: "Weekly", repeat_radio_month: "Monthly", repeat_radio_year: "Yearly", repeat_radio_day_type: "Every", repeat_text_day_count: "day", repeat_radio_day_type2: "Every workday", repeat_week: " Repeat every", repeat_text_week_count: "week next days:", repeat_radio_month_type: "Repeat", repeat_radio_month_start: "On", repeat_text_month_day: "day every", repeat_text_month_count: "month", repeat_text_month_count2_before: "every", repeat_text_month_count2_after: "month", repeat_year_label: "On", select_year_day2: "of", repeat_text_year_day: "day", select_year_month: "month", repeat_radio_end: "No end date", repeat_text_occurrences_count: "occurrences", repeat_radio_end2: "After", repeat_radio_end3: "End by", repeat_never: "Never", repeat_daily: "Every day", repeat_workdays: "Every weekday", repeat_weekly: "Every week", repeat_monthly: "Every month", repeat_yearly: "Every year", repeat_custom: "Custom", repeat_freq_day: "Day", repeat_freq_week: "Week", repeat_freq_month: "Month", repeat_freq_year: "Year", repeat_on_date: "On date", repeat_ends: "Ends", month_for_recurring: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], day_for_recurring: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] } }, es: { date: { month_full: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"], month_short: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"], day_full: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"], day_short: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"] }, labels: { dhx_cal_today_button: "Hoy", day_tab: "Día", week_tab: "Semana", month_tab: "Mes", new_event: "Nuevo evento", icon_save: "Guardar", icon_cancel: "Cancelar", icon_details: "Detalles", icon_edit: "Editar", icon_delete: "Eliminar", confirm_closing: "", confirm_deleting: "El evento se borrará definitivamente, ¿continuar?", section_description: "Descripción", section_time: "Período", full_day: "Todo el día", confirm_recurring: "¿Desea modificar el conjunto de eventos repetidos?", section_recurring: "Repita el evento", button_recurring: "Impedido", button_recurring_open: "Permitido", button_edit_series: "Editar la serie", button_edit_occurrence: "Editar este evento", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Día", date: "Fecha", description: "Descripción", year_tab: "Año", week_agenda_tab: "Día", grid_tab: "Reja", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Diariamente", repeat_radio_week: "Semanalmente", repeat_radio_month: "Mensualmente", repeat_radio_year: "Anualmente", repeat_radio_day_type: "Cada", repeat_text_day_count: "dia", repeat_radio_day_type2: "Cada jornada de trabajo", repeat_week: " Repetir cada", repeat_text_week_count: "semana:", repeat_radio_month_type: "Repita", repeat_radio_month_start: "El", repeat_text_month_day: "dia cada ", repeat_text_month_count: "mes", repeat_text_month_count2_before: "cada", repeat_text_month_count2_after: "mes", repeat_year_label: "El", select_year_day2: "del", repeat_text_year_day: "dia", select_year_month: "mes", repeat_radio_end: "Sin fecha de finalización", repeat_text_occurrences_count: "ocurrencias", repeat_radio_end3: "Fin", repeat_radio_end2: "Después de", repeat_never: "Nunca", repeat_daily: "Cada día", repeat_workdays: "Cada día laborable", repeat_weekly: "Cada semana", repeat_monthly: "Cada mes", repeat_yearly: "Cada año", repeat_custom: "Personalizado", repeat_freq_day: "Día", repeat_freq_week: "Semana", repeat_freq_month: "Mes", repeat_freq_year: "Año", repeat_on_date: "En la fecha", repeat_ends: "Termina", month_for_recurring: ["Enero", "Febrero", "Маrzo", "Аbril", "Mayo", "Junio", "Julio", "Аgosto", "Setiembre", "Octubre", "Noviembre", "Diciembre"], day_for_recurring: ["Domingo", "Lunes", "Martes", "Miércoles", "Jeuves", "Viernes", "Sabado"] } }, fi: { date: { month_full: ["Tammikuu", "Helmikuu", "Maaliskuu", "Huhtikuu", "Toukokuu", "Kes&auml;kuu", "Hein&auml;kuu", "Elokuu", "Syyskuu", "Lokakuu", "Marraskuu", "Joulukuu"], month_short: ["Tam", "Hel", "Maa", "Huh", "Tou", "Kes", "Hei", "Elo", "Syy", "Lok", "Mar", "Jou"], day_full: ["Sunnuntai", "Maanantai", "Tiistai", "Keskiviikko", "Torstai", "Perjantai", "Lauantai"], day_short: ["Su", "Ma", "Ti", "Ke", "To", "Pe", "La"] }, labels: { dhx_cal_today_button: "Tänään", day_tab: "Päivä", week_tab: "Viikko", month_tab: "Kuukausi", new_event: "Uusi tapahtuma", icon_save: "Tallenna", icon_cancel: "Peru", icon_details: "Tiedot", icon_edit: "Muokkaa", icon_delete: "Poista", confirm_closing: "", confirm_deleting: "Haluatko varmasti poistaa tapahtuman?", section_description: "Kuvaus", section_time: "Aikajakso", full_day: "Koko päivä", confirm_recurring: "Haluatko varmasti muokata toistuvan tapahtuman kaikkia jaksoja?", section_recurring: "Toista tapahtuma", button_recurring: "Ei k&auml;yt&ouml;ss&auml;", button_recurring_open: "K&auml;yt&ouml;ss&auml;", button_edit_series: "Muokkaa sarja", button_edit_occurrence: "Muokkaa kopio", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Esityslista", date: "Päivämäärä", description: "Kuvaus", year_tab: "Vuoden", week_agenda_tab: "Esityslista", grid_tab: "Ritilä", drag_to_create: "Luo uusi vetämällä", drag_to_move: "Siirrä vetämällä", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "P&auml;ivitt&auml;in", repeat_radio_week: "Viikoittain", repeat_radio_month: "Kuukausittain", repeat_radio_year: "Vuosittain", repeat_radio_day_type: "Joka", repeat_text_day_count: "p&auml;iv&auml;", repeat_radio_day_type2: "Joka arkip&auml;iv&auml;", repeat_week: "Toista joka", repeat_text_week_count: "viikko n&auml;in&auml; p&auml;ivin&auml;:", repeat_radio_month_type: "Toista", repeat_radio_month_start: "", repeat_text_month_day: "p&auml;iv&auml;n&auml; joka", repeat_text_month_count: "kuukausi", repeat_text_month_count2_before: "joka", repeat_text_month_count2_after: "kuukausi", repeat_year_label: "", select_year_day2: "", repeat_text_year_day: "p&auml;iv&auml;", select_year_month: "kuukausi", repeat_radio_end: "Ei loppumisaikaa", repeat_text_occurrences_count: "Toiston j&auml;lkeen", repeat_radio_end3: "Loppuu", repeat_radio_end2: "", repeat_never: "Ei koskaan", repeat_daily: "Joka päivä", repeat_workdays: "Joka arkipäivä", repeat_weekly: "Joka viikko", repeat_monthly: "Joka kuukausi", repeat_yearly: "Joka vuosi", repeat_custom: "Mukautettu", repeat_freq_day: "Päivä", repeat_freq_week: "Viikko", repeat_freq_month: "Kuukausi", repeat_freq_year: "Vuosi", repeat_on_date: "Tiettynä päivänä", repeat_ends: "Päättyy", month_for_recurring: ["Tammikuu", "Helmikuu", "Maaliskuu", "Huhtikuu", "Toukokuu", "Kes&auml;kuu", "Hein&auml;kuu", "Elokuu", "Syyskuu", "Lokakuu", "Marraskuu", "Joulukuu"], day_for_recurring: ["Sunnuntai", "Maanantai", "Tiistai", "Keskiviikko", "Torstai", "Perjantai", "Lauantai"] } }, fr: { date: { month_full: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"], month_short: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"], day_full: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"], day_short: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"] }, labels: { dhx_cal_today_button: "Aujourd'hui", day_tab: "Jour", week_tab: "Semaine", month_tab: "Mois", new_event: "Nouvel événement", icon_save: "Enregistrer", icon_cancel: "Annuler", icon_details: "Détails", icon_edit: "Modifier", icon_delete: "Effacer", confirm_closing: "", confirm_deleting: "L'événement sera effacé sans appel, êtes-vous sûr ?", section_description: "Description", section_time: "Période", full_day: "Journée complète", confirm_recurring: "Voulez-vous éditer toute une série d'évènements répétés?", section_recurring: "Périodicité", button_recurring: "Désactivé", button_recurring_open: "Activé", button_edit_series: "Modifier la série", button_edit_occurrence: "Modifier une copie", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Jour", date: "Date", description: "Description", year_tab: "Année", week_agenda_tab: "Jour", grid_tab: "Grille", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Quotidienne", repeat_radio_week: "Hebdomadaire", repeat_radio_month: "Mensuelle", repeat_radio_year: "Annuelle", repeat_radio_day_type: "Chaque", repeat_text_day_count: "jour", repeat_radio_day_type2: "Chaque journée de travail", repeat_week: " Répéter toutes les", repeat_text_week_count: "semaine:", repeat_radio_month_type: "Répéter", repeat_radio_month_start: "Le", repeat_text_month_day: "jour chaque", repeat_text_month_count: "mois", repeat_text_month_count2_before: "chaque", repeat_text_month_count2_after: "mois", repeat_year_label: "Le", select_year_day2: "du", repeat_text_year_day: "jour", select_year_month: "mois", repeat_radio_end: "Pas de date d&quot;achèvement", repeat_text_occurrences_count: "occurrences", repeat_radio_end3: "Fin", repeat_radio_end2: "Après", repeat_never: "Jamais", repeat_daily: "Chaque jour", repeat_workdays: "Chaque jour ouvrable", repeat_weekly: "Chaque semaine", repeat_monthly: "Chaque mois", repeat_yearly: "Chaque année", repeat_custom: "Personnalisé", repeat_freq_day: "Jour", repeat_freq_week: "Semaine", repeat_freq_month: "Mois", repeat_freq_year: "Année", repeat_on_date: "À la date", repeat_ends: "Se termine", month_for_recurring: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"], day_for_recurring: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"] } }, he: { date: { month_full: ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"], month_short: ["ינו", "פבר", "מרץ", "אפר", "מאי", "יונ", "יול", "אוג", "ספט", "אוק", "נוב", "דצמ"], day_full: ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"], day_short: ["א", "ב", "ג", "ד", "ה", "ו", "ש"] }, labels: { dhx_cal_today_button: "היום", day_tab: "יום", week_tab: "שבוע", month_tab: "חודש", new_event: "ארוע חדש", icon_save: "שמור", icon_cancel: "בטל", icon_details: "פרטים", icon_edit: "ערוך", icon_delete: "מחק", confirm_closing: "", confirm_deleting: "ארוע ימחק סופית.להמשיך?", section_description: "תיאור", section_time: "תקופה", confirm_recurring: "האם ברצונך לשנות כל סדרת ארועים מתמשכים?", section_recurring: "להעתיק ארוע", button_recurring: "לא פעיל", button_recurring_open: "פעיל", full_day: "יום שלם", button_edit_series: "ערוך את הסדרה", button_edit_occurrence: "עריכת עותק", button_edit_occurrence_and_following: "This and following events", agenda_tab: "סדר יום", date: "תאריך", description: "תיאור", year_tab: "לשנה", week_agenda_tab: "סדר יום", grid_tab: "סורג", drag_to_create: "Drag to create", drag_to_move: "גרור כדי להזיז", message_ok: "OK", message_cancel: "בטל", next: "הבא", prev: "הקודם", year: "שנה", month: "חודש", day: "יום", hour: "שעה", minute: "דקה", repeat_radio_day: "יומי", repeat_radio_week: "שבועי", repeat_radio_month: "חודשי", repeat_radio_year: "שנתי", repeat_radio_day_type: "חזור כל", repeat_text_day_count: "ימים", repeat_radio_day_type2: "חזור כל יום עבודה", repeat_week: " חזור כל", repeat_text_week_count: "שבוע לפי ימים:", repeat_radio_month_type: "חזור כל", repeat_radio_month_start: "כל", repeat_text_month_day: "ימים כל", repeat_text_month_count: "חודשים", repeat_text_month_count2_before: "חזור כל", repeat_text_month_count2_after: "חודש", repeat_year_label: "כל", select_year_day2: "בחודש", repeat_text_year_day: "ימים", select_year_month: "חודש", repeat_radio_end: "לעולם לא מסתיים", repeat_text_occurrences_count: "אירועים", repeat_radio_end3: "מסתיים ב", repeat_radio_end2: "אחרי", repeat_never: "אף פעם", repeat_daily: "כל יום", repeat_workdays: "כל יום עבודה", repeat_weekly: "כל שבוע", repeat_monthly: "כל חודש", repeat_yearly: "כל שנה", repeat_custom: "מותאם אישית", repeat_freq_day: "יום", repeat_freq_week: "שבוע", repeat_freq_month: "חודש", repeat_freq_year: "שנה", repeat_on_date: "בתאריך", repeat_ends: "מסתיים", month_for_recurring: ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"], day_for_recurring: ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"] } }, hu: { date: { month_full: ["Január", "Február", "Március", "Április", "Május", "Június", "Július", "Augusztus", "Szeptember", "Október", "November", "December"], month_short: ["Jan", "Feb", "Már", "Ápr", "Máj", "Jún", "Júl", "Aug", "Sep", "Okt", "Nov", "Dec"], day_full: ["Vasárnap", "Hétfõ", "Kedd", "Szerda", "Csütörtök", "Péntek", "szombat"], day_short: ["Va", "Hé", "Ke", "Sze", "Csü", "Pé", "Szo"] }, labels: { dhx_cal_today_button: "Ma", day_tab: "Nap", week_tab: "Hét", month_tab: "Hónap", new_event: "Új esemény", icon_save: "Mentés", icon_cancel: "Mégse", icon_details: "Részletek", icon_edit: "Szerkesztés", icon_delete: "Törlés", confirm_closing: "", confirm_deleting: "Az esemény törölve lesz, biztosan folytatja?", section_description: "Leírás", section_time: "Idõszak", full_day: "Egesz napos", confirm_recurring: "Biztosan szerkeszteni akarod az összes ismétlõdõ esemény beállítását?", section_recurring: "Esemény ismétlése", button_recurring: "Tiltás", button_recurring_open: "Engedélyezés", button_edit_series: "Edit series", button_edit_occurrence: "Szerkesztés bíróság", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Napirend", date: "Dátum", description: "Leírás", year_tab: "Év", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Napi", repeat_radio_week: "Heti", repeat_radio_month: "Havi", repeat_radio_year: "Éves", repeat_radio_day_type: "Minden", repeat_text_day_count: "nap", repeat_radio_day_type2: "Minden munkanap", repeat_week: " Ismételje meg minden", repeat_text_week_count: "héten a következő napokon:", repeat_radio_month_type: "Ismétlés", repeat_radio_month_start: "Ekkor", repeat_text_month_day: "nap minden", repeat_text_month_count: "hónapban", repeat_text_month_count2_before: "minden", repeat_text_month_count2_after: "hónapban", repeat_year_label: "Ekkor", select_year_day2: "-án/-én", repeat_text_year_day: "nap", select_year_month: "hónap", repeat_radio_end: "Nincs befejezési dátum", repeat_text_occurrences_count: "esemény", repeat_radio_end2: "Után", repeat_radio_end3: "Befejező dátum", repeat_never: "Soha", repeat_daily: "Minden nap", repeat_workdays: "Minden munkanap", repeat_weekly: "Minden héten", repeat_monthly: "Minden hónapban", repeat_yearly: "Minden évben", repeat_custom: "Egyedi", repeat_freq_day: "Nap", repeat_freq_week: "Hét", repeat_freq_month: "Hónap", repeat_freq_year: "Év", repeat_on_date: "Dátum szerint", repeat_ends: "Befejeződik", month_for_recurring: ["Január", "Február", "Március", "Április", "Május", "Június", "Július", "Augusztus", "Szeptember", "Október", "November", "December"], day_for_recurring: ["Vasárnap", "Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat"] } }, id: { date: { month_full: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"], month_short: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"], day_full: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"], day_short: ["Ming", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"] }, labels: { dhx_cal_today_button: "Hari Ini", day_tab: "Hari", week_tab: "Minggu", month_tab: "Bulan", new_event: "Acara Baru", icon_save: "Simpan", icon_cancel: "Batal", icon_details: "Detail", icon_edit: "Edit", icon_delete: "Hapus", confirm_closing: "", confirm_deleting: "Acara akan dihapus", section_description: "Keterangan", section_time: "Periode", full_day: "Hari penuh", confirm_recurring: "Apakah acara ini akan berulang?", section_recurring: "Acara Rutin", button_recurring: "Tidak Difungsikan", button_recurring_open: "Difungsikan", button_edit_series: "Mengedit seri", button_edit_occurrence: "Mengedit salinan", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Tanggal", description: "Keterangan", year_tab: "Tahun", week_agenda_tab: "Agenda", grid_tab: "Tabel", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Harian", repeat_radio_week: "Mingguan", repeat_radio_month: "Bulanan", repeat_radio_year: "Tahunan", repeat_radio_day_type: "Setiap", repeat_text_day_count: "hari", repeat_radio_day_type2: "Setiap hari kerja", repeat_week: " Ulangi setiap", repeat_text_week_count: "minggu pada hari berikut:", repeat_radio_month_type: "Ulangi", repeat_radio_month_start: "Pada", repeat_text_month_day: "hari setiap", repeat_text_month_count: "bulan", repeat_text_month_count2_before: "setiap", repeat_text_month_count2_after: "bulan", repeat_year_label: "Pada", select_year_day2: "dari", repeat_text_year_day: "hari", select_year_month: "bulan", repeat_radio_end: "Tanpa tanggal akhir", repeat_text_occurrences_count: "kejadian", repeat_radio_end2: "Setelah", repeat_radio_end3: "Berakhir pada", repeat_never: "Tidak pernah", repeat_daily: "Setiap hari", repeat_workdays: "Setiap hari kerja", repeat_weekly: "Setiap minggu", repeat_monthly: "Setiap bulan", repeat_yearly: "Setiap tahun", repeat_custom: "Kustom", repeat_freq_day: "Hari", repeat_freq_week: "Minggu", repeat_freq_month: "Bulan", repeat_freq_year: "Tahun", repeat_on_date: "Pada tanggal", repeat_ends: "Berakhir", month_for_recurring: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"], day_for_recurring: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"] } }, it: { date: { month_full: ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"], month_short: ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"], day_full: ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"], day_short: ["Dom", "Lun", "Mar", "Mer", "Gio", "Ven", "Sab"] }, labels: { dhx_cal_today_button: "Oggi", day_tab: "Giorno", week_tab: "Settimana", month_tab: "Mese", new_event: "Nuovo evento", icon_save: "Salva", icon_cancel: "Chiudi", icon_details: "Dettagli", icon_edit: "Modifica", icon_delete: "Elimina", confirm_closing: "", confirm_deleting: "L'evento sarà eliminato, siete sicuri?", section_description: "Descrizione", section_time: "Periodo di tempo", full_day: "Intera giornata", confirm_recurring: "Vuoi modificare l'intera serie di eventi?", section_recurring: "Ripetere l'evento", button_recurring: "Disattivato", button_recurring_open: "Attivato", button_edit_series: "Modificare la serie", button_edit_occurrence: "Modificare una copia", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Data", description: "Descrizione", year_tab: "Anno", week_agenda_tab: "Agenda", grid_tab: "Griglia", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Quotidiano", repeat_radio_week: "Settimanale", repeat_radio_month: "Mensile", repeat_radio_year: "Annuale", repeat_radio_day_type: "Ogni", repeat_text_day_count: "giorno", repeat_radio_day_type2: "Ogni giornata lavorativa", repeat_week: " Ripetere ogni", repeat_text_week_count: "settimana:", repeat_radio_month_type: "Ripetere", repeat_radio_month_start: "Il", repeat_text_month_day: "giorno ogni", repeat_text_month_count: "mese", repeat_text_month_count2_before: "ogni", repeat_text_month_count2_after: "mese", repeat_year_label: "Il", select_year_day2: "del", repeat_text_year_day: "giorno", select_year_month: "mese", repeat_radio_end: "Senza data finale", repeat_text_occurrences_count: "occorenze", repeat_radio_end3: "Fine", repeat_radio_end2: "Dopo", repeat_never: "Mai", repeat_daily: "Ogni giorno", repeat_workdays: "Ogni giorno feriale", repeat_weekly: "Ogni settimana", repeat_monthly: "Ogni mese", repeat_yearly: "Ogni anno", repeat_custom: "Personalizzato", repeat_freq_day: "Giorno", repeat_freq_week: "Settimana", repeat_freq_month: "Mese", repeat_freq_year: "Anno", repeat_on_date: "Alla data", repeat_ends: "Finisce", month_for_recurring: ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Jiugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"], day_for_recurring: ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Jovedì", "Venerdì", "Sabato"] } }, jp: { date: { month_full: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], month_short: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], day_full: ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"], day_short: ["日", "月", "火", "水", "木", "金", "土"] }, labels: { dhx_cal_today_button: "今日", day_tab: "日", week_tab: "週", month_tab: "月", new_event: "新イベント", icon_save: "保存", icon_cancel: "キャンセル", icon_details: "詳細", icon_edit: "編集", icon_delete: "削除", confirm_closing: "", confirm_deleting: "イベント完全に削除されます、宜しいですか？", section_description: "デスクリプション", section_time: "期間", confirm_recurring: "繰り返されているイベントを全て編集しますか？", section_recurring: "イベントを繰り返す", button_recurring: "無効", button_recurring_open: "有効", full_day: "終日", button_edit_series: "シリーズを編集します", button_edit_occurrence: "コピーを編集", button_edit_occurrence_and_following: "This and following events", agenda_tab: "議題は", date: "日付", description: "説明", year_tab: "今年", week_agenda_tab: "議題は", grid_tab: "グリッド", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "毎日", repeat_radio_week: "毎週", repeat_radio_month: "毎月", repeat_radio_year: "毎年", repeat_radio_day_type: "毎", repeat_text_day_count: "日", repeat_radio_day_type2: "毎営業日", repeat_week: " 繰り返し毎", repeat_text_week_count: "週 次の日:", repeat_radio_month_type: "繰り返し", repeat_radio_month_start: "オン", repeat_text_month_day: "日毎", repeat_text_month_count: "月", repeat_text_month_count2_before: "毎", repeat_text_month_count2_after: "月", repeat_year_label: "オン", select_year_day2: "の", repeat_text_year_day: "日", select_year_month: "月", repeat_radio_end: "終了日なし", repeat_text_occurrences_count: "回数", repeat_radio_end2: "後", repeat_radio_end3: "終了日まで", repeat_never: "決して", repeat_daily: "毎日", repeat_workdays: "毎営業日", repeat_weekly: "毎週", repeat_monthly: "毎月", repeat_yearly: "毎年", repeat_custom: "カスタム", repeat_freq_day: "日", repeat_freq_week: "週", repeat_freq_month: "月", repeat_freq_year: "年", repeat_on_date: "日にち", repeat_ends: "終了", month_for_recurring: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], day_for_recurring: ["日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日"] } }, nb: { date: { month_full: ["Januar", "Februar", "Mars", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Desember"], month_short: ["Jan", "Feb", "Mar", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Des"], day_full: ["Søndag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"], day_short: ["Søn", "Mon", "Tir", "Ons", "Tor", "Fre", "Lør"] }, labels: { dhx_cal_today_button: "I dag", day_tab: "Dag", week_tab: "Uke", month_tab: "Måned", new_event: "Ny hendelse", icon_save: "Lagre", icon_cancel: "Avbryt", icon_details: "Detaljer", icon_edit: "Rediger", icon_delete: "Slett", confirm_closing: "", confirm_deleting: "Hendelsen vil bli slettet permanent. Er du sikker?", section_description: "Beskrivelse", section_time: "Tidsperiode", confirm_recurring: "Vil du forandre hele dette settet av repeterende hendelser?", section_recurring: "Repeter hendelsen", button_recurring: "Av", button_recurring_open: "På", button_edit_series: "Rediger serien", button_edit_occurrence: "Redigere en kopi", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Dato", description: "Beskrivelse", year_tab: "År", week_agenda_tab: "Agenda", grid_tab: "Grid", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Daglig", repeat_radio_week: "Ukentlig", repeat_radio_month: "Månedlig", repeat_radio_year: "Årlig", repeat_radio_day_type: "Hver", repeat_text_day_count: "dag", repeat_radio_day_type2: "Alle hverdager", repeat_week: " Gjentas hver", repeat_text_week_count: "uke på:", repeat_radio_month_type: "På hver", repeat_radio_month_start: "På", repeat_text_month_day: "dag hver", repeat_text_month_count: "måned", repeat_text_month_count2_before: "hver", repeat_text_month_count2_after: "måned", repeat_year_label: "på", select_year_day2: "i", repeat_text_year_day: "dag i", select_year_month: "", repeat_radio_end: "Ingen sluttdato", repeat_text_occurrences_count: "forekomst", repeat_radio_end3: "Stop den", repeat_radio_end2: "Etter", repeat_never: "Aldri", repeat_daily: "Hver dag", repeat_workdays: "Hver ukedag", repeat_weekly: "Hver uke", repeat_monthly: "Hver måned", repeat_yearly: "Hvert år", repeat_custom: "Tilpasset", repeat_freq_day: "Dag", repeat_freq_week: "Uke", repeat_freq_month: "Måned", repeat_freq_year: "År", repeat_on_date: "På dato", repeat_ends: "Slutter", month_for_recurring: ["Januar", "Februar", "Mars", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Desember"], day_for_recurring: ["Sondag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"] } }, nl: { date: { month_full: ["Januari", "Februari", "Maart", "April", "Mei", "Juni", "Juli", "Augustus", "September", "Oktober", "November", "December"], month_short: ["Jan", "Feb", "mrt", "Apr", "Mei", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"], day_full: ["Zondag", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag"], day_short: ["Zo", "Ma", "Di", "Wo", "Do", "Vr", "Za"] }, labels: { dhx_cal_today_button: "Vandaag", day_tab: "Dag", week_tab: "Week", month_tab: "Maand", new_event: "Nieuw item", icon_save: "Opslaan", icon_cancel: "Annuleren", icon_details: "Details", icon_edit: "Bewerken", icon_delete: "Verwijderen", confirm_closing: "", confirm_deleting: "Item zal permanent worden verwijderd, doorgaan?", section_description: "Beschrijving", section_time: "Tijd periode", full_day: "Hele dag", confirm_recurring: "Wilt u alle terugkerende items bijwerken?", section_recurring: "Item herhalen", button_recurring: "Uit", button_recurring_open: "Aan", button_edit_series: "Bewerk de serie", button_edit_occurrence: "Bewerk een kopie", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Datum", description: "Omschrijving", year_tab: "Jaar", week_agenda_tab: "Agenda", grid_tab: "Tabel", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Dagelijks", repeat_radio_week: "Wekelijks", repeat_radio_month: "Maandelijks", repeat_radio_year: "Jaarlijks", repeat_radio_day_type: "Elke", repeat_text_day_count: "dag(en)", repeat_radio_day_type2: "Elke werkdag", repeat_week: " Herhaal elke", repeat_text_week_count: "week op de volgende dagen:", repeat_radio_month_type: "Herhaal", repeat_radio_month_start: "Op", repeat_text_month_day: "dag iedere", repeat_text_month_count: "maanden", repeat_text_month_count2_before: "iedere", repeat_text_month_count2_after: "maanden", repeat_year_label: "Op", select_year_day2: "van", repeat_text_year_day: "dag", select_year_month: "maand", repeat_radio_end: "Geen eind datum", repeat_text_occurrences_count: "keren", repeat_radio_end3: "Eindigd per", repeat_radio_end2: "Na", repeat_never: "Nooit", repeat_daily: "Elke dag", repeat_workdays: "Elke werkdag", repeat_weekly: "Elke week", repeat_monthly: "Elke maand", repeat_yearly: "Elk jaar", repeat_custom: "Aangepast", repeat_freq_day: "Dag", repeat_freq_week: "Week", repeat_freq_month: "Maand", repeat_freq_year: "Jaar", repeat_on_date: "Op datum", repeat_ends: "Eindigt", month_for_recurring: ["Januari", "Februari", "Maart", "April", "Mei", "Juni", "Juli", "Augustus", "September", "Oktober", "November", "December"], day_for_recurring: ["Zondag", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag"] } }, no: { date: { month_full: ["Januar", "Februar", "Mars", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Desember"], month_short: ["Jan", "Feb", "Mar", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Des"], day_full: ["Søndag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"], day_short: ["Søn", "Man", "Tir", "Ons", "Tor", "Fre", "Lør"] }, labels: { dhx_cal_today_button: "Idag", day_tab: "Dag", week_tab: "Uke", month_tab: "Måned", new_event: "Ny", icon_save: "Lagre", icon_cancel: "Avbryt", icon_details: "Detaljer", icon_edit: "Endre", icon_delete: "Slett", confirm_closing: "Endringer blir ikke lagret, er du sikker?", confirm_deleting: "Oppføringen vil bli slettet, er du sikker?", section_description: "Beskrivelse", section_time: "Tidsperiode", full_day: "Full dag", confirm_recurring: "Vil du endre hele settet med repeterende oppføringer?", section_recurring: "Repeterende oppføring", button_recurring: "Ikke aktiv", button_recurring_open: "Aktiv", button_edit_series: "Rediger serien", button_edit_occurrence: "Redigere en kopi", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Dato", description: "Beskrivelse", year_tab: "År", week_agenda_tab: "Agenda", grid_tab: "Grid", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Daglig", repeat_radio_week: "Ukentlig", repeat_radio_month: "Månedlig", repeat_radio_year: "Årlig", repeat_radio_day_type: "Hver", repeat_text_day_count: "dag", repeat_radio_day_type2: "Hver arbeidsdag", repeat_week: " Gjenta hver", repeat_text_week_count: "uke neste dager:", repeat_radio_month_type: "Gjenta", repeat_radio_month_start: "På", repeat_text_month_day: "dag hver", repeat_text_month_count: "måned", repeat_text_month_count2_before: "hver", repeat_text_month_count2_after: "måned", repeat_year_label: "På", select_year_day2: "av", repeat_text_year_day: "dag", select_year_month: "måned", repeat_radio_end: "Ingen sluttdato", repeat_text_occurrences_count: "forekomster", repeat_radio_end2: "Etter", repeat_radio_end3: "Slutt innen", repeat_never: "Aldri", repeat_daily: "Hver dag", repeat_workdays: "Hver ukedag", repeat_weekly: "Hver uke", repeat_monthly: "Hver måned", repeat_yearly: "Hvert år", repeat_custom: "Tilpasset", repeat_freq_day: "Dag", repeat_freq_week: "Uke", repeat_freq_month: "Måned", repeat_freq_year: "År", repeat_on_date: "På dato", repeat_ends: "Slutter", month_for_recurring: ["Januar", "Februar", "Mars", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Desember"], day_for_recurring: ["Søndag", "Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag"] } }, pl: { date: { month_full: ["Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec", "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"], month_short: ["Sty", "Lut", "Mar", "Kwi", "Maj", "Cze", "Lip", "Sie", "Wrz", "Paź", "Lis", "Gru"], day_full: ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"], day_short: ["Nie", "Pon", "Wto", "Śro", "Czw", "Pią", "Sob"] }, labels: { dhx_cal_today_button: "Dziś", day_tab: "Dzień", week_tab: "Tydzień", month_tab: "Miesiąc", new_event: "Nowe zdarzenie", icon_save: "Zapisz", icon_cancel: "Anuluj", icon_details: "Szczegóły", icon_edit: "Edytuj", icon_delete: "Usuń", confirm_closing: "", confirm_deleting: "Zdarzenie zostanie usunięte na zawsze, kontynuować?", section_description: "Opis", section_time: "Okres czasu", full_day: "Cały dzień", confirm_recurring: "Czy chcesz edytować cały zbiór powtarzających się zdarzeń?", section_recurring: "Powtórz zdarzenie", button_recurring: "Nieaktywne", button_recurring_open: "Aktywne", button_edit_series: "Edytuj serię", button_edit_occurrence: "Edytuj kopię", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Data", description: "Opis", year_tab: "Rok", week_agenda_tab: "Agenda", grid_tab: "Tabela", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Codziennie", repeat_radio_week: "Co tydzie", repeat_radio_month: "Co miesic", repeat_radio_year: "Co rok", repeat_radio_day_type: "Kadego", repeat_text_day_count: "dnia", repeat_radio_day_type2: "Kadego dnia roboczego", repeat_week: " Powtarzaj kadego", repeat_text_week_count: "tygodnia w dni:", repeat_radio_month_type: "Powtrz", repeat_radio_month_start: "W", repeat_text_month_day: "dnia kadego", repeat_text_month_count: "miesica", repeat_text_month_count2_before: "kadego", repeat_text_month_count2_after: "miesica", repeat_year_label: "W", select_year_day2: "miesica", repeat_text_year_day: "dnia miesica", select_year_month: "", repeat_radio_end: "Bez daty kocowej", repeat_text_occurrences_count: "wystpieniu/ach", repeat_radio_end3: "Zakocz w", repeat_radio_end2: "Po", repeat_never: "Nigdy", repeat_daily: "Codziennie", repeat_workdays: "Każdy dzień roboczy", repeat_weekly: "Co tydzień", repeat_monthly: "Co miesiąc", repeat_yearly: "Co rok", repeat_custom: "Niestandardowy", repeat_freq_day: "Dzień", repeat_freq_week: "Tydzień", repeat_freq_month: "Miesiąc", repeat_freq_year: "Rok", repeat_on_date: "W dniu", repeat_ends: "Kończy się", month_for_recurring: ["Stycznia", "Lutego", "Marca", "Kwietnia", "Maja", "Czerwca", "Lipca", "Sierpnia", "Wrzenia", "Padziernka", "Listopada", "Grudnia"], day_for_recurring: ["Niedziela", "Poniedziaek", "Wtorek", "roda", "Czwartek", "Pitek", "Sobota"] } }, pt: { date: { month_full: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"], month_short: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"], day_full: ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"], day_short: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"] }, labels: { dhx_cal_today_button: "Hoje", day_tab: "Dia", week_tab: "Semana", month_tab: "Mês", new_event: "Novo evento", icon_save: "Salvar", icon_cancel: "Cancelar", icon_details: "Detalhes", icon_edit: "Editar", icon_delete: "Deletar", confirm_closing: "", confirm_deleting: "Tem certeza que deseja excluir?", section_description: "Descrição", section_time: "Período de tempo", full_day: "Dia inteiro", confirm_recurring: "Deseja editar todos esses eventos repetidos?", section_recurring: "Repetir evento", button_recurring: "Desabilitar", button_recurring_open: "Habilitar", button_edit_series: "Editar a série", button_edit_occurrence: "Editar uma cópia", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Dia", date: "Data", description: "Descrição", year_tab: "Ano", week_agenda_tab: "Dia", grid_tab: "Grade", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Diário", repeat_radio_week: "Semanal", repeat_radio_month: "Mensal", repeat_radio_year: "Anual", repeat_radio_day_type: "Cada", repeat_text_day_count: "dia(s)", repeat_radio_day_type2: "Cada trabalho diário", repeat_week: " Repita cada", repeat_text_week_count: "semana:", repeat_radio_month_type: "Repetir", repeat_radio_month_start: "Em", repeat_text_month_day: "todo dia", repeat_text_month_count: "mês", repeat_text_month_count2_before: "todo", repeat_text_month_count2_after: "mês", repeat_year_label: "Em", select_year_day2: "of", repeat_text_year_day: "dia", select_year_month: "mês", repeat_radio_end: "Sem data final", repeat_text_occurrences_count: "ocorrências", repeat_radio_end3: "Fim", repeat_radio_end2: "Depois", repeat_never: "Nunca", repeat_daily: "Todos os dias", repeat_workdays: "Todos os dias úteis", repeat_weekly: "Toda semana", repeat_monthly: "Todo mês", repeat_yearly: "Todo ano", repeat_custom: "Personalizado", repeat_freq_day: "Dia", repeat_freq_week: "Semana", repeat_freq_month: "Mês", repeat_freq_year: "Ano", repeat_on_date: "Na data", repeat_ends: "Termina", month_for_recurring: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"], day_for_recurring: ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"] } }, ro: { date: { month_full: ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "November", "December"], month_short: ["Ian", "Feb", "Mar", "Apr", "Mai", "Iun", "Iul", "Aug", "Sep", "Oct", "Nov", "Dec"], day_full: ["Duminica", "Luni", "Marti", "Miercuri", "Joi", "Vineri", "Sambata"], day_short: ["Du", "Lu", "Ma", "Mi", "Jo", "Vi", "Sa"] }, labels: { dhx_cal_today_button: "Astazi", day_tab: "Zi", week_tab: "Saptamana", month_tab: "Luna", new_event: "Eveniment nou", icon_save: "Salveaza", icon_cancel: "Anuleaza", icon_details: "Detalii", icon_edit: "Editeaza", icon_delete: "Sterge", confirm_closing: "Schimbarile nu vor fi salvate, esti sigur?", confirm_deleting: "Evenimentul va fi sters permanent, esti sigur?", section_description: "Descriere", section_time: "Interval", full_day: "Toata ziua", confirm_recurring: "Vrei sa editezi toata seria de evenimente repetate?", section_recurring: "Repetare", button_recurring: "Dezactivata", button_recurring_open: "Activata", button_edit_series: "Editeaza serie", button_edit_occurrence: "Editeaza doar intrare", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Agenda", date: "Data", description: "Descriere", year_tab: "An", week_agenda_tab: "Agenda", grid_tab: "Lista", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Zilnic", repeat_radio_week: "Saptamanal", repeat_radio_month: "Lunar", repeat_radio_year: "Anual", repeat_radio_day_type: "La fiecare", repeat_text_day_count: "zi(le)", repeat_radio_day_type2: "Fiecare zi lucratoare", repeat_week: " Repeta la fiecare", repeat_text_week_count: "saptamana in urmatoarele zile:", repeat_radio_month_type: "Repeta in", repeat_radio_month_start: "In a", repeat_text_month_day: "zi la fiecare", repeat_text_month_count: "luni", repeat_text_month_count2_before: "la fiecare", repeat_text_month_count2_after: "luni", repeat_year_label: "In", select_year_day2: "a lunii", repeat_text_year_day: "zi a lunii", select_year_month: "", repeat_radio_end: "Fara data de sfarsit", repeat_text_occurrences_count: "evenimente", repeat_radio_end3: "La data", repeat_radio_end2: "Dupa", repeat_never: "Niciodată", repeat_daily: "În fiecare zi", repeat_workdays: "În fiecare zi lucrătoare", repeat_weekly: "În fiecare săptămână", repeat_monthly: "În fiecare lună", repeat_yearly: "În fiecare an", repeat_custom: "Personalizat", repeat_freq_day: "Zi", repeat_freq_week: "Săptămână", repeat_freq_month: "Lună", repeat_freq_year: "An", repeat_on_date: "La data", repeat_ends: "Se termină", month_for_recurring: ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"], day_for_recurring: ["Duminica", "Luni", "Marti", "Miercuri", "Joi", "Vineri", "Sambata"] } }, ru: { date: { month_full: ["Январь", "Февраль", "Март", "Апрель", "Maй", "Июнь", "Июль", "Август", "Сентябрь", "Oктябрь", "Ноябрь", "Декабрь"], month_short: ["Янв", "Фев", "Maр", "Aпр", "Maй", "Июн", "Июл", "Aвг", "Сен", "Окт", "Ноя", "Дек"], day_full: ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"], day_short: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"] }, labels: { dhx_cal_today_button: "Сегодня", day_tab: "День", week_tab: "Неделя", month_tab: "Месяц", new_event: "Новое событие", icon_save: "Сохранить", icon_cancel: "Отменить", icon_details: "Детали", icon_edit: "Изменить", icon_delete: "Удалить", confirm_closing: "", confirm_deleting: "Событие будет удалено безвозвратно, продолжить?", section_description: "Описание", section_time: "Период времени", full_day: "Весь день", confirm_recurring: "Вы хотите изменить всю серию повторяющихся событий?", section_recurring: "Повторение", button_recurring: "Отключено", button_recurring_open: "Включено", button_edit_series: "Редактировать серию", button_edit_occurrence: "Редактировать экземпляр", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Список", date: "Дата", description: "Описание", year_tab: "Год", week_agenda_tab: "Список", grid_tab: "Таблица", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "День", repeat_radio_week: "Неделя", repeat_radio_month: "Месяц", repeat_radio_year: "Год", repeat_radio_day_type: "Каждый", repeat_text_day_count: "день", repeat_radio_day_type2: "Каждый рабочий день", repeat_week: " Повторять каждую", repeat_text_week_count: "неделю , в:", repeat_radio_month_type: "Повторять", repeat_radio_month_start: "", repeat_text_month_day: " числа каждый ", repeat_text_month_count: "месяц", repeat_text_month_count2_before: "каждый ", repeat_text_month_count2_after: "месяц", repeat_year_label: "", select_year_day2: "", repeat_text_year_day: "день", select_year_month: "", repeat_radio_end: "Без даты окончания", repeat_text_occurrences_count: "повторений", repeat_radio_end3: "До ", repeat_radio_end2: "", repeat_never: "Никогда", repeat_daily: "Каждый день", repeat_workdays: "Каждый будний день", repeat_weekly: "Каждую неделю", repeat_monthly: "Каждый месяц", repeat_yearly: "Каждый год", repeat_custom: "Настроить", repeat_freq_day: "День", repeat_freq_week: "Неделя", repeat_freq_month: "Месяц", repeat_freq_year: "Год", repeat_on_date: "В дату", repeat_ends: "Заканчивается", month_for_recurring: ["Января", "Февраля", "Марта", "Апреля", "Мая", "Июня", "Июля", "Августа", "Сентября", "Октября", "Ноября", "Декабря"], day_for_recurring: ["Воскресенье", "Понедельник", "Вторник", "Среду", "Четверг", "Пятницу", "Субботу"] } }, si: { date: { month_full: ["Januar", "Februar", "Marec", "April", "Maj", "Junij", "Julij", "Avgust", "September", "Oktober", "November", "December"], month_short: ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"], day_full: ["Nedelja", "Ponedeljek", "Torek", "Sreda", "Četrtek", "Petek", "Sobota"], day_short: ["Ned", "Pon", "Tor", "Sre", "Čet", "Pet", "Sob"] }, labels: { dhx_cal_today_button: "Danes", day_tab: "Dan", week_tab: "Teden", month_tab: "Mesec", new_event: "Nov dogodek", icon_save: "Shrani", icon_cancel: "Prekliči", icon_details: "Podrobnosti", icon_edit: "Uredi", icon_delete: "Izbriši", confirm_closing: "", confirm_deleting: "Dogodek bo izbrisan. Želite nadaljevati?", section_description: "Opis", section_time: "Časovni okvir", full_day: "Ves dan", confirm_recurring: "Želite urediti celoten set ponavljajočih dogodkov?", section_recurring: "Ponovi dogodek", button_recurring: "Onemogočeno", button_recurring_open: "Omogočeno", button_edit_series: "Edit series", button_edit_occurrence: "Edit occurrence", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Zadeva", date: "Datum", description: "Opis", year_tab: "Leto", week_agenda_tab: "Zadeva", grid_tab: "Miza", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Dnevno", repeat_radio_week: "Tedensko", repeat_radio_month: "Mesečno", repeat_radio_year: "Letno", repeat_radio_day_type: "Vsak", repeat_text_day_count: "dan", repeat_radio_day_type2: "Vsak delovni dan", repeat_week: " Ponavljaj vsak", repeat_text_week_count: "teden na naslednje dni:", repeat_radio_month_type: "Ponavljaj", repeat_radio_month_start: "Na", repeat_text_month_day: "dan vsak", repeat_text_month_count: "mesec", repeat_text_month_count2_before: "vsak", repeat_text_month_count2_after: "mesec", repeat_year_label: "Na", select_year_day2: "od", repeat_text_year_day: "dan", select_year_month: "mesec", repeat_radio_end: "Brez končnega datuma", repeat_text_occurrences_count: "pojavitve", repeat_radio_end2: "Po", repeat_radio_end3: "Končaj do", repeat_never: "Nikoli", repeat_daily: "Vsak dan", repeat_workdays: "Vsak delovni dan", repeat_weekly: "Vsak teden", repeat_monthly: "Vsak mesec", repeat_yearly: "Vsako leto", repeat_custom: "Po meri", repeat_freq_day: "Dan", repeat_freq_week: "Teden", repeat_freq_month: "Mesec", repeat_freq_year: "Leto", repeat_on_date: "Na datum", repeat_ends: "Konča se", month_for_recurring: ["Januar", "Februar", "Marec", "April", "Maj", "Junij", "Julij", "Avgust", "September", "Oktober", "November", "December"], day_for_recurring: ["Nedelja", "Ponedeljek", "Torek", "Sreda", "Četrtek", "Petek", "Sobota"] } }, sk: { date: { month_full: ["Január", "Február", "Marec", "Apríl", "Máj", "Jún", "Júl", "August", "September", "Október", "November", "December"], month_short: ["Jan", "Feb", "Mar", "Apr", "Máj", "Jún", "Júl", "Aug", "Sept", "Okt", "Nov", "Dec"], day_full: ["Nedeľa", "Pondelok", "Utorok", "Streda", "Štvrtok", "Piatok", "Sobota"], day_short: ["Ne", "Po", "Ut", "St", "Št", "Pi", "So"] }, labels: { dhx_cal_today_button: "Dnes", day_tab: "Deň", week_tab: "Týždeň", month_tab: "Mesiac", new_event: "Nová udalosť", icon_save: "Uložiť", icon_cancel: "Späť", icon_details: "Detail", icon_edit: "Edituj", icon_delete: "Zmazať", confirm_closing: "Vaše zmeny nebudú uložené. Skutočne?", confirm_deleting: "Udalosť bude natrvalo vymazaná. Skutočne?", section_description: "Poznámky", section_time: "Doba platnosti", confirm_recurring: "Prajete si upraviť celú radu opakovaných udalostí?", section_recurring: "Opakovanie udalosti", button_recurring: "Vypnuté", button_recurring_open: "Zapnuté", button_edit_series: "Upraviť opakovania", button_edit_occurrence: "Upraviť inštancie", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Program", date: "Dátum", description: "Poznámka", year_tab: "Rok", full_day: "Celý deň", week_agenda_tab: "Program", grid_tab: "Mriežka", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Denne", repeat_radio_week: "Týždenne", repeat_radio_month: "Mesaène", repeat_radio_year: "Roène", repeat_radio_day_type: "Každý", repeat_text_day_count: "deò", repeat_radio_day_type2: "Každý prac. deò", repeat_week: "Opakova každý", repeat_text_week_count: "týždeò v dòoch:", repeat_radio_month_type: "Opakova", repeat_radio_month_start: "On", repeat_text_month_day: "deò každý", repeat_text_month_count: "mesiac", repeat_text_month_count2_before: "každý", repeat_text_month_count2_after: "mesiac", repeat_year_label: "On", select_year_day2: "poèas", repeat_text_year_day: "deò", select_year_month: "mesiac", repeat_radio_end: "Bez dátumu ukonèenia", repeat_text_occurrences_count: "udalostiach", repeat_radio_end3: "Ukonèi", repeat_radio_end2: "Po", repeat_never: "Nikdy", repeat_daily: "Každý deň", repeat_workdays: "Každý pracovný deň", repeat_weekly: "Každý týždeň", repeat_monthly: "Každý mesiac", repeat_yearly: "Každý rok", repeat_custom: "Vlastné", repeat_freq_day: "Deň", repeat_freq_week: "Týždeň", repeat_freq_month: "Mesiac", repeat_freq_year: "Rok", repeat_on_date: "Na dátum", repeat_ends: "Koniec", month_for_recurring: ["Január", "Február", "Marec", "Apríl", "Máj", "Jún", "Júl", "August", "September", "Október", "November", "December"], day_for_recurring: ["Nede¾a", "Pondelok", "Utorok", "Streda", "Štvrtok", "Piatok", "Sobota"] } }, sv: { date: { month_full: ["Januari", "Februari", "Mars", "April", "Maj", "Juni", "Juli", "Augusti", "September", "Oktober", "November", "December"], month_short: ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"], day_full: ["Söndag", "Måndag", "Tisdag", "Onsdag", "Torsdag", "Fredag", "Lördag"], day_short: ["Sön", "Mån", "Tis", "Ons", "Tor", "Fre", "Lör"] }, labels: { dhx_cal_today_button: "Idag", day_tab: "Dag", week_tab: "Vecka", month_tab: "Månad", new_event: "Ny händelse", icon_save: "Spara", icon_cancel: "Ångra", icon_details: "Detaljer", icon_edit: "Ändra", icon_delete: "Ta bort", confirm_closing: "", confirm_deleting: "Är du säker på att du vill ta bort händelsen permanent?", section_description: "Beskrivning", section_time: "Tid", full_day: "Hela dagen", confirm_recurring: "Vill du redigera hela serien med repeterande händelser?", section_recurring: "Upprepa händelse", button_recurring: "Inaktiverat", button_recurring_open: "Aktiverat", button_edit_series: "Redigera serien", button_edit_occurrence: "Redigera en kopia", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Dagordning", date: "Datum", description: "Beskrivning", year_tab: "År", week_agenda_tab: "Dagordning", grid_tab: "Galler", drag_to_create: "Dra för att skapa ny", drag_to_move: "Dra för att flytta", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Dagligen", repeat_radio_week: "Veckovis", repeat_radio_month: "Månadsvis", repeat_radio_year: "Årligen", repeat_radio_day_type: "Var", repeat_text_day_count: "dag", repeat_radio_day_type2: "Varje arbetsdag", repeat_week: " Upprepa var", repeat_text_week_count: "vecka dessa dagar:", repeat_radio_month_type: "Upprepa", repeat_radio_month_start: "Den", repeat_text_month_day: "dagen var", repeat_text_month_count: "månad", repeat_text_month_count2_before: "var", repeat_text_month_count2_after: "månad", repeat_year_label: "Den", select_year_day2: "i", repeat_text_year_day: "dag i", select_year_month: "månad", repeat_radio_end: "Inget slutdatum", repeat_text_occurrences_count: "upprepningar", repeat_radio_end3: "Sluta efter", repeat_radio_end2: "Efter", repeat_never: "Aldrig", repeat_daily: "Varje dag", repeat_workdays: "Varje vardag", repeat_weekly: "Varje vecka", repeat_monthly: "Varje månad", repeat_yearly: "Varje år", repeat_custom: "Anpassad", repeat_freq_day: "Dag", repeat_freq_week: "Vecka", repeat_freq_month: "Månad", repeat_freq_year: "År", repeat_on_date: "På datum", repeat_ends: "Slutar", month_for_recurring: ["Januari", "Februari", "Mars", "April", "Maj", "Juni", "Juli", "Augusti", "September", "Oktober", "November", "December"], day_for_recurring: ["Söndag", "Måndag", "Tisdag", "Onsdag", "Torsdag", "Fredag", "Lördag"] } }, tr: { date: { month_full: ["Ocak", "Þubat", "Mart", "Nisan", "Mayýs", "Haziran", "Temmuz", "Aðustos", "Eylül", "Ekim", "Kasým", "Aralýk"], month_short: ["Oca", "Þub", "Mar", "Nis", "May", "Haz", "Tem", "Aðu", "Eyl", "Eki", "Kas", "Ara"], day_full: ["Pazar", "Pazartes,", "Salý", "Çarþamba", "Perþembe", "Cuma", "Cumartesi"], day_short: ["Paz", "Pts", "Sal", "Çar", "Per", "Cum", "Cts"] }, labels: { dhx_cal_today_button: "Bugün", day_tab: "Gün", week_tab: "Hafta", month_tab: "Ay", new_event: "Uygun", icon_save: "Kaydet", icon_cancel: "Ýptal", icon_details: "Detaylar", icon_edit: "Düzenle", icon_delete: "Sil", confirm_closing: "", confirm_deleting: "Etkinlik silinecek, devam?", section_description: "Açýklama", section_time: "Zaman aralýðý", full_day: "Tam gün", confirm_recurring: "Tüm tekrar eden etkinlikler silinecek, devam?", section_recurring: "Etkinliði tekrarla", button_recurring: "Pasif", button_recurring_open: "Aktif", button_edit_series: "Dizi düzenleme", button_edit_occurrence: "Bir kopyasını düzenleyin", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Ajanda", date: "Tarih", description: "Açýklama", year_tab: "Yýl", week_agenda_tab: "Ajanda", grid_tab: "Izgara", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "Günlük", repeat_radio_week: "Haftalık", repeat_radio_month: "Aylık", repeat_radio_year: "Yıllık", repeat_radio_day_type: "Her", repeat_text_day_count: "gün", repeat_radio_day_type2: "Her iş günü", repeat_week: " Tekrar her", repeat_text_week_count: "hafta şu günlerde:", repeat_radio_month_type: "Tekrar et", repeat_radio_month_start: "Tarihinde", repeat_text_month_day: "gün her", repeat_text_month_count: "ay", repeat_text_month_count2_before: "her", repeat_text_month_count2_after: "ay", repeat_year_label: "Tarihinde", select_year_day2: "ayın", repeat_text_year_day: "günü", select_year_month: "ay", repeat_radio_end: "Bitiş tarihi yok", repeat_text_occurrences_count: "olay", repeat_radio_end2: "Sonra", repeat_radio_end3: "Tarihinde bitir", repeat_never: "Asla", repeat_daily: "Her gün", repeat_workdays: "Her iş günü", repeat_weekly: "Her hafta", repeat_monthly: "Her ay", repeat_yearly: "Her yıl", repeat_custom: "Özel", repeat_freq_day: "Gün", repeat_freq_week: "Hafta", repeat_freq_month: "Ay", repeat_freq_year: "Yıl", repeat_on_date: "Tarihinde", repeat_ends: "Biter", month_for_recurring: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], day_for_recurring: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"] } }, ua: { date: { month_full: ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"], month_short: ["Січ", "Лют", "Бер", "Кві", "Тра", "Чер", "Лип", "Сер", "Вер", "Жов", "Лис", "Гру"], day_full: ["Неділя", "Понеділок", "Вівторок", "Середа", "Четвер", "П'ятниця", "Субота"], day_short: ["Нед", "Пон", "Вів", "Сер", "Чет", "Птн", "Суб"] }, labels: { dhx_cal_today_button: "Сьогодні", day_tab: "День", week_tab: "Тиждень", month_tab: "Місяць", new_event: "Нова подія", icon_save: "Зберегти", icon_cancel: "Відміна", icon_details: "Деталі", icon_edit: "Редагувати", icon_delete: "Вилучити", confirm_closing: "", confirm_deleting: "Подія вилучиться назавжди. Ви впевнені?", section_description: "Опис", section_time: "Часовий проміжок", full_day: "Весь день", confirm_recurring: "Хочете редагувати весь перелік повторюваних подій?", section_recurring: "Повторювана подія", button_recurring: "Відключено", button_recurring_open: "Включено", button_edit_series: "Редагувати серію", button_edit_occurrence: "Редагувати примірник", button_edit_occurrence_and_following: "This and following events", agenda_tab: "Перелік", date: "Дата", description: "Опис", year_tab: "Рік", week_agenda_tab: "Перелік", grid_tab: "Таблиця", drag_to_create: "Drag to create", drag_to_move: "Drag to move", message_ok: "OK", message_cancel: "Cancel", next: "Next", prev: "Previous", year: "Year", month: "Month", day: "Day", hour: "Hour", minute: "Minute", repeat_radio_day: "День", repeat_radio_week: "Тиждень", repeat_radio_month: "Місяць", repeat_radio_year: "Рік", repeat_radio_day_type: "Кожний", repeat_text_day_count: "день", repeat_radio_day_type2: "Кожний робочий день", repeat_week: " Повторювати кожен", repeat_text_week_count: "тиждень , по:", repeat_radio_month_type: "Повторювати", repeat_radio_month_start: "", repeat_text_month_day: " числа кожний ", repeat_text_month_count: "місяць", repeat_text_month_count2_before: "кожен ", repeat_text_month_count2_after: "місяць", repeat_year_label: "", select_year_day2: "", repeat_text_year_day: "день", select_year_month: "", repeat_radio_end: "Без дати закінчення", repeat_text_occurrences_count: "повторень", repeat_radio_end3: "До ", repeat_radio_end2: "", repeat_never: "Ніколи", repeat_daily: "Щодня", repeat_workdays: "Щодня в робочі дні", repeat_weekly: "Щотижня", repeat_monthly: "Щомісяця", repeat_yearly: "Щороку", repeat_custom: "Налаштоване", repeat_freq_day: "День", repeat_freq_week: "Тиждень", repeat_freq_month: "Місяць", repeat_freq_year: "Рік", repeat_on_date: "На дату", repeat_ends: "Закінчується", month_for_recurring: ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"], day_for_recurring: ["Неділям", "Понеділкам", "Вівторкам", "Середам", "Четвергам", "П'ятницям", "Суботам"] } } }, Symbol.toStringTag, { value: "Module" }));
class Ba {
  constructor(i, t, a = {}) {
    this.state = { date: /* @__PURE__ */ new Date(), modes: ["days", "months", "years"], currentRange: [], eventDates: [], filterDays: null, currentModeIndex: 0, ...a }, this.container = null, this.element = null, this.onStateChangeHandlers = [], this.scheduler = i, this._domEvents = i._createDomEventScope(), this.state = this.getState(), it(this), t && (this.container = t, this.render(this.container)), this.onStateChange((o, r) => {
      this.callEvent("onStateChange", [r, o]);
    });
  }
  getState() {
    return { ...this.state, mode: this.state.modes[this.state.currentModeIndex] };
  }
  setState(i) {
    const t = { ...this.state };
    i.mode && (i.currentModeIndex = this.state.modes.indexOf(i.mode)), this.state = { ...this.state, ...i }, this._notifyStateChange(t, this.state), this.container && this.render(this.container);
  }
  onStateChange(i) {
    return this.onStateChangeHandlers.push(i), () => {
      const t = this.onStateChangeHandlers.indexOf(i);
      t !== -1 && this.onStateChangeHandlers.splice(t, 1);
    };
  }
  _notifyStateChange(i, t) {
    this.onStateChangeHandlers.forEach((a) => a(i, t));
  }
  _adjustDate(i) {
    const { mode: t, date: a } = this.getState(), o = new Date(a);
    t === "days" ? o.setMonth(a.getMonth() + i) : t === "months" ? o.setFullYear(a.getFullYear() + i) : o.setFullYear(a.getFullYear() + 10 * i), this.setState({ date: o });
  }
  _toggleMode() {
    const i = (this.state.currentModeIndex + 1) % this.state.modes.length;
    this.setState({ currentModeIndex: i });
  }
  _renderCalendarHeader(i) {
    const { mode: t, date: a } = this.getState(), o = document.createElement("div");
    o.classList.add("dhx_cal_datepicker_header");
    const r = document.createElement("button");
    r.classList.add("dhx_cal_datepicker_arrow", "scheduler_icon", "arrow_left"), o.appendChild(r);
    const s = document.createElement("div");
    if (s.classList.add("dhx_cal_datepicker_title"), t === "days")
      s.innerText = a.toLocaleString("default", { month: "long" }) + " " + a.getFullYear();
    else if (t === "months")
      s.innerText = a.getFullYear();
    else {
      const n = 10 * Math.floor(a.getFullYear() / 10);
      s.innerText = `${n} - ${n + 9}`;
    }
    this._domEvents.attach(s, "click", this._toggleMode.bind(this)), o.appendChild(s);
    const _ = document.createElement("button");
    _.classList.add("dhx_cal_datepicker_arrow", "scheduler_icon", "arrow_right"), o.appendChild(_), i.appendChild(o), this._domEvents.attach(r, "click", this._adjustDate.bind(this, -1)), this._domEvents.attach(_, "click", this._adjustDate.bind(this, 1));
  }
  render(i) {
    this._domEvents.detachAll(), this.container = i || this.container, this.container.innerHTML = "", this.element || (this.element = document.createElement("div"), this.element.classList.add("dhx_cal_datepicker")), this.element.innerHTML = "", this.container.appendChild(this.element), this._renderCalendarHeader(this.element);
    const t = document.createElement("div");
    t.classList.add("dhx_cal_datepicker_data"), this.element.appendChild(t);
    const { mode: a } = this.getState();
    a === "days" ? this._renderDayGrid(t) : a === "months" ? this._renderMonthGrid(t) : this._renderYearGrid(t);
  }
  _renderDayGridHeader(i) {
    const { date: t, filterDays: a } = this.getState(), o = this.scheduler;
    let r = o.date.week_start(new Date(t));
    const s = o.date.add(o.date.week_start(new Date(t)), 1, "week");
    i.classList.add("dhx_cal_datepicker_days");
    const _ = o.date.date_to_str("%D");
    for (; r.valueOf() < s.valueOf(); ) {
      if (!a || !a(r)) {
        const n = _(r), d = document.createElement("div");
        d.setAttribute("data-day", r.getDay()), d.classList.add("dhx_cal_datepicker_dayname"), d.innerText = n, i.appendChild(d);
      }
      r = o.date.add(r, 1, "day");
    }
  }
  _weeksBetween(i, t) {
    const a = this.scheduler;
    let o = 0, r = new Date(i);
    for (; r.valueOf() < t.valueOf(); )
      o += 1, r = a.date.week_start(a.date.add(r, 1, "week"));
    return o;
  }
  _renderDayGrid(i) {
    const { date: t, currentRange: a, eventDates: o, minWeeks: r, filterDays: s } = this.getState();
    let _ = a[0], n = a[1];
    const d = o.reduce((D, k) => (D[this.scheduler.date.day_start(new Date(k)).valueOf()] = !0, D), {}), l = document.createElement("div");
    this._renderDayGridHeader(l);
    const u = l.children.length;
    i.appendChild(l), u !== 7 && i.style.setProperty("--dhx-scheduler-week-length", u);
    const g = this.scheduler, x = g.date.week_start(g.date.month_start(new Date(t))), y = g.date.month_start(new Date(t)), h = g.date.add(g.date.month_start(new Date(t)), 1, "month");
    let v = g.date.add(g.date.month_start(new Date(t)), 1, "month");
    const c = g.date.date_part(g._currentDate());
    if (v.getDay() !== 0 && g.config.start_on_monday) {
      const D = (7 - v.getDay()) % 7;
      v = g.date.add(v, D + 1, "day");
    } else
      v = g.date.add(g.date.week_start(v), 1, "week");
    let p = this._weeksBetween(x, v);
    r && p < r && (v = g.date.add(v, r - p, "week"));
    let m = x;
    const b = document.createElement("div");
    for (b.classList.add("dhx_cal_datepicker_days"), this._domEvents.attach(b, "click", (D) => {
      const k = D.target.closest("[data-cell-date]"), S = new Date(k.getAttribute("data-cell-date"));
      this.callEvent("onDateClick", [S, D]);
    }); m.valueOf() < v.valueOf(); ) {
      if (!s || !s(m)) {
        const D = document.createElement("div");
        D.setAttribute("data-cell-date", g.templates.format_date(m)), D.setAttribute("data-day", m.getDay()), D.innerHTML = g.templates.month_day(m), m.valueOf() < y.valueOf() ? D.classList.add("dhx_before") : m.valueOf() >= h.valueOf() && D.classList.add("dhx_after"), m.getDay() !== 0 && m.getDay() !== 6 || D.classList.add("dhx_cal_datepicker_weekend"), m.valueOf() == c.valueOf() && D.classList.add("dhx_now"), _ && n && m.valueOf() >= _.valueOf() && m.valueOf() < n.valueOf() && D.classList.add("dhx_cal_datepicker_current"), d[m.valueOf()] && D.classList.add("dhx_cal_datepicker_event"), D.classList.add("dhx_cal_datepicker_date"), b.appendChild(D);
      }
      m = g.date.add(m, 1, "day");
    }
    i.appendChild(b);
  }
  _renderMonthGrid(i) {
    const { date: t } = this.getState(), a = document.createElement("div");
    a.classList.add("dhx_cal_datepicker_months");
    const o = [];
    for (let n = 0; n < 12; n++)
      o.push(new Date(t.getFullYear(), n, 1));
    const r = this.scheduler.date.date_to_str("%M");
    o.forEach((n) => {
      const d = document.createElement("div");
      d.classList.add("dhx_cal_datepicker_month"), t.getMonth() === n.getMonth() && d.classList.add("dhx_cal_datepicker_current"), d.setAttribute("data-month", n.getMonth()), d.innerHTML = r(n), this._domEvents.attach(d, "click", () => {
        const l = new Date(n);
        this.setState({ date: l, mode: "days" });
      }), a.appendChild(d);
    }), i.appendChild(a);
    const s = document.createElement("div");
    s.classList.add("dhx_cal_datepicker_done");
    const _ = document.createElement("button");
    _.innerText = "Done", _.classList.add("dhx_cal_datepicker_done_btn"), this._domEvents.attach(_, "click", () => {
      this.setState({ mode: "days" });
    }), s.appendChild(_), i.appendChild(s);
  }
  _renderYearGrid(i) {
    const { date: t } = this.getState(), a = 10 * Math.floor(t.getFullYear() / 10), o = document.createElement("div");
    o.classList.add("dhx_cal_datepicker_years");
    for (let _ = a - 1; _ <= a + 10; _++) {
      const n = document.createElement("div");
      n.innerText = _, n.classList.add("dhx_cal_datepicker_year"), n.setAttribute("data-year", _), t.getFullYear() === _ && n.classList.add("dhx_cal_datepicker_current"), this._domEvents.attach(n, "click", () => {
        this.setState({ date: new Date(_, t.getMonth(), 1), mode: "months" });
      }), o.appendChild(n);
    }
    i.appendChild(o);
    const r = document.createElement("div");
    r.classList.add("dhx_cal_datepicker_done");
    const s = document.createElement("button");
    s.innerText = "Done", s.classList.add("dhx_cal_datepicker_done_btn"), this._domEvents.attach(s, "click", () => {
      this.setState({ mode: "months" });
    }), r.appendChild(s), i.appendChild(r);
  }
  destructor() {
    this.onStateChangeHandlers = [], this.element && (this.element.innerHTML = "", this.element.remove()), this._domEvents.detachAll(), this.callEvent("onDestroy", []), this.detachAllEvents(), this.scheduler = null;
  }
}
function Wa(e) {
  const i = { version: "7.2.15" };
  i.$stateProvider = function() {
    const n = {};
    return { getState: function(d) {
      if (n[d])
        return n[d].method();
      {
        const l = {};
        for (const u in n)
          n[u].internal || ve.mixin(l, n[u].method(), !0);
        return l;
      }
    }, registerProvider: function(d, l, u) {
      n[d] = { method: l, internal: u };
    }, unregisterProvider: function(d) {
      delete n[d];
    } };
  }(), i.getState = i.$stateProvider.getState, function(n) {
    var d = { agenda: "https://docs.dhtmlx.com/scheduler/agenda_view.html", grid: "https://docs.dhtmlx.com/scheduler/grid_view.html", map: "https://docs.dhtmlx.com/scheduler/map_view.html", unit: "https://docs.dhtmlx.com/scheduler/units_view.html", timeline: "https://docs.dhtmlx.com/scheduler/timeline_view.html", week_agenda: "https://docs.dhtmlx.com/scheduler/weekagenda_view.html", year: "https://docs.dhtmlx.com/scheduler/year_view.html", anythingElse: "https://docs.dhtmlx.com/scheduler/views.html" }, l = { agenda: "scheduler.plugins({ agenda_view: true })", grid: "scheduler.plugins({ grid_view: true })", map: "scheduler.plugins({ map_view: true })", unit: "scheduler.plugins({ units: true })", timeline: "scheduler.plugins({ timeline: true, treetimeline: true, daytimeline: true})", week_agenda: "scheduler.plugins({ week_agenda: true })", year: "scheduler.plugins({ year_view: true })", limit: "scheduler.plugins({ limit: true })" };
    n._commonErrorMessages = { unknownView: function(u) {
      var g = l[u] ? "You're probably missing " + l[u] + "." : "";
      return "`" + u + "` view is not defined. \nPlease check parameters you pass to `scheduler.init` or `scheduler.setCurrentView` in your code and ensure you've imported appropriate extensions. \nRelated docs: " + (d[u] || d.anythingElse) + `
` + (g ? g + `
` : "");
    }, collapsedContainer: function(u) {
      return `Scheduler container height is set to *100%* but the rendered height is zero and the scheduler is not visible. 
Make sure that the container has some initial height or use different units. For example:
<div id='scheduler_here' class='dhx_cal_container' style='width:100%; height:600px;'> 
`;
    } }, n.createTimelineView = function() {
      throw new Error("scheduler.createTimelineView is not implemented. Be sure to add the required extension: " + l.timeline + `
Related docs: ` + d.timeline);
    }, n.createUnitsView = function() {
      throw new Error("scheduler.createUnitsView is not implemented. Be sure to add the required extension: " + l.unit + `
Related docs: ` + d.unit);
    }, n.createGridView = function() {
      throw new Error("scheduler.createGridView is not implemented. Be sure to add the required extension: " + l.grid + `
Related docs: ` + d.grid);
    }, n.addMarkedTimespan = function() {
      throw new Error(`scheduler.addMarkedTimespan is not implemented. Be sure to add the required extension: scheduler.plugins({ limit: true })
Related docs: https://docs.dhtmlx.com/scheduler/limits.html`);
    }, n.renderCalendar = function() {
      throw new Error(`scheduler.renderCalendar is not implemented. Be sure to add the required extension: scheduler.plugins({ minical: true })
https://docs.dhtmlx.com/scheduler/minicalendar.html`);
    }, n.exportToPNG = function() {
      throw new Error(["scheduler.exportToPNG is not implemented.", "This feature requires an additional module, be sure to check the related doc here https://docs.dhtmlx.com/scheduler/png.html", "Licensing info: https://dhtmlx.com/docs/products/dhtmlxScheduler/export.shtml"].join(`
`));
    }, n.exportToPDF = function() {
      throw new Error(["scheduler.exportToPDF is not implemented.", "This feature requires an additional module, be sure to check the related doc here https://docs.dhtmlx.com/scheduler/pdf.html", "Licensing info: https://dhtmlx.com/docs/products/dhtmlxScheduler/export.shtml"].join(`
`));
    };
  }(i), Ta(i), function(n) {
    it(n), Ea(n), n._detachDomEvent = function(h, v, c) {
      h.removeEventListener ? h.removeEventListener(v, c, !1) : h.detachEvent && h.detachEvent("on" + v, c);
    }, n._init_once = function() {
      Da(n), n._init_once = function() {
      };
    };
    const d = { render: function(h) {
      return n._init_nav_bar(h);
    } }, l = { render: function(h) {
      const v = document.createElement("div");
      return v.className = "dhx_cal_header", v;
    } }, u = { render: function(h) {
      const v = document.createElement("div");
      return v.className = "dhx_cal_data", v;
    } };
    function g(h) {
      return !!(h.querySelector(".dhx_cal_header") && h.querySelector(".dhx_cal_data") && h.querySelector(".dhx_cal_navline"));
    }
    n._getInitialState = function(h) {
      return { date: h.date || this._currentDate(), mode: h.mode || "week" };
    }, n.init = function(h, v, c) {
      if (this.$destroyed)
        return;
      if (this._obj = typeof h == "string" ? document.getElementById(h) : h, this.$container = this._obj, this.$root = this._obj, this._obj && this.unset_actions(), !this.$container.offsetHeight && this.$container.offsetWidth && this.$container.style.height === "100%" && window.console.error(n._commonErrorMessages.collapsedContainer(), this.$container), this.config.wai_aria_attributes && this.config.wai_aria_application_role && this.$container.setAttribute("role", "application"), this.config.header || g(this.$container) || (this.config.header = function(D) {
        const k = ["day", "week", "month"];
        if (D.matrix)
          for (const S in D.matrix)
            k.push(S);
        if (D._props)
          for (const S in D._props)
            k.push(S);
        if (D._grid && D._grid.names)
          for (const S in D._grid.names)
            k.push(S);
        return ["map", "agenda", "week_agenda", "year"].forEach(function(S) {
          D[S + "_view"] && k.push(S);
        }), k.concat(["date"]).concat(["prev", "today", "next"]);
      }(this), window.console.log(["Required DOM elements are missing from the scheduler container and **scheduler.config.header** is not specified.", "Using a default header configuration: ", "scheduler.config.header = " + JSON.stringify(this.config.header, null, 2), "Check this article for the details: https://docs.dhtmlx.com/scheduler/initialization.html"].join(`
`))), this.config.header)
        this.$container.innerHTML = "", this.$container.classList.add("dhx_cal_container"), this.config.header.height && (this.xy.nav_height = this.config.header.height), this.$container.appendChild(d.render(this.config.header)), this.$container.appendChild(l.render()), this.$container.appendChild(u.render());
      else if (!g(this.$container))
        throw new Error(["Required DOM elements are missing from the scheduler container.", "Be sure to either specify them manually in the markup: https://docs.dhtmlx.com/scheduler/initialization.html#initializingschedulerviamarkup", "Or to use **scheduler.config.header** setting so they could be created automatically: https://docs.dhtmlx.com/scheduler/initialization.html#initializingschedulerviaheaderconfig"].join(`
`));
      this.config.rtl && (this.$container.className += " dhx_cal_container_rtl"), this._skin_init && n._skin_init(), n.date.init(), this._scroll = !0, this._els = [], this.get_elements(), this.init_templates(), this.set_actions(), this._init_once(), this._init_touch_events(), this.set_sizes();
      const p = n._getInitialState({ date: v, mode: c }), m = p.date, b = p.mode;
      n.callEvent("onSchedulerReady", []), n.$initialized = !0, this.setCurrentView(m, b);
    }, n.xy = { min_event_height: 20, bar_height: 24, scale_width: 50, scroll_width: 18, scale_height: 20, month_scale_height: 20, menu_width: 25, margin_top: 0, margin_left: 0, editor_width: 140, month_head_height: 22, event_header_height: 14 }, n.keys = { edit_save: 13, edit_cancel: 27 }, n.bind = function(h, v) {
      return h.bind ? h.bind(v) : function() {
        return h.apply(v, arguments);
      };
    }, n.set_sizes = function() {
      var h = this._x = this._obj.clientWidth - this.xy.margin_left, v = this._table_view ? 0 : this.xy.scale_width + this.xy.scroll_width, c = this.$container.querySelector(".dhx_cal_scale_placeholder");
      if (n._is_material_skin()) {
        c || ((c = document.createElement("div")).className = "dhx_cal_scale_placeholder", this.$container.insertBefore(c, this._els.dhx_cal_header[0])), c.style.display = "block";
        const m = n.$root.querySelector(".dhx_cal_navline");
        let b = 0;
        m && (b += m.offsetHeight);
        const D = n.$root.querySelector(".dhx_cal_header");
        let k, S, f = 0;
        D && (f += D.offsetHeight), f ? (k = b + 1, S = f) : (k = b - 4, S = 5), this.set_xy(c, h, S, 0, k);
      } else
        c && c.parentNode.removeChild(c);
      this._lightbox && (n.$container.offsetWidth < 1200 || this._setLbPosition(document.querySelector(".dhx_cal_light"))), this._data_width = h - v, this._els.dhx_cal_navline[0].style.width = h + "px";
      const p = this._els.dhx_cal_header[0];
      this.set_xy(p, this._data_width, this.xy.scale_height), p.style.left = "", p.style.right = "", this._table_view ? this.config.rtl ? p.style.right = "-1px" : p.style.left = "-1px" : this.config.rtl ? p.style.right = `${this.xy.scale_width}px` : p.style.left = `${this.xy.scale_width}px`;
    }, n.set_xy = function(h, v, c, p, m) {
      function b(k) {
        let S = k;
        return isNaN(Number(S)) || (S = Math.max(0, S) + "px"), S;
      }
      var D = "left";
      v !== void 0 && (h.style.width = b(v)), c !== void 0 && (h.style.height = b(c)), arguments.length > 3 && (p !== void 0 && (this.config.rtl && (D = "right"), h.style[D] = p + "px"), m !== void 0 && (h.style.top = m + "px"));
    }, n.get_elements = function() {
      const h = this._obj.getElementsByTagName("DIV");
      for (let v = 0; v < h.length; v++) {
        let c = n._getClassName(h[v]);
        const p = h[v].getAttribute("data-tab") || h[v].getAttribute("name") || "";
        c && (c = c.split(" ")[0]), this._els[c] || (this._els[c] = []), this._els[c].push(h[v]);
        let m = n.locale.labels[p + "_tab"] || n.locale.labels[p || c];
        typeof m != "string" && p && !h[v].innerHTML && (m = p.split("_")[0]), m && (this._waiAria.labelAttr(h[v], m), h[v].innerHTML = m);
      }
    };
    const x = n._createDomEventScope();
    function y(h, v) {
      const c = new Date(h), p = (new Date(v).getTime() - c.getTime()) / 864e5;
      return Math.abs(p);
    }
    n.unset_actions = function() {
      x.detachAll();
    }, n.set_actions = function() {
      for (const h in this._els)
        if (this._click[h])
          for (let v = 0; v < this._els[h].length; v++) {
            const c = this._els[h][v], p = this._click[h].bind(c);
            x.attach(c, "click", p);
          }
      x.attach(this._obj, "selectstart", function(h) {
        return h.preventDefault(), !1;
      }), x.attach(this._obj, "mousemove", function(h) {
        n._temp_touch_block || n._on_mouse_move(h);
      }), x.attach(this._obj, "mousedown", function(h) {
        n._ignore_next_click || n._on_mouse_down(h);
      }), x.attach(this._obj, "mouseup", function(h) {
        n._ignore_next_click || n._on_mouse_up(h);
      }), x.attach(this._obj, "dblclick", function(h) {
        n._on_dbl_click(h);
      }), x.attach(this._obj, "contextmenu", function(h) {
        return n.checkEvent("onContextMenu") && h.preventDefault(), n.callEvent("onContextMenu", [n._locate_event(h.target), h]);
      });
    }, n.select = function(h) {
      this._select_id != h && (n._close_not_saved(), this.editStop(!1), this._select_id && this.unselect(), this._select_id = h, this.updateEvent(h), this.callEvent("onEventSelected", [h]));
    }, n.unselect = function(h) {
      if (h && h != this._select_id)
        return;
      const v = this._select_id;
      this._select_id = null, v && this.getEvent(v) && this.updateEvent(v), this.callEvent("onEventUnselected", [v]);
    }, n.$stateProvider.registerProvider("global", (function() {
      return { mode: this._mode, date: new Date(this._date), min_date: new Date(this._min_date), max_date: new Date(this._max_date), editor_id: this._edit_id, lightbox_id: this._lightbox_id, new_event: this._new_event, select_id: this._select_id, expanded: this.expanded, drag_id: this._drag_id, drag_mode: this._drag_mode };
    }).bind(n)), n._click = { dhx_cal_data: function(h) {
      if (n._ignore_next_click)
        return h.preventDefault && h.preventDefault(), h.cancelBubble = !0, n._ignore_next_click = !1, !1;
      const v = n._locate_event(h.target);
      if (v) {
        if (!n.callEvent("onClick", [v, h]) || n.config.readonly)
          return;
      } else
        n.callEvent("onEmptyClick", [n.getActionData(h).date, h]);
      if (v && n.config.select) {
        n.select(v);
        const c = h.target.closest(".dhx_menu_icon"), p = n._getClassName(c);
        p.indexOf("_icon") != -1 && n._click.buttons[p.split(" ")[1].replace("icon_", "")](v);
      } else
        n._close_not_saved(), n.getState().select_id && (/* @__PURE__ */ new Date()).valueOf() - (n._new_event || 0) > 500 && n.unselect();
    }, dhx_cal_prev_button: function() {
      n._click.dhx_cal_next_button(0, -1);
    }, dhx_cal_next_button: function(h, v) {
      let c = 1;
      n.config.rtl && (v = -v, c = -c), n.setCurrentView(n.date.add(n.date[n._mode + "_start"](new Date(n._date)), v || c, n._mode));
    }, dhx_cal_today_button: function() {
      n.callEvent("onBeforeTodayDisplayed", []) && n.setCurrentView(n._currentDate());
    }, dhx_cal_tab: function() {
      const h = this.getAttribute("data-tab"), v = this.getAttribute("name"), c = h || v.substring(0, v.search("_tab"));
      n.setCurrentView(n._date, c);
    }, buttons: { delete: function(h) {
      const v = n.locale.labels.confirm_deleting;
      n._delete_event_confirm({ event: n.getEvent(h), message: v, title: n.locale.labels.title_confirm_deleting, callback: function() {
        n.deleteEvent(h);
      }, config: { ok: n.locale.labels.icon_delete } });
    }, edit: function(h) {
      n.edit(h);
    }, save: function(h) {
      n.editStop(!0);
    }, details: function(h) {
      n.showLightbox(h);
    }, form: function(h) {
      n.showLightbox(h);
    }, cancel: function(h) {
      n.editStop(!1);
    } } }, n._dhtmlx_confirm = function({ message: h, title: v, callback: c, config: p }) {
      if (!h)
        return c();
      p = p || {};
      const m = { ...p, text: h };
      v && (m.title = v), c && (m.callback = function(b) {
        b && c();
      }), n.confirm(m);
    }, n.addEventNow = function(h, v, c) {
      let p = {};
      n._isObject(h) && !n._isDate(h) && (p = h, h = null);
      const m = 6e4 * (this.config.event_duration || this.config.time_step);
      h || (h = p.start_date || Math.round(n._currentDate().valueOf() / m) * m);
      let b = new Date(h);
      if (!v) {
        let S = this.config.first_hour;
        S > b.getHours() && (b.setHours(S), h = b.valueOf()), v = h.valueOf() + m;
      }
      let D = new Date(v);
      b.valueOf() == D.valueOf() && D.setTime(D.valueOf() + m), p.start_date = p.start_date || b, p.end_date = p.end_date || D, p.text = p.text || this.locale.labels.new_event, p.id = this._drag_id = p.id || this.uid(), this._drag_mode = "new-size", this._loading = !0;
      const k = this.addEvent(p);
      return this.callEvent("onEventCreated", [this._drag_id, c]), this._loading = !1, this._drag_event = {}, this._on_mouse_up(c), k;
    }, n._on_dbl_click = function(h, v) {
      if (v = v || h.target, this.config.readonly)
        return;
      const c = n._getClassName(v).split(" ")[0];
      switch (c) {
        case "dhx_scale_bar":
          this.callEvent("onScaleDblClick");
          break;
        case "dhx_scale_holder":
        case "dhx_scale_holder_now":
        case "dhx_month_body":
        case "dhx_wa_day_data":
          if (!n.config.dblclick_create)
            break;
          this.addEventNow(this.getActionData(h).date, null, h);
          break;
        case "dhx_cal_event":
        case "dhx_wa_ev_body":
        case "dhx_agenda_line":
        case "dhx_cal_agenda_event_line":
        case "dhx_grid_event":
        case "dhx_cal_event_line":
        case "dhx_cal_event_clear": {
          const p = this._locate_event(v);
          if (!this.callEvent("onDblClick", [p, h]))
            return;
          this.config.details_on_dblclick || this._table_view || !this.getEvent(p)._timed || !this.config.select ? this.showLightbox(p) : this.edit(p);
          break;
        }
        case "dhx_time_block":
        case "dhx_cal_container":
          return;
        default: {
          const p = this["dblclick_" + c];
          if (p)
            p.call(this, h);
          else if (v.parentNode && v != this)
            return n._on_dbl_click(h, v.parentNode);
          break;
        }
      }
    }, n._get_column_index = function(h) {
      let v = 0;
      if (this._cols) {
        let c = 0, p = 0;
        for (; c + this._cols[p] < h && p < this._cols.length; )
          c += this._cols[p], p++;
        if (v = p + (this._cols[p] ? (h - c) / this._cols[p] : 0), this._ignores && v >= this._cols.length)
          for (; v >= 1 && this._ignores[Math.floor(v)]; )
            v--;
      }
      return v;
    }, n._week_indexes_from_pos = function(h) {
      if (this._cols) {
        const v = this._get_column_index(h.x);
        return h.x = Math.min(this._cols.length - 1, Math.max(0, Math.ceil(v) - 1)), h.y = Math.max(0, Math.ceil(60 * h.y / (this.config.time_step * this.config.hour_size_px)) - 1) + this.config.first_hour * (60 / this.config.time_step), h;
      }
      return h;
    }, n._mouse_coords = function(h) {
      let v;
      const c = document.body, p = document.documentElement;
      v = this.$env.isIE || !h.pageX && !h.pageY ? { x: h.clientX + (c.scrollLeft || p.scrollLeft || 0) - c.clientLeft, y: h.clientY + (c.scrollTop || p.scrollTop || 0) - c.clientTop } : { x: h.pageX, y: h.pageY }, this.config.rtl && this._colsS ? (v.x = this.$container.querySelector(".dhx_cal_data").offsetWidth - v.x, v.x += this.$domHelpers.getAbsoluteLeft(this._obj), this._mode !== "month" && (v.x -= this.xy.scale_width)) : v.x -= this.$domHelpers.getAbsoluteLeft(this._obj) + (this._table_view ? 0 : this.xy.scale_width);
      const m = this.$container.querySelector(".dhx_cal_data");
      v.y -= this.$domHelpers.getAbsoluteTop(m) - this._els.dhx_cal_data[0].scrollTop, v.ev = h;
      const b = this["mouse_" + this._mode];
      if (b)
        v = b.call(this, v);
      else if (this._table_view) {
        const D = this._get_column_index(v.x);
        if (!this._cols || !this._colsS)
          return v;
        let k = 0;
        for (k = 1; k < this._colsS.heights.length && !(this._colsS.heights[k] > v.y); k++)
          ;
        v.y = Math.ceil(24 * (Math.max(0, D) + 7 * Math.max(0, k - 1)) * 60 / this.config.time_step), (n._drag_mode || this._mode == "month") && (v.y = 24 * (Math.max(0, Math.ceil(D) - 1) + 7 * Math.max(0, k - 1)) * 60 / this.config.time_step), this._drag_mode == "move" && n._ignores_detected && n.config.preserve_length && (v._ignores = !0, this._drag_event._event_length || (this._drag_event._event_length = this._get_real_event_length(this._drag_event.start_date, this._drag_event.end_date, { x_step: 1, x_unit: "day" }))), v.x = 0;
      } else
        v = this._week_indexes_from_pos(v);
      return v.timestamp = +/* @__PURE__ */ new Date(), v;
    }, n._close_not_saved = function() {
      if ((/* @__PURE__ */ new Date()).valueOf() - (n._new_event || 0) > 500 && n._edit_id) {
        const h = n.locale.labels.confirm_closing;
        n._dhtmlx_confirm({ message: h, title: n.locale.labels.title_confirm_closing, callback: function() {
          n.editStop(n.config.positive_closing);
        } }), h && (this._drag_id = this._drag_pos = this._drag_mode = null);
      }
    }, n._correct_shift = function(h, v) {
      return h - 6e4 * (new Date(n._min_date).getTimezoneOffset() - new Date(h).getTimezoneOffset()) * (v ? -1 : 1);
    }, n._is_pos_changed = function(h, v) {
      function c(p, m, b) {
        return Math.abs(p - m) > b;
      }
      return !h || !this._drag_pos || !!(this._drag_pos.has_moved || !this._drag_pos.timestamp || v.timestamp - this._drag_pos.timestamp > 100 || c(h.ev.clientX, v.ev.clientX, 5) || c(h.ev.clientY, v.ev.clientY, 5));
    }, n._correct_drag_start_date = function(h) {
      let v;
      n.matrix && (v = n.matrix[n._mode]), v = v || { x_step: 1, x_unit: "day" }, h = new Date(h);
      let c = 1;
      return (v._start_correction || v._end_correction) && (c = 60 * (v.last_hour || 0) - (60 * h.getHours() + h.getMinutes()) || 1), 1 * h + (n._get_fictional_event_length(h, c, v) - c);
    }, n._correct_drag_end_date = function(h, v) {
      let c;
      n.matrix && (c = n.matrix[n._mode]), c = c || { x_step: 1, x_unit: "day" };
      const p = 1 * h + n._get_fictional_event_length(h, v, c);
      return new Date(1 * p - (n._get_fictional_event_length(p, -1, c, -1) + 1));
    }, n._on_mouse_move = function(h) {
      if (this._drag_mode) {
        var v = this._mouse_coords(h);
        if (this._is_pos_changed(this._drag_pos, v)) {
          var c, p;
          if (this._edit_id != this._drag_id && this._close_not_saved(), !this._drag_mode)
            return;
          var m = null;
          if (this._drag_pos && !this._drag_pos.has_moved && ((m = this._drag_pos).has_moved = !0), this._drag_pos = v, this._drag_pos.has_moved = !0, this._drag_mode == "create") {
            if (m && (v = m), this._close_not_saved(), this.unselect(this._select_id), this._loading = !0, c = this._get_date_from_pos(v).valueOf(), !this._drag_start)
              return this.callEvent("onBeforeEventCreated", [h, this._drag_id]) ? (this._loading = !1, void (this._drag_start = c)) : void (this._loading = !1);
            p = c, this._drag_start;
            var b = new Date(this._drag_start), D = new Date(p);
            this._mode != "day" && this._mode != "week" || b.getHours() != D.getHours() || b.getMinutes() != D.getMinutes() || (D = new Date(this._drag_start + 1e3)), this._drag_id = this.uid(), this.addEvent(b, D, this.locale.labels.new_event, this._drag_id, v.fields), this.callEvent("onEventCreated", [this._drag_id, h]), this._loading = !1, this._drag_mode = "new-size";
          }
          var k, S = this.config.time_step, f = this.getEvent(this._drag_id);
          if (n.matrix && (k = n.matrix[n._mode]), k = k || { x_step: 1, x_unit: "day" }, this._drag_mode == "move")
            c = this._min_date.valueOf() + 6e4 * (v.y * this.config.time_step + 24 * v.x * 60), !v.custom && this._table_view && (c += 1e3 * this.date.time_part(f.start_date)), !this._table_view && this._dragEventBody && this._drag_event._move_event_shift === void 0 && (this._drag_event._move_event_shift = c - f.start_date), this._drag_event._move_event_shift && (c -= this._drag_event._move_event_shift), c = this._correct_shift(c), v._ignores && this.config.preserve_length && this._table_view && k ? (c = n._correct_drag_start_date(c), p = n._correct_drag_end_date(c, this._drag_event._event_length)) : p = f.end_date.valueOf() - (f.start_date.valueOf() - c);
          else {
            if (c = f.start_date.valueOf(), p = f.end_date.valueOf(), this._table_view) {
              var w = this._min_date.valueOf() + v.y * this.config.time_step * 6e4 + (v.custom ? 0 : 864e5);
              if (this._mode == "month")
                if (w = this._correct_shift(w, !1), this._drag_from_start) {
                  var E = 864e5;
                  w <= n.date.date_part(new Date(p + E - 1)).valueOf() && (c = w - E);
                } else
                  p = w;
              else if (this.config.preserve_length) {
                if (v.resize_from_start)
                  c = n._correct_drag_start_date(w), k.round_position && k.first_hour && k.last_hour && k.x_unit == "day" && (c = new Date(1 * c + k._start_correction));
                else if (p = n._correct_drag_end_date(w, 0), k.round_position && k.first_hour && k.last_hour && k.x_unit == "day" && (p = n.date.date_part(new Date(p)), p = new Date(1 * p - k._end_correction)), k.round_position && n["ignore_" + n._mode] && k.x_unit == "day") {
                  const U = this["ignore_" + this._mode];
                  let W = n.date.add(new Date(p), -k.x_step, k.x_unit);
                  U(W) && (p = W);
                }
              } else
                v.resize_from_start ? c = w : p = w;
            } else {
              var M = this.date.date_part(new Date(f.end_date.valueOf() - 1)).valueOf(), N = new Date(M), T = this.config.first_hour, C = 60 / S * (this.config.last_hour - T);
              this.config.time_step = 1;
              var A = this._mouse_coords(h);
              this.config.time_step = S;
              var H = v.y * S * 6e4, $ = Math.min(v.y + 1, C) * S * 6e4, O = 6e4 * A.y;
              p = Math.abs(H - O) > Math.abs($ - O) ? M + $ : M + H, p += 6e4 * (new Date(p).getTimezoneOffset() - N.getTimezoneOffset()), this._els.dhx_cal_data[0].style.cursor = "s-resize", this._mode != "week" && this._mode != "day" || (p = this._correct_shift(p));
            }
            if (this._drag_mode == "new-size")
              if (p <= this._drag_start) {
                var z = v.shift || (this._table_view && !v.custom ? 864e5 : 0);
                c = p - (v.shift ? 0 : z), p = this._drag_start + (z || 6e4 * S);
              } else
                c = this._drag_start;
            else
              p <= c && (p = k && k.round_position ? k.x_unit == "hour" || k.x_unit == "minute" ? n.date.add(c, k.x_step, k.x_unit) : n.date.add(n.date.date_part(new Date(c)), 1, k.x_unit) : c + 6e4 * S);
          }
          var P = new Date(p - 1), q = new Date(c);
          if (this._drag_mode == "move" && n.config.limit_drag_out && (+q < +n._min_date || +p > +n._max_date)) {
            if (+f.start_date < +n._min_date || +f.end_date > +n._max_date)
              q = new Date(f.start_date), p = new Date(f.end_date);
            else {
              var V = p - q;
              +q < +n._min_date ? (q = new Date(n._min_date), v._ignores && this.config.preserve_length && this._table_view ? (q = new Date(n._correct_drag_start_date(q)), k._start_correction && (q = new Date(q.valueOf() + k._start_correction)), p = new Date(1 * q + this._get_fictional_event_length(q, this._drag_event._event_length, k))) : p = new Date(+q + V)) : (p = new Date(n._max_date), v._ignores && this.config.preserve_length && this._table_view ? (k._end_correction && (p = new Date(p.valueOf() - k._end_correction)), p = new Date(1 * p - this._get_fictional_event_length(p, 0, k, !0)), q = new Date(1 * p - this._get_fictional_event_length(p, this._drag_event._event_length, k, !0)), this._ignores_detected && (q = n.date.add(q, k.x_step, k.x_unit), p = new Date(1 * p - this._get_fictional_event_length(p, 0, k, !0)), p = n.date.add(p, k.x_step, k.x_unit))) : q = new Date(+p - V));
            }
            P = new Date(p - 1);
          }
          if (!this._table_view && this._dragEventBody && !n.config.all_timed && (!n._get_section_view() && v.x != this._get_event_sday({ start_date: new Date(c), end_date: new Date(c) }) || new Date(c).getHours() < this.config.first_hour) && (V = p - q, this._drag_mode == "move" && (E = this._min_date.valueOf() + 24 * v.x * 60 * 6e4, (q = new Date(E)).setHours(this.config.first_hour), +q <= +f.start_date ? p = new Date(+q + V) : q = new Date(+p - V))), this._table_view || n.config.all_timed || !(!n.getView() && v.x != this._get_event_sday({ start_date: new Date(p), end_date: new Date(p) }) || new Date(p).getHours() >= this.config.last_hour) || (V = p - q, E = this._min_date.valueOf() + 24 * v.x * 60 * 6e4, (p = n.date.date_part(new Date(E))).setHours(this.config.last_hour), P = new Date(p - 1), this._drag_mode == "move" && (+q <= +f.start_date ? p = new Date(+q + V) : q = new Date(+p - V))), !this._table_view && n.config.all_timed) {
            let U = this._min_date.valueOf() + 24 * v.x * 60 * 6e4;
            new Date(n._drag_start).getDay() != new Date(U) && (U = new Date(n._drag_start));
            let W = new Date(U).setHours(this.config.last_hour);
            n._drag_start && this._drag_mode == "new-size" && W < new Date(p) && ((p = n.date.date_part(new Date(U))).setHours(this.config.last_hour), P = new Date(p - 1));
          }
          if (this._table_view && n["ignore_" + this._mode] && (this._drag_mode == "resize" || this._drag_mode == "new-size") && +p > +n._max_date) {
            p = new Date(n._max_date);
            const U = this["ignore_" + this._mode];
            for (; U(p); )
              p = n.date.add(p, -k.x_step, k.x_unit);
            p = n.date.add(p, k.x_step, k.x_unit);
          }
          if (this._table_view || P.getDate() == q.getDate() && P.getHours() < this.config.last_hour || n._allow_dnd)
            if (f.start_date = q, f.end_date = new Date(p), this.config.update_render) {
              var F = n._els.dhx_cal_data[0].scrollTop;
              this.update_view(), n._els.dhx_cal_data[0].scrollTop = F;
            } else
              this.updateEvent(this._drag_id);
          this._table_view && this.for_rendered(this._drag_id, function(U) {
            U.className += " dhx_in_move dhx_cal_event_drag";
          }), this.callEvent("onEventDrag", [this._drag_id, this._drag_mode, h]);
        }
      } else if (n.checkEvent("onMouseMove")) {
        var B = this._locate_event(h.target || h.srcElement);
        this.callEvent("onMouseMove", [B, h]);
      }
    }, n._on_mouse_down = function(h, v) {
      if (h.button != 2 && !this.config.readonly && !this._drag_mode) {
        v = v || h.target || h.srcElement;
        var c = n._getClassName(v).split(" ")[0];
        switch (this.config.drag_event_body && c == "dhx_body" && v.parentNode && v.parentNode.className.indexOf("dhx_cal_select_menu") === -1 && (c = "dhx_event_move", this._dragEventBody = !0), c) {
          case "dhx_cal_event_line":
          case "dhx_cal_event_clear":
            this._table_view && (this._drag_mode = "move");
            break;
          case "dhx_event_move":
          case "dhx_wa_ev_body":
            this._drag_mode = "move";
            break;
          case "dhx_event_resize":
            this._drag_mode = "resize", n._getClassName(v).indexOf("dhx_event_resize_end") < 0 ? n._drag_from_start = !0 : n._drag_from_start = !1;
            break;
          case "dhx_scale_holder":
          case "dhx_scale_holder_now":
          case "dhx_month_body":
          case "dhx_matrix_cell":
          case "dhx_marked_timespan":
            this._drag_mode = "create";
            break;
          case "":
            if (v.parentNode)
              return n._on_mouse_down(h, v.parentNode);
            break;
          default:
            if ((!n.checkEvent("onMouseDown") || n.callEvent("onMouseDown", [c, h])) && v.parentNode && v != this && c != "dhx_body")
              return n._on_mouse_down(h, v.parentNode);
            this._drag_mode = null, this._drag_id = null;
        }
        if (this._drag_mode) {
          var p = this._locate_event(v);
          if (this.config["drag_" + this._drag_mode] && this.callEvent("onBeforeDrag", [p, this._drag_mode, h])) {
            if (this._drag_id = p, (this._edit_id != this._drag_id || this._edit_id && this._drag_mode == "create") && this._close_not_saved(), !this._drag_mode)
              return;
            this._drag_event = n._lame_clone(this.getEvent(this._drag_id) || {}), this._drag_pos = this._mouse_coords(h);
          } else
            this._drag_mode = this._drag_id = 0;
        }
        this._drag_start = null;
      }
    }, n._get_private_properties = function(h) {
      var v = {};
      for (var c in h)
        c.indexOf("_") === 0 && (v[c] = !0);
      return v;
    }, n._clear_temporary_properties = function(h, v) {
      var c = this._get_private_properties(h), p = this._get_private_properties(v);
      for (var m in p)
        c[m] || delete v[m];
    }, n._on_mouse_up = function(h) {
      if (!h || h.button != 2 || !this._mobile) {
        if (this._drag_mode && this._drag_id) {
          this._els.dhx_cal_data[0].style.cursor = "default";
          var v = this._drag_id, c = this._drag_mode, p = !this._drag_pos || this._drag_pos.has_moved;
          delete this._drag_event._move_event_shift;
          var m = this.getEvent(this._drag_id);
          if (p && (this._drag_event._dhx_changed || !this._drag_event.start_date || m.start_date.valueOf() != this._drag_event.start_date.valueOf() || m.end_date.valueOf() != this._drag_event.end_date.valueOf())) {
            var b = this._drag_mode == "new-size";
            if (this.callEvent("onBeforeEventChanged", [m, h, b, this._drag_event]))
              if (this._drag_id = this._drag_mode = null, b && this.config.edit_on_create) {
                if (this.unselect(), this._new_event = /* @__PURE__ */ new Date(), m.$new = !0, this._table_view || this.config.details_on_create || !this.config.select || !this.isOneDayEvent(this.getEvent(v)))
                  return n.callEvent("onDragEnd", [v, c, h]), this.showLightbox(v);
                this._drag_pos = !0, this._select_id = this._edit_id = v;
              } else
                this._new_event || this.callEvent(b ? "onEventAdded" : "onEventChanged", [v, this.getEvent(v)]);
            else
              b ? this.deleteEvent(m.id, !0) : (this._drag_event._dhx_changed = !1, this._clear_temporary_properties(m, this._drag_event), n._lame_copy(m, this._drag_event), this.updateEvent(m.id));
          }
          this._drag_pos && (this._drag_pos.has_moved || this._drag_pos === !0) && (this._drag_id = this._drag_mode = null, this.render_view_data()), n.callEvent("onDragEnd", [v, c, h]);
        }
        this._drag_id = null, this._drag_mode = null, this._drag_pos = null, this._drag_event = null, this._drag_from_start = null;
      }
    }, n._trigger_dyn_loading = function() {
      return !(!this._load_mode || !this._load() || (this._render_wait = !0, 0));
    }, n.update_view = function() {
      this._reset_ignores(), this._update_nav_bar(this.config.header, this.$container.querySelector(".dhx_cal_navline"));
      var h = this[this._mode + "_view"];
      if (h ? h.call(this, !0) : this._reset_scale(), this._trigger_dyn_loading())
        return !0;
      this.render_view_data();
    }, n.isViewExists = function(h) {
      return !!(n[h + "_view"] || n.date[h + "_start"] && n.templates[h + "_date"] && n.templates[h + "_scale_date"]);
    }, n._set_aria_buttons_attrs = function() {
      for (var h = ["dhx_cal_next_button", "dhx_cal_prev_button", "dhx_cal_tab", "dhx_cal_today_button"], v = 0; v < h.length; v++)
        for (var c = this._els[h[v]], p = 0; c && p < c.length; p++) {
          var m = c[p].getAttribute("data-tab") || c[p].getAttribute("name"), b = this.locale.labels[h[v]];
          m && (b = this.locale.labels[m + "_tab"] || this.locale.labels[m] || b), h[v] == "dhx_cal_next_button" ? b = this.locale.labels.next : h[v] == "dhx_cal_prev_button" && (b = this.locale.labels.prev), this._waiAria.headerButtonsAttributes(c[p], b || "");
        }
    }, n.updateView = function(h, v) {
      if (!this.$container)
        throw new Error(`The scheduler is not initialized. 
 **scheduler.updateView** or **scheduler.setCurrentView** can be called only after **scheduler.init**`);
      h = h || this._date, v = v || this._mode;
      var c = "dhx_cal_data";
      this.locale.labels.icon_form || (this.locale.labels.icon_form = this.locale.labels.icon_edit);
      var p = this._obj, m = "dhx_scheduler_" + this._mode, b = "dhx_scheduler_" + v;
      p.classList.remove(m), p.classList.add(b);
      var D, k = "dhx_multi_day", S = !(this._mode != v || !this.config.preserve_scroll) && this._els[c][0].scrollTop;
      this._els[k] && this._els[k][0] && (D = this._els[k][0].scrollTop), this[this._mode + "_view"] && v && this._mode != v && this[this._mode + "_view"](!1), this._close_not_saved(), this._els[k] && (this._els[k][0].parentNode.removeChild(this._els[k][0]), this._els[k] = null), this._mode = v, this._date = h, this._table_view = this._mode == "month", this._dy_shift = 0, this.update_view(), this._set_aria_buttons_attrs();
      var f = this._els.dhx_cal_tab;
      if (f)
        for (var w = 0; w < f.length; w++) {
          var E = f[w];
          E.getAttribute("data-tab") == this._mode || E.getAttribute("name") == this._mode + "_tab" ? (E.classList.add("active"), this._waiAria.headerToggleState(E, !0)) : (E.classList.remove("active"), this._waiAria.headerToggleState(E, !1));
        }
      typeof S == "number" && (this._els[c][0].scrollTop = S), typeof D == "number" && this._els[k] && this._els[k][0] && (this._els[k][0].scrollTop = D);
    }, n.setCurrentView = function(h, v) {
      this.callEvent("onBeforeViewChange", [this._mode, this._date, v || this._mode, h || this._date]) && (this.updateView(h, v), this.callEvent("onViewChange", [this._mode, this._date]));
    }, n.render = function(h, v) {
      n.setCurrentView(h, v);
    }, n._render_x_header = function(h, v, c, p, m) {
      m = m || 0;
      var b = document.createElement("div");
      b.className = "dhx_scale_bar", this.templates[this._mode + "_scalex_class"] && (b.className += " " + this.templates[this._mode + "_scalex_class"](c));
      var D = this._cols[h];
      this._mode == "month" && h === 0 && this.config.left_border && (b.className += " dhx_scale_bar_border", v += 1), this.set_xy(b, D, this.xy.scale_height - 1, v, m);
      var k = this.templates[this._mode + "_scale_date"](c, this._mode);
      b.innerHTML = k, this._waiAria.dayHeaderAttr(b, k), p.appendChild(b);
    }, n._get_columns_num = function(h, v) {
      var c = 7;
      if (!n._table_view) {
        var p = n.date["get_" + n._mode + "_end"];
        p && (v = p(h)), c = Math.round((v.valueOf() - h.valueOf()) / 864e5);
      }
      return c;
    }, n._get_timeunit_start = function() {
      return this.date[this._mode + "_start"](new Date(this._date.valueOf()));
    }, n._get_view_end = function() {
      var h = this._get_timeunit_start(), v = n.date.add(h, 1, this._mode);
      if (!n._table_view) {
        var c = n.date["get_" + n._mode + "_end"];
        c && (v = c(h));
      }
      return v;
    }, n._calc_scale_sizes = function(h, v, c) {
      var p = this.config.rtl, m = h, b = this._get_columns_num(v, c);
      this._process_ignores(v, b, "day", 1);
      for (var D = b - this._ignores_detected, k = 0; k < b; k++)
        this._ignores[k] ? (this._cols[k] = 0, D++) : this._cols[k] = Math.floor(m / (D - k)), m -= this._cols[k], this._colsS[k] = (this._cols[k - 1] || 0) + (this._colsS[k - 1] || (this._table_view ? 0 : p ? this.xy.scroll_width : this.xy.scale_width));
      this._colsS.col_length = b, this._colsS[b] = this._cols[b - 1] + this._colsS[b - 1] || 0;
    }, n._set_scale_col_size = function(h, v, c) {
      var p = this.config;
      this.set_xy(h, v, p.hour_size_px * (p.last_hour - p.first_hour), c + this.xy.scale_width + 1, 0);
    }, n._render_scales = function(h, v) {
      var c = new Date(n._min_date), p = new Date(n._max_date), m = this.date.date_part(n._currentDate()), b = parseInt(h.style.width, 10) - 1, D = new Date(this._min_date), k = this._get_columns_num(c, p);
      this._calc_scale_sizes(b, c, p);
      var S = 0;
      h.innerHTML = "";
      for (var f = 0; f < k; f++) {
        if (this._ignores[f] || this._render_x_header(f, S, D, h), !this._table_view) {
          var w = document.createElement("div"), E = "dhx_scale_holder";
          D.valueOf() == m.valueOf() && (E += " dhx_scale_holder_now"), w.setAttribute("data-column-index", f), this._ignores_detected && this._ignores[f] && (E += " dhx_scale_ignore");
          for (let M = 1 * this.config.first_hour; M < this.config.last_hour; M++) {
            const N = document.createElement("div");
            N.className = "dhx_scale_time_slot dhx_scale_time_slot_hour_start", N.style.height = this.config.hour_size_px / 2 + "px";
            let T = new Date(D.getFullYear(), D.getMonth(), D.getDate(), M, 0);
            N.setAttribute("data-slot-date", this.templates.format_date(T));
            let C = this.templates.time_slot_text(T);
            C && (N.innerHTML = C);
            let A = this.templates.time_slot_class(T);
            A && N.classList.add(A), w.appendChild(N);
            const H = document.createElement("div");
            H.className = "dhx_scale_time_slot", T = new Date(D.getFullYear(), D.getMonth(), D.getDate(), M, 30), H.setAttribute("data-slot-date", this.templates.format_date(T)), H.style.height = this.config.hour_size_px / 2 + "px", C = this.templates.time_slot_text(T), C && (H.innerHTML = C), A = this.templates.time_slot_class(T), A && H.classList.add(A), w.appendChild(H);
          }
          w.className = E + " " + this.templates.week_date_class(D, m), this._waiAria.dayColumnAttr(w, D), this._set_scale_col_size(w, this._cols[f], S), v.appendChild(w), this.callEvent("onScaleAdd", [w, D]);
        }
        S += this._cols[f], D = this.date.add(D, 1, "day"), D = this.date.day_start(D);
      }
    }, n._getNavDateElement = function() {
      return this.$container.querySelector(".dhx_cal_date");
    }, n._reset_scale = function() {
      if (this.templates[this._mode + "_date"]) {
        var h = this._els.dhx_cal_header[0], v = this._els.dhx_cal_data[0], c = this.config;
        h.innerHTML = "", v.innerHTML = "";
        var p, m, b = (c.readonly || !c.drag_resize ? " dhx_resize_denied" : "") + (c.readonly || !c.drag_move ? " dhx_move_denied" : "");
        v.className = "dhx_cal_data" + b, this._scales = {}, this._cols = [], this._colsS = { height: 0 }, this._dy_shift = 0, this.set_sizes();
        var D = this._get_timeunit_start(), k = n._get_view_end();
        p = m = this._table_view ? n.date.week_start(D) : D, this._min_date = p;
        var S = this.templates[this._mode + "_date"](D, k, this._mode), f = this._getNavDateElement();
        if (f && (f.innerHTML = S, this._waiAria.navBarDateAttr(f, S)), this._max_date = k, n._render_scales(h, v), this._table_view)
          this._reset_month_scale(v, D, m);
        else if (this._reset_hours_scale(v, D, m), c.multi_day) {
          var w = "dhx_multi_day";
          this._els[w] && (this._els[w][0].parentNode.removeChild(this._els[w][0]), this._els[w] = null);
          var E = document.createElement("div");
          E.className = w, E.style.visibility = "hidden", E.style.display = "none";
          var M = this._colsS[this._colsS.col_length], N = c.rtl ? this.xy.scale_width : this.xy.scroll_width, T = Math.max(M + N, 0);
          this.set_xy(E, T, 0, 0), v.parentNode.insertBefore(E, v);
          var C = E.cloneNode(!0);
          C.className = w + "_icon", C.style.visibility = "hidden", C.style.display = "none", this.set_xy(C, this.xy.scale_width + 1, 0, 0), E.appendChild(C), this._els[w] = [E, C], n.event(this._els[w][0], "click", this._click.dhx_cal_data);
        }
      }
    }, n._reset_hours_scale = function(h, v, c) {
      var p = document.createElement("div");
      p.className = "dhx_scale_holder";
      for (var m = new Date(1980, 1, 1, this.config.first_hour, 0, 0), b = 1 * this.config.first_hour; b < this.config.last_hour; b++) {
        var D = document.createElement("div");
        D.className = "dhx_scale_hour", D.style.height = this.config.hour_size_px + "px";
        var k = this.xy.scale_width;
        this.config.left_border && (D.className += " dhx_scale_hour_border"), D.style.width = k + "px";
        var S = n.templates.hour_scale(m);
        D.innerHTML = S, this._waiAria.hourScaleAttr(D, S), p.appendChild(D), m = this.date.add(m, 1, "hour");
      }
      h.appendChild(p), this.config.scroll_hour && (h.scrollTop = this.config.hour_size_px * (this.config.scroll_hour - this.config.first_hour));
    }, n._currentDate = function() {
      return n.config.now_date ? new Date(n.config.now_date) : /* @__PURE__ */ new Date();
    }, n._reset_ignores = function() {
      this._ignores = {}, this._ignores_detected = 0;
    }, n._process_ignores = function(h, v, c, p, m) {
      this._reset_ignores();
      var b = n["ignore_" + this._mode];
      if (b)
        for (var D = new Date(h), k = 0; k < v; k++)
          b(D) && (this._ignores_detected += 1, this._ignores[k] = !0, m && v++), D = n.date.add(D, p, c), n.date[c + "_start"] && (D = n.date[c + "_start"](D));
    }, n._render_month_scale = function(h, v, c, p) {
      var m = n.date.add(v, 1, "month"), b = new Date(c), D = n._currentDate();
      D = this.date.date_part(D), c = this.date.date_part(c), p = p || Math.ceil(Math.round((m.valueOf() - c.valueOf()) / 864e5) / 7);
      for (var k = [], S = 0; S <= 7; S++) {
        var f = this._cols[S] || 0;
        isNaN(Number(f)) || (f += "px"), k[S] = f;
      }
      function w(q) {
        var V = n._colsS.height;
        return n._colsS.heights[q + 1] !== void 0 && (V = n._colsS.heights[q + 1] - (n._colsS.heights[q] || 0)), V;
      }
      var E = 0;
      const M = document.createElement("div");
      for (M.classList.add("dhx_cal_month_table"), S = 0; S < p; S++) {
        var N = document.createElement("div");
        N.classList.add("dhx_cal_month_row"), N.style.height = w(S) + "px", M.appendChild(N);
        for (var T = 0; T < 7; T++) {
          var C = document.createElement("div");
          N.appendChild(C);
          var A = "dhx_cal_month_cell";
          c < v ? A += " dhx_before" : c >= m ? A += " dhx_after" : c.valueOf() == D.valueOf() && (A += " dhx_now"), this._ignores_detected && this._ignores[T] && (A += " dhx_scale_ignore"), C.className = A + " " + this.templates.month_date_class(c, D), C.setAttribute("data-cell-date", n.templates.format_date(c));
          var H = "dhx_month_body", $ = "dhx_month_head";
          if (T === 0 && this.config.left_border && (H += " dhx_month_body_border", $ += " dhx_month_head_border"), this._ignores_detected && this._ignores[T])
            C.appendChild(document.createElement("div")), C.appendChild(document.createElement("div"));
          else {
            C.style.width = k[T], this._waiAria.monthCellAttr(C, c);
            var O = document.createElement("div");
            O.style.height = n.xy.month_head_height + "px", O.className = $, O.innerHTML = this.templates.month_day(c), C.appendChild(O);
            var z = document.createElement("div");
            z.className = H, C.appendChild(z);
          }
          var P = c.getDate();
          (c = this.date.add(c, 1, "day")).getDate() - P > 1 && (c = new Date(c.getFullYear(), c.getMonth(), P + 1, 12, 0));
        }
        n._colsS.heights[S] = E, E += w(S);
      }
      return this._min_date = b, this._max_date = c, h.innerHTML = "", h.appendChild(M), this._scales = {}, h.querySelectorAll("[data-cell-date]").forEach((q) => {
        const V = n.templates.parse_date(q.getAttribute("data-cell-date")), F = q.querySelector(".dhx_month_body");
        this._scales[+V] = F, this.callEvent("onScaleAdd", [this._scales[+V], V]);
      }), this._max_date;
    }, n._reset_month_scale = function(h, v, c, p) {
      var m = n.date.add(v, 1, "month");
      c = this.date.date_part(c), p = p || Math.ceil(Math.round((m.valueOf() - c.valueOf()) / 864e5) / 7);
      var b = Math.floor(h.clientHeight / p) - this.xy.month_head_height;
      return this._colsS.height = b + this.xy.month_head_height, this._colsS.heights = [], n._render_month_scale(h, v, c, p);
    }, n.getView = function(h) {
      return h || (h = n.getState().mode), n.matrix && n.matrix[h] ? n.matrix[h] : n._props && n._props[h] ? n._props[h] : null;
    }, n.getLabel = function(h, v) {
      for (var c = this.config.lightbox.sections, p = 0; p < c.length; p++)
        if (c[p].map_to == h) {
          for (var m = c[p].options, b = 0; b < m.length; b++)
            if (m[b].key == v)
              return m[b].label;
        }
      return "";
    }, n.updateCollection = function(h, v) {
      var c = n.serverList(h);
      return !!c && (c.splice(0, c.length), c.push.apply(c, v || []), n.callEvent("onOptionsLoad", []), n.resetLightbox(), n.hideCover(), !0);
    }, n._lame_clone = function(h, v) {
      var c, p, m;
      for (v = v || [], c = 0; c < v.length; c += 2)
        if (h === v[c])
          return v[c + 1];
      if (h && typeof h == "object") {
        for (m = Object.create(h), p = [Array, Date, Number, String, Boolean], c = 0; c < p.length; c++)
          h instanceof p[c] && (m = c ? new p[c](h) : new p[c]());
        for (c in v.push(h, m), h)
          Object.prototype.hasOwnProperty.apply(h, [c]) && (m[c] = n._lame_clone(h[c], v));
      }
      return m || h;
    }, n._lame_copy = function(h, v) {
      for (var c in v)
        v.hasOwnProperty(c) && (h[c] = v[c]);
      return h;
    }, n._get_date_from_pos = function(h) {
      var v = this._min_date.valueOf() + 6e4 * (h.y * this.config.time_step + 24 * (this._table_view ? 0 : h.x) * 60);
      return new Date(this._correct_shift(v));
    }, n.getActionData = function(h) {
      var v = this._mouse_coords(h);
      return { date: this._get_date_from_pos(v), section: v.section };
    }, n._focus = function(h, v) {
      if (h && h.focus)
        if (this._mobile)
          window.setTimeout(function() {
            h.focus();
          }, 10);
        else
          try {
            v && h.select && h.offsetWidth && h.select(), h.focus();
          } catch {
          }
    }, n._get_real_event_length = function(h, v, c) {
      var p, m = v - h, b = this["ignore_" + this._mode], D = 0;
      c.render ? (D = this._get_date_index(c, h), p = this._get_date_index(c, v), h.valueOf() < n.getState().min_date.valueOf() && (D = -y(h, n.getState().min_date)), v.valueOf() > n.getState().max_date.valueOf() && (p += y(v, n.getState().max_date))) : p = Math.round(m / 60 / 60 / 1e3 / 24);
      for (var k = !0; D < p; ) {
        var S = n.date.add(v, -c.x_step, c.x_unit);
        if (b && b(v) && (!k || k && b(S)))
          m -= v - S;
        else {
          let f = 0;
          const w = new Date(Math.max(S.valueOf(), h.valueOf())), E = v, M = new Date(w.getFullYear(), w.getMonth(), w.getDate(), c.first_hour || 0), N = new Date(w.getFullYear(), w.getMonth(), w.getDate(), c.last_hour || 24), T = new Date(v.getFullYear(), v.getMonth(), v.getDate(), c.first_hour || 0), C = new Date(v.getFullYear(), v.getMonth(), v.getDate(), c.last_hour || 24);
          E.valueOf() > C.valueOf() && (f += E - C), E.valueOf() > T.valueOf() ? f += c._start_correction : f += 60 * E.getHours() * 60 * 1e3 + 60 * E.getMinutes() * 1e3, w.valueOf() <= N.valueOf() && (f += c._end_correction), w.valueOf() < M.valueOf() && (f += M.valueOf() - w.valueOf()), m -= f, k = !1;
        }
        v = S, p--;
      }
      return m;
    }, n._get_fictional_event_length = function(h, v, c, p) {
      var m = new Date(h), b = p ? -1 : 1;
      if (c._start_correction || c._end_correction) {
        var D;
        D = p ? 60 * m.getHours() + m.getMinutes() - 60 * (c.first_hour || 0) : 60 * (c.last_hour || 0) - (60 * m.getHours() + m.getMinutes());
        var k = 60 * (c.last_hour - c.first_hour), S = Math.ceil((v / 6e4 - D) / k);
        S < 0 && (S = 0), v += S * (1440 - k) * 60 * 1e3;
      }
      var f, w = new Date(1 * h + v * b), E = this["ignore_" + this._mode], M = 0;
      function N() {
        return c.x_unit === "day" ? M * b < f * b : M * b <= f * b;
      }
      for (c.render ? (M = this._get_date_index(c, m), f = this._get_date_index(c, w)) : f = Math.round(v / 60 / 60 / 1e3 / 24); N(); ) {
        var T = n.date.add(m, c.x_step * b, c.x_unit);
        E && E(m) && (v += (T - m) * b, f += b), m = T, M += b;
      }
      return v;
    }, n._get_section_view = function() {
      return this.getView();
    }, n._get_section_property = function() {
      return this.matrix && this.matrix[this._mode] ? this.matrix[this._mode].y_property : this._props && this._props[this._mode] ? this._props[this._mode].map_to : null;
    }, n._is_initialized = function() {
      var h = this.getState();
      return this._obj && h.date && h.mode;
    }, n._is_lightbox_open = function() {
      var h = this.getState();
      return h.lightbox_id !== null && h.lightbox_id !== void 0;
    };
  }(i), function(n) {
    (function() {
      var d = new RegExp(`<(?:.|
)*?>`, "gm"), l = new RegExp(" +", "gm");
      function u(h) {
        return (h + "").replace(d, " ").replace(l, " ");
      }
      var g = new RegExp("'", "gm");
      function x(h) {
        return (h + "").replace(g, "&#39;");
      }
      for (var y in n._waiAria = { getAttributeString: function(h) {
        var v = [" "];
        for (var c in h)
          if (typeof h[c] != "function" && typeof h[c] != "object") {
            var p = x(u(h[c]));
            v.push(c + "='" + p + "'");
          }
        return v.push(" "), v.join(" ");
      }, setAttributes: function(h, v) {
        for (var c in v)
          h.setAttribute(c, u(v[c]));
        return h;
      }, labelAttr: function(h, v) {
        return this.setAttributes(h, { "aria-label": v });
      }, label: function(h) {
        return n._waiAria.getAttributeString({ "aria-label": h });
      }, hourScaleAttr: function(h, v) {
        this.labelAttr(h, v);
      }, monthCellAttr: function(h, v) {
        this.labelAttr(h, n.templates.day_date(v));
      }, navBarDateAttr: function(h, v) {
        this.labelAttr(h, v);
      }, dayHeaderAttr: function(h, v) {
        this.labelAttr(h, v);
      }, dayColumnAttr: function(h, v) {
        this.dayHeaderAttr(h, n.templates.day_date(v));
      }, headerButtonsAttributes: function(h, v) {
        return this.setAttributes(h, { role: "button", "aria-label": v });
      }, headerToggleState: function(h, v) {
        return this.setAttributes(h, { "aria-pressed": v ? "true" : "false" });
      }, getHeaderCellAttr: function(h) {
        return n._waiAria.getAttributeString({ "aria-label": h });
      }, eventAttr: function(h, v) {
        this._eventCommonAttr(h, v);
      }, _eventCommonAttr: function(h, v) {
        v.setAttribute("aria-label", u(n.templates.event_text(h.start_date, h.end_date, h))), n.config.readonly && v.setAttribute("aria-readonly", !0), h.$dataprocessor_class && v.setAttribute("aria-busy", !0), v.setAttribute("aria-selected", n.getState().select_id == h.id ? "true" : "false");
      }, setEventBarAttr: function(h, v) {
        this._eventCommonAttr(h, v);
      }, _getAttributes: function(h, v) {
        var c = { setAttribute: function(p, m) {
          this[p] = m;
        } };
        return h.apply(this, [v, c]), c;
      }, eventBarAttrString: function(h) {
        return this.getAttributeString(this._getAttributes(this.setEventBarAttr, h));
      }, agendaHeadAttrString: function() {
        return this.getAttributeString({ role: "row" });
      }, agendaHeadDateString: function(h) {
        return this.getAttributeString({ role: "columnheader", "aria-label": h });
      }, agendaHeadDescriptionString: function(h) {
        return this.agendaHeadDateString(h);
      }, agendaDataAttrString: function() {
        return this.getAttributeString({ role: "grid" });
      }, agendaEventAttrString: function(h) {
        var v = this._getAttributes(this._eventCommonAttr, h);
        return v.role = "row", this.getAttributeString(v);
      }, agendaDetailsBtnString: function() {
        return this.getAttributeString({ role: "button", "aria-label": n.locale.labels.icon_details });
      }, gridAttrString: function() {
        return this.getAttributeString({ role: "grid" });
      }, gridRowAttrString: function(h) {
        return this.agendaEventAttrString(h);
      }, gridCellAttrString: function(h, v, c) {
        return this.getAttributeString({ role: "gridcell", "aria-label": [v.label === void 0 ? v.id : v.label, ": ", c] });
      }, mapAttrString: function() {
        return this.gridAttrString();
      }, mapRowAttrString: function(h) {
        return this.gridRowAttrString(h);
      }, mapDetailsBtnString: function() {
        return this.agendaDetailsBtnString();
      }, minicalHeader: function(h, v) {
        this.setAttributes(h, { id: v + "", "aria-live": "assertice", "aria-atomic": "true" });
      }, minicalGrid: function(h, v) {
        this.setAttributes(h, { "aria-labelledby": v + "", role: "grid" });
      }, minicalRow: function(h) {
        this.setAttributes(h, { role: "row" });
      }, minicalDayCell: function(h, v) {
        var c = v.valueOf() < n._max_date.valueOf() && v.valueOf() >= n._min_date.valueOf();
        this.setAttributes(h, { role: "gridcell", "aria-label": n.templates.day_date(v), "aria-selected": c ? "true" : "false" });
      }, minicalHeadCell: function(h) {
        this.setAttributes(h, { role: "columnheader" });
      }, weekAgendaDayCell: function(h, v) {
        var c = h.querySelector(".dhx_wa_scale_bar"), p = h.querySelector(".dhx_wa_day_data"), m = n.uid() + "";
        this.setAttributes(c, { id: m }), this.setAttributes(p, { "aria-labelledby": m });
      }, weekAgendaEvent: function(h, v) {
        this.eventAttr(v, h);
      }, lightboxHiddenAttr: function(h) {
        h.setAttribute("aria-hidden", "true");
      }, lightboxVisibleAttr: function(h) {
        h.setAttribute("aria-hidden", "false");
      }, lightboxSectionButtonAttrString: function(h) {
        return this.getAttributeString({ role: "button", "aria-label": h, tabindex: "0" });
      }, yearHeader: function(h, v) {
        this.setAttributes(h, { id: v + "" });
      }, yearGrid: function(h, v) {
        this.minicalGrid(h, v);
      }, yearHeadCell: function(h) {
        return this.minicalHeadCell(h);
      }, yearRow: function(h) {
        return this.minicalRow(h);
      }, yearDayCell: function(h) {
        this.setAttributes(h, { role: "gridcell" });
      }, lightboxAttr: function(h) {
        h.setAttribute("role", "dialog"), h.setAttribute("aria-hidden", "true"), h.firstChild.setAttribute("role", "heading");
      }, lightboxButtonAttrString: function(h) {
        return this.getAttributeString({ role: "button", "aria-label": n.locale.labels[h], tabindex: "0" });
      }, eventMenuAttrString: function(h) {
        return this.getAttributeString({ role: "button", "aria-label": n.locale.labels[h] });
      }, lightboxHeader: function(h, v) {
        h.setAttribute("aria-label", v);
      }, lightboxSelectAttrString: function(h) {
        var v = "";
        switch (h) {
          case "%Y":
            v = n.locale.labels.year;
            break;
          case "%m":
            v = n.locale.labels.month;
            break;
          case "%d":
            v = n.locale.labels.day;
            break;
          case "%H:%i":
            v = n.locale.labels.hour + " " + n.locale.labels.minute;
        }
        return n._waiAria.getAttributeString({ "aria-label": v });
      }, messageButtonAttrString: function(h) {
        return "tabindex='0' role='button' aria-label='" + h + "'";
      }, messageInfoAttr: function(h) {
        h.setAttribute("role", "alert");
      }, messageModalAttr: function(h, v) {
        h.setAttribute("role", "dialog"), v && h.setAttribute("aria-labelledby", v);
      }, quickInfoAttr: function(h) {
        h.setAttribute("role", "dialog");
      }, quickInfoHeaderAttrString: function() {
        return " role='heading' ";
      }, quickInfoHeader: function(h, v) {
        h.setAttribute("aria-label", v);
      }, quickInfoButtonAttrString: function(h) {
        return n._waiAria.getAttributeString({ role: "button", "aria-label": h, tabindex: "0" });
      }, tooltipAttr: function(h) {
        h.setAttribute("role", "tooltip");
      }, tooltipVisibleAttr: function(h) {
        h.setAttribute("aria-hidden", "false");
      }, tooltipHiddenAttr: function(h) {
        h.setAttribute("aria-hidden", "true");
      } }, n._waiAria)
        n._waiAria[y] = function(h) {
          return function() {
            return n.config.wai_aria_attributes ? h.apply(this, arguments) : " ";
          };
        }(n._waiAria[y]);
    })();
  }(i), i.utils = ve, i.$domHelpers = Ce, i.utils.dom = Ce, i.uid = ve.uid, i.mixin = ve.mixin, i.defined = ve.defined, i.assert = function(n) {
    return function(d, l) {
      d || n.config.show_errors && n.callEvent("onError", [l]) !== !1 && (n.message ? n.message({ type: "error", text: l, expire: -1 }) : console.log(l));
    };
  }(i), i.copy = ve.copy, i._createDatePicker = function(n, d) {
    return new Ba(i, n, d);
  }, i._getFocusableNodes = Ce.getFocusableNodes, i._getClassName = Ce.getClassName, i._locate_css = Ce.locateCss;
  const t = Ya(i);
  var a, o, r;
  i.utils.mixin(i, t), i.env = i.$env = $a, i.Promise = Promise, function(n) {
    n.destructor = function() {
      for (var d in n.callEvent("onDestroy", []), this.clearAll(), this.$container && (this.$container.innerHTML = "", this.$container.classList.remove(`dhx_scheduler_${this._mode}`)), this._eventRemoveAll && this._eventRemoveAll(), this.resetLightbox && this.resetLightbox(), this._dp && this._dp.destructor && this._dp.destructor(), this.detachAllEvents(), this)
        d.indexOf("$") === 0 && delete this[d];
      n.$destroyed = !0;
    };
  }(i), function(n) {
    n.Promise = typeof window < "u" ? window.Promise : Promise;
    const d = { cache: !0, method: "get", serializeRequestParams: aa, parse(l) {
      if (typeof l != "string")
        return l;
      let u;
      const g = l.replace(/^[\s]+/, "");
      return typeof DOMParser > "u" || n.$env.isIE ? typeof window < "u" && window.ActiveXObject !== void 0 && (u = new window.ActiveXObject("Microsoft.XMLDOM"), u.async = "false", u.loadXML(g)) : u = new DOMParser().parseFromString(g, "text/xml"), u || g;
    }, xmltop(l, u, g) {
      if (u.status === void 0 || u.status < 400) {
        const x = u.responseXML ? u.responseXML : this.parse(u.responseText || u);
        if (typeof x != "string" && x.documentElement !== null && !x.getElementsByTagName("parsererror").length)
          return x.getElementsByTagName(l)[0];
      }
      return g !== -1 && n.callEvent("onLoadXMLError", ["Incorrect XML", u, g]), document.createElement("DIV");
    }, xpath(l, u) {
      var h;
      const g = "nodeName" in u ? u : u.responseXML || u;
      if (n.$env.isIE)
        return ((h = g.selectNodes) == null ? void 0 : h.call(g, l)) || [];
      const x = [], y = (g.ownerDocument || g).evaluate(l, g, null, XPathResult.ANY_TYPE, null);
      for (; ; ) {
        const v = y.iterateNext();
        if (!v)
          break;
        x.push(v);
      }
      return x;
    }, query(l) {
      return this._call(l.method || "GET", l.url, String(l.data || ""), l.async ?? !0, l.callback, l.headers);
    }, get(l, u, g) {
      const x = je("GET", arguments);
      return this.query(x);
    }, getSync(l, u) {
      const g = je("GET", arguments);
      return g.async = !1, this.query(g);
    }, put(l, u, g, x) {
      const y = je("PUT", arguments);
      return this.query(y);
    }, del(l, u, g) {
      const x = je("DELETE", arguments);
      return this.query(x);
    }, post(l, u, g, x) {
      let y = u, h = g;
      arguments.length === 1 ? y = "" : arguments.length === 2 && typeof y == "function" && (h = y, y = "");
      const v = je("POST", [l, y, h, x]);
      return this.query(v);
    }, postSync(l, u, g) {
      const x = je("POST", [l, u === null ? "" : String(u), g]);
      return x.async = !1, this.query(x);
    }, _call(l, u, g, x, y, h) {
      return new n.Promise((v) => {
        let c = typeof XMLHttpRequest > "u" || n.$env.isIE ? new window.ActiveXObject("Microsoft.XMLHTTP") : new XMLHttpRequest();
        const p = typeof navigator < "u" ? navigator.userAgent : "", m = p.match(/AppleWebKit/) !== null && p.match(/Qt/) !== null && p.match(/Safari/) !== null;
        x && c.addEventListener("readystatechange", () => {
          if (c.readyState === 4 || m && c.readyState === 3) {
            if ((c.status !== 200 || c.responseText === "") && !n.callEvent("onAjaxError", [c]))
              return;
            setTimeout(() => {
              typeof y == "function" && y.apply(window, [{ xmlDoc: c, filePath: u }]), v(c);
            }, 0);
          }
        });
        let b = u;
        if (l !== "GET" || this.cache || (b += `${b.indexOf("?") >= 0 ? "&" : "?"}dhxr${Date.now()}=1`), c.open(l, b, x), h)
          for (const D in h)
            c.setRequestHeader(D, h[D]);
        else
          l === "POST" || l === "PUT" || l === "DELETE" ? c.setRequestHeader("Content-Type", "application/x-www-form-urlencoded") : l === "GET" && (g = null);
        c.setRequestHeader("X-Requested-With", "XMLHttpRequest"), c.send(g), x || v(c);
      });
    }, urlSeparator: (l) => l.indexOf("?") !== -1 ? "&" : "?" };
    n.ajax = d, n.$ajax = n.ajax;
  }(i), Ha(i), function(n) {
    n.config = { default_date: "%j %M %Y", month_date: "%F %Y", load_date: "%Y-%m-%d", week_date: "%l", day_date: "%D %j", hour_date: "%H:%i", month_day: "%d", date_format: "%Y-%m-%d %H:%i", api_date: "%d-%m-%Y %H:%i", parse_exact_format: !1, preserve_length: !0, time_step: 5, displayed_event_color: "#ff4a4a", displayed_event_text_color: "#ffef80", wide_form: 0, day_column_padding: 8, use_select_menu_space: !0, fix_tab_position: !0, start_on_monday: !0, first_hour: 0, last_hour: 24, readonly: !1, drag_resize: !0, drag_move: !0, drag_create: !0, drag_event_body: !0, dblclick_create: !0, details_on_dblclick: !0, edit_on_create: !0, details_on_create: !0, header: null, hour_size_px: 44, resize_month_events: !1, resize_month_timed: !1, responsive_lightbox: !1, separate_short_events: !0, rtl: !1, cascade_event_display: !1, cascade_event_count: 4, cascade_event_margin: 30, multi_day: !0, multi_day_height_limit: 200, drag_lightbox: !0, preserve_scroll: !0, select: !0, undo_deleted: !0, server_utc: !1, touch: !0, touch_tip: !0, touch_drag: 500, touch_swipe_dates: !1, quick_info_detached: !0, positive_closing: !1, drag_highlight: !0, limit_drag_out: !1, icons_edit: ["icon_save", "icon_cancel"], icons_select: ["icon_details", "icon_edit", "icon_delete"], buttons_right: ["dhx_save_btn", "dhx_cancel_btn"], buttons_left: ["dhx_delete_btn"], lightbox: { sections: [{ name: "description", map_to: "text", type: "textarea", focus: !0 }, { name: "time", height: 72, type: "time", map_to: "auto" }] }, highlight_displayed_event: !0, left_border: !1, ajax_error: "alert", delay_render: 0, timeline_swap_resize: !0, wai_aria_attributes: !0, wai_aria_application_role: !0, csp: "auto", event_attribute: "data-event-id", show_errors: !0 }, n.config.buttons_left.$initial = n.config.buttons_left.join(), n.config.buttons_right.$initial = n.config.buttons_right.join(), n._helpers = { parseDate: function(d) {
      return (n.templates.xml_date || n.templates.parse_date)(d);
    }, formatDate: function(d) {
      return (n.templates.xml_format || n.templates.format_date)(d);
    } }, n.templates = {}, n.init_templates = function() {
      var d = n.date.date_to_str, l = n.config;
      (function(u, g) {
        for (var x in g)
          u[x] || (u[x] = g[x]);
      })(n.templates, { day_date: d(l.default_date), month_date: d(l.month_date), week_date: function(u, g) {
        return l.rtl ? n.templates.day_date(n.date.add(g, -1, "day")) + " &ndash; " + n.templates.day_date(u) : n.templates.day_date(u) + " &ndash; " + n.templates.day_date(n.date.add(g, -1, "day"));
      }, day_scale_date: d(l.default_date), time_slot_text: function(u) {
        return "";
      }, time_slot_class: function(u) {
        return "";
      }, month_scale_date: d(l.week_date), week_scale_date: d(l.day_date), hour_scale: d(l.hour_date), time_picker: d(l.hour_date), event_date: d(l.hour_date), month_day: d(l.month_day), load_format: d(l.load_date), format_date: d(l.date_format, l.server_utc), parse_date: n.date.str_to_date(l.date_format, l.server_utc), api_date: n.date.str_to_date(l.api_date, !1, !1), event_header: function(u, g, x) {
        return x._mode === "small" || x._mode === "smallest" ? n.templates.event_date(u) : n.templates.event_date(u) + " - " + n.templates.event_date(g);
      }, event_text: function(u, g, x) {
        return x.text;
      }, event_class: function(u, g, x) {
        return "";
      }, month_date_class: function(u) {
        return "";
      }, week_date_class: function(u) {
        return "";
      }, event_bar_date: function(u, g, x) {
        return n.templates.event_date(u);
      }, event_bar_text: function(u, g, x) {
        return x.text;
      }, month_events_link: function(u, g) {
        return "<a>View more(" + g + " events)</a>";
      }, drag_marker_class: function(u, g, x) {
        return "";
      }, drag_marker_content: function(u, g, x) {
        return "";
      }, tooltip_date_format: n.date.date_to_str("%Y-%m-%d %H:%i"), tooltip_text: function(u, g, x) {
        return "<b>Event:</b> " + x.text + "<br/><b>Start date:</b> " + n.templates.tooltip_date_format(u) + "<br/><b>End date:</b> " + n.templates.tooltip_date_format(g);
      }, calendar_month: d("%F %Y"), calendar_scale_date: d("%D"), calendar_date: d("%d"), calendar_time: d("%d-%m-%Y") }), this.callEvent("onTemplatesReady", []);
    };
  }(i), function(n) {
    const d = qa(n);
    n._events = {}, n.clearAll = function() {
      this._events = {}, this._loaded = {}, this._edit_id = null, this._select_id = null, this._drag_id = null, this._drag_mode = null, this._drag_pos = null, this._new_event = null, this.clear_view(), this.callEvent("onClearAll", []);
    }, n.addEvent = function(l, u, g, x, y) {
      if (!arguments.length)
        return this.addEventNow();
      var h = l;
      arguments.length != 1 && ((h = y || {}).start_date = l, h.end_date = u, h.text = g, h.id = x), h.id = h.id || n.uid(), h.text = h.text || "", typeof h.start_date == "string" && (h.start_date = this.templates.api_date(h.start_date)), typeof h.end_date == "string" && (h.end_date = this.templates.api_date(h.end_date));
      var v = 6e4 * (this.config.event_duration || this.config.time_step);
      new Date(h.end_date).valueOf() - new Date(h.start_date).valueOf() <= v && h.end_date.setTime(h.start_date.valueOf() + v), h.start_date.setMilliseconds(0), h.end_date.setMilliseconds(0), h._timed = this.isOneDayEvent(h);
      var c = !this._events[h.id];
      return this._events[h.id] = h, this.event_updated(h), this._loading || this.callEvent(c ? "onEventAdded" : "onEventChanged", [h.id, h]), h.id;
    }, n.deleteEvent = function(l, u) {
      var g = this._events[l];
      (u || this.callEvent("onBeforeEventDelete", [l, g]) && this.callEvent("onConfirmedBeforeEventDelete", [l, g])) && (g && (n.getState().select_id == l && n.unselect(), delete this._events[l], this.event_updated(g), this._drag_id == g.id && (this._drag_id = null, this._drag_mode = null, this._drag_pos = null)), this.callEvent("onEventDeleted", [l, g]));
    }, n.getEvent = function(l) {
      return this._events[l];
    }, n.setEvent = function(l, u) {
      u.id || (u.id = l), this._events[l] = u;
    }, n.for_rendered = function(l, u) {
      for (var g = d.lookup(l), x = g.length - 1; x >= 0; x--) {
        var y = this._rendered.indexOf(g[x]);
        y < 0 || u(g[x], y);
      }
    }, n._forget_rendered_event = function(l, u) {
      d.sync();
      var g = u === void 0 || this._rendered[u] !== l ? this._rendered.indexOf(l) : u;
      return !(g < 0 || (this._rendered.splice(g, 1), d.forget(l), 0));
    }, n.changeEventId = function(l, u) {
      if (l != u) {
        var g = this._events[l];
        g && (g.id = u, this._events[u] = g, delete this._events[l]), this.for_rendered(l, function(x) {
          x.setAttribute("event_id", u), x.setAttribute(n.config.event_attribute, u);
        }), d.invalidate(), this._select_id == l && (this._select_id = u), this._edit_id == l && (this._edit_id = u), this.callEvent("onEventIdChange", [l, u]);
      }
    }, function() {
      for (var l = ["text", "Text", "start_date", "StartDate", "end_date", "EndDate"], u = function(y) {
        return function(h) {
          return n.getEvent(h)[y];
        };
      }, g = function(y) {
        return function(h, v) {
          var c = n.getEvent(h);
          c[y] = v, c._changed = !0, c._timed = this.isOneDayEvent(c), n.event_updated(c, !0);
        };
      }, x = 0; x < l.length; x += 2)
        n["getEvent" + l[x + 1]] = u(l[x]), n["setEvent" + l[x + 1]] = g(l[x]);
    }(), n.event_updated = function(l, u) {
      this.is_visible_events(l) ? this.render_view_data() : this.clear_event(l.id);
    }, n.is_visible_events = function(l) {
      if (!this._min_date || !this._max_date)
        return !1;
      if (l.start_date.valueOf() < this._max_date.valueOf() && this._min_date.valueOf() < l.end_date.valueOf()) {
        var u = l.start_date.getHours(), g = l.end_date.getHours() + l.end_date.getMinutes() / 60, x = this.config.last_hour, y = this.config.first_hour;
        return !(!this._table_view && (g > x || g <= y) && (u >= x || u < y) && !((l.end_date.valueOf() - l.start_date.valueOf()) / 36e5 > 24 - (this.config.last_hour - this.config.first_hour) || u < x && g > y));
      }
      return !1;
    }, n.isOneDayEvent = function(l) {
      var u = new Date(l.end_date.valueOf() - 1);
      return l.start_date.getFullYear() === u.getFullYear() && l.start_date.getMonth() === u.getMonth() && l.start_date.getDate() === u.getDate() && l.end_date.valueOf() - l.start_date.valueOf() < 864e5;
    }, n.get_visible_events = function(l) {
      var u = [];
      for (var g in this._events)
        this.is_visible_events(this._events[g]) && (l && !this._events[g]._timed || this.filter_event(g, this._events[g]) && u.push(this._events[g]));
      return u;
    }, n.filter_event = function(l, u) {
      var g = this["filter_" + this._mode];
      return !g || g(l, u);
    }, n._is_main_area_event = function(l) {
      return !!l._timed;
    }, n.render_view_data = function(l, u) {
      var g = !1;
      if (!l) {
        if (g = !0, this._not_render)
          return void (this._render_wait = !0);
        this._render_wait = !1, this.clear_view(), l = this.get_visible_events(!(this._table_view || this.config.multi_day));
      }
      for (var x = 0, y = l.length; x < y; x++)
        this._recalculate_timed(l[x]);
      if (this.config.multi_day && !this._table_view) {
        var h = [], v = [];
        for (x = 0; x < l.length; x++)
          this._is_main_area_event(l[x]) ? h.push(l[x]) : v.push(l[x]);
        if (!this._els.dhx_multi_day) {
          var c = n._commonErrorMessages.unknownView(this._mode);
          throw new Error(c);
        }
        this._rendered_location = this._els.dhx_multi_day[0], this._table_view = !0, this.render_data(v, u), this._table_view = !1, this._rendered_location = this._els.dhx_cal_data[0], this._table_view = !1, this.render_data(h, u);
      } else {
        var p = document.createDocumentFragment(), m = this._els.dhx_cal_data[0];
        this._rendered_location = p, this.render_data(l, u), m.appendChild(p), this._rendered_location = m;
      }
      g && this.callEvent("onDataRender", []);
    }, n._view_month_day = function(l) {
      var u = n.getActionData(l).date;
      n.callEvent("onViewMoreClick", [u]) && n.setCurrentView(u, "day");
    }, n._render_month_link = function(l) {
      for (var u = this._rendered_location, g = this._lame_clone(l), x = l._sday; x < l._eday; x++) {
        g._sday = x, g._eday = x + 1;
        var y = n.date, h = n._min_date;
        h = y.add(h, g._sweek, "week"), h = y.add(h, g._sday, "day");
        var v = n.getEvents(h, y.add(h, 1, "day")).length, c = this._get_event_bar_pos(g), p = c.x2 - c.x, m = document.createElement("div");
        n.event(m, "click", function(b) {
          n._view_month_day(b);
        }), m.className = "dhx_month_link", m.style.top = c.y + "px", m.style.left = c.x + "px", m.style.width = p + "px", m.innerHTML = n.templates.month_events_link(h, v), this._rendered.push(m), u.appendChild(m);
      }
    }, n._recalculate_timed = function(l) {
      var u;
      l && (u = typeof l != "object" ? this._events[l] : l) && (u._timed = n.isOneDayEvent(u));
    }, n.attachEvent("onEventChanged", n._recalculate_timed), n.attachEvent("onEventAdded", n._recalculate_timed), n.render_data = function(l, u) {
      l = this._pre_render_events(l, u);
      for (var g = {}, x = 0; x < l.length; x++)
        if (this._table_view)
          if (n._mode != "month")
            this.render_event_bar(l[x]);
          else {
            var y = n.config.max_month_events;
            y !== 1 * y || l[x]._sorder < y ? this.render_event_bar(l[x]) : y !== void 0 && l[x]._sorder == y && n._render_month_link(l[x]);
          }
        else {
          var h = l[x], v = n.locate_holder(h._sday);
          if (!v)
            continue;
          g[h._sday] || (g[h._sday] = { real: v, buffer: document.createDocumentFragment(), width: v.clientWidth });
          var c = g[h._sday];
          this.render_event(h, c.buffer, c.width);
        }
      for (var x in g)
        (c = g[x]).real && c.buffer && c.real.appendChild(c.buffer);
    }, n._get_first_visible_cell = function(l) {
      for (var u = 0; u < l.length; u++)
        if ((l[u].className || "").indexOf("dhx_scale_ignore") == -1)
          return l[u];
      return l[0];
    }, n._pre_render_events = function(l, u) {
      var g = this.xy.bar_height, x = this._colsS.heights, y = this._colsS.heights = [0, 0, 0, 0, 0, 0, 0], h = this._els.dhx_cal_data[0];
      if (l = this._table_view ? this._pre_render_events_table(l, u) : this._pre_render_events_line(l, u), this._table_view)
        if (u)
          this._colsS.heights = x;
        else {
          var v = h.querySelectorAll(".dhx_cal_month_row");
          if (v.length) {
            for (var c = 0; c < v.length; c++) {
              y[c]++;
              var p = v[c].querySelectorAll(".dhx_cal_month_cell"), m = this._colsS.height - this.xy.month_head_height;
              if (y[c] * g > m) {
                var b = m;
                1 * this.config.max_month_events !== this.config.max_month_events || y[c] <= this.config.max_month_events ? b = y[c] * g : (this.config.max_month_events + 1) * g > m && (b = (this.config.max_month_events + 1) * g), v[c].style.height = b + this.xy.month_head_height + "px";
              }
              y[c] = (y[c - 1] || 0) + n._get_first_visible_cell(p).offsetHeight;
            }
            y.unshift(0);
            const T = this.$container.querySelector(".dhx_cal_data");
            if (T.offsetHeight < T.scrollHeight && !n._colsS.scroll_fix && n.xy.scroll_width) {
              var D = n._colsS, k = D[D.col_length], S = D.heights.slice();
              k -= n.xy.scroll_width || 0, this._calc_scale_sizes(k, this._min_date, this._max_date), n._colsS.heights = S, this.set_xy(this._els.dhx_cal_header[0], k), n._render_scales(this._els.dhx_cal_header[0]), n._render_month_scale(this._els.dhx_cal_data[0], this._get_timeunit_start(), this._min_date), D.scroll_fix = !0;
            }
          } else if (l.length || this._els.dhx_multi_day[0].style.visibility != "visible" || (y[0] = -1), l.length || y[0] == -1) {
            var f = (y[0] + 1) * g + 4, w = f, E = f + "px";
            this.config.multi_day_height_limit && (E = (w = Math.min(f, this.config.multi_day_height_limit)) + "px");
            var M = this._els.dhx_multi_day[0];
            M.style.height = E, M.style.visibility = y[0] == -1 ? "hidden" : "visible", M.style.display = y[0] == -1 ? "none" : "";
            var N = this._els.dhx_multi_day[1];
            N.style.height = E, N.style.visibility = y[0] == -1 ? "hidden" : "visible", N.style.display = y[0] == -1 ? "none" : "", N.className = y[0] ? "dhx_multi_day_icon" : "dhx_multi_day_icon_small", this._dy_shift = (y[0] + 1) * g, this.config.multi_day_height_limit && (this._dy_shift = Math.min(this.config.multi_day_height_limit, this._dy_shift)), y[0] = 0, w != f && (M.style.overflowY = "auto", N.style.position = "fixed", N.style.top = "", N.style.left = "");
          }
        }
      return l;
    }, n._get_event_sday = function(l) {
      var u = this.date.day_start(new Date(l.start_date));
      return Math.round((u.valueOf() - this._min_date.valueOf()) / 864e5);
    }, n._get_event_mapped_end_date = function(l) {
      var u = l.end_date;
      if (this.config.separate_short_events) {
        var g = (l.end_date - l.start_date) / 6e4;
        g < this._min_mapped_duration && (u = this.date.add(u, this._min_mapped_duration - g, "minute"));
      }
      return u;
    }, n._pre_render_events_line = function(l, u) {
      l.sort(function(N, T) {
        return N.start_date.valueOf() == T.start_date.valueOf() ? N.id > T.id ? 1 : -1 : N.start_date > T.start_date ? 1 : -1;
      });
      var g = [], x = [];
      this._min_mapped_duration = Math.floor(60 * this.xy.min_event_height / this.config.hour_size_px);
      for (var y = 0; y < l.length; y++) {
        var h = l[y], v = h.start_date, c = h.end_date, p = v.getHours(), m = c.getHours();
        if (h._sday = this._get_event_sday(h), this._ignores[h._sday])
          l.splice(y, 1), y--;
        else {
          if (g[h._sday] || (g[h._sday] = []), !u) {
            h._inner = !1;
            for (var b = g[h._sday]; b.length; ) {
              var D = b[b.length - 1];
              if (!(this._get_event_mapped_end_date(D).valueOf() <= h.start_date.valueOf()))
                break;
              b.splice(b.length - 1, 1);
            }
            for (var k = b.length, S = !1, f = 0; f < b.length; f++)
              if (D = b[f], this._get_event_mapped_end_date(D).valueOf() <= h.start_date.valueOf()) {
                S = !0, h._sorder = D._sorder, k = f, h._inner = !0;
                break;
              }
            if (b.length && (b[b.length - 1]._inner = !0), !S)
              if (b.length)
                if (b.length <= b[b.length - 1]._sorder) {
                  if (b[b.length - 1]._sorder)
                    for (f = 0; f < b.length; f++) {
                      for (var w = !1, E = 0; E < b.length; E++)
                        if (b[E]._sorder == f) {
                          w = !0;
                          break;
                        }
                      if (!w) {
                        h._sorder = f;
                        break;
                      }
                    }
                  else
                    h._sorder = 0;
                  h._inner = !0;
                } else {
                  var M = b[0]._sorder;
                  for (f = 1; f < b.length; f++)
                    b[f]._sorder > M && (M = b[f]._sorder);
                  h._sorder = M + 1, h._inner = !1;
                }
              else
                h._sorder = 0;
            b.splice(k, k == b.length ? 0 : 1, h), b.length > (b.max_count || 0) ? (b.max_count = b.length, h._count = b.length) : h._count = h._count ? h._count : 1;
          }
          (p < this.config.first_hour || m >= this.config.last_hour) && (x.push(h), l[y] = h = this._copy_event(h), p < this.config.first_hour && (h.start_date.setHours(this.config.first_hour), h.start_date.setMinutes(0)), m >= this.config.last_hour && (h.end_date.setMinutes(0), h.end_date.setHours(this.config.last_hour)), h.start_date > h.end_date || p == this.config.last_hour) && (l.splice(y, 1), y--);
        }
      }
      if (!u) {
        for (y = 0; y < l.length; y++)
          l[y]._count = g[l[y]._sday].max_count;
        for (y = 0; y < x.length; y++)
          x[y]._count = g[x[y]._sday].max_count;
      }
      return l;
    }, n._time_order = function(l) {
      l.sort(function(u, g) {
        return u.start_date.valueOf() == g.start_date.valueOf() ? u._timed && !g._timed ? 1 : !u._timed && g._timed ? -1 : u.id > g.id ? 1 : -1 : u.start_date > g.start_date ? 1 : -1;
      });
    }, n._is_any_multiday_cell_visible = function(l, u, g) {
      var x = this._cols.length, y = !1, h = l, v = !0, c = new Date(u);
      for (n.date.day_start(new Date(u)).valueOf() != u.valueOf() && (c = n.date.day_start(c), c = n.date.add(c, 1, "day")); h < c; ) {
        v = !1;
        var p = this.locate_holder_day(h, !1, g) % x;
        if (!this._ignores[p]) {
          y = !0;
          break;
        }
        h = n.date.add(h, 1, "day");
      }
      return v || y;
    }, n._pre_render_events_table = function(l, u) {
      this._time_order(l);
      for (var g, x = [], y = [[], [], [], [], [], [], []], h = this._colsS.heights, v = this._cols.length, c = {}, p = 0; p < l.length; p++) {
        var m = l[p], b = m.id;
        c[b] || (c[b] = { first_chunk: !0, last_chunk: !0 });
        var D = c[b], k = g || m.start_date, S = m.end_date;
        k < this._min_date && (D.first_chunk = !1, k = this._min_date), S > this._max_date && (D.last_chunk = !1, S = this._max_date);
        var f = this.locate_holder_day(k, !1, m);
        if (m._sday = f % v, !this._ignores[m._sday] || !m._timed) {
          var w = this.locate_holder_day(S, !0, m) || v;
          if (m._eday = w % v || v, m._length = w - f, m._sweek = Math.floor((this._correct_shift(k.valueOf(), 1) - this._min_date.valueOf()) / (864e5 * v)), n._is_any_multiday_cell_visible(k, S, m)) {
            var E, M = y[m._sweek];
            for (E = 0; E < M.length && !(M[E]._eday <= m._sday); E++)
              ;
            if (m._sorder && u || (m._sorder = E), m._sday + m._length <= v)
              g = null, x.push(m), M[E] = m, h[m._sweek] = M.length - 1, m._first_chunk = D.first_chunk, m._last_chunk = D.last_chunk;
            else {
              var N = this._copy_event(m);
              N.id = m.id, N._length = v - m._sday, N._eday = v, N._sday = m._sday, N._sweek = m._sweek, N._sorder = m._sorder, N.end_date = this.date.add(k, N._length, "day"), N._first_chunk = D.first_chunk, D.first_chunk && (D.first_chunk = !1), x.push(N), M[E] = N, g = N.end_date, h[m._sweek] = M.length - 1, p--;
            }
          } else
            g = null;
        }
      }
      return x;
    }, n._copy_dummy = function() {
      var l = new Date(this.start_date), u = new Date(this.end_date);
      this.start_date = l, this.end_date = u;
    }, n._copy_event = function(l) {
      return this._copy_dummy.prototype = l, new this._copy_dummy();
    }, n._rendered = [], n._reset_rendered_events = function() {
      this._rendered = [], d.invalidate();
    }, n.clear_view = function() {
      for (var l = 0; l < this._rendered.length; l++) {
        var u = this._rendered[l];
        u.parentNode && u.parentNode.removeChild(u);
      }
      this._reset_rendered_events();
    }, n.updateEvent = function(l) {
      var u = this.getEvent(l);
      this.clear_event(l), u && this.is_visible_events(u) && this.filter_event(l, u) && (this._table_view || this.config.multi_day || u._timed) && (this.config.update_render ? this.render_view_data() : this.getState().mode != "month" || this.getState().drag_id || this.isOneDayEvent(u) ? this.render_view_data([u], !0) : this.render_view_data());
    }, n.clear_event = function(l) {
      this.for_rendered(l, function(u, g) {
        u.parentNode && u.parentNode.removeChild(u), n._forget_rendered_event(u, g);
      });
    }, n._y_from_date = function(l) {
      var u = 60 * l.getHours() + l.getMinutes();
      return Math.round((60 * u * 1e3 - 60 * this.config.first_hour * 60 * 1e3) * this.config.hour_size_px / 36e5) % (24 * this.config.hour_size_px);
    }, n._calc_event_y = function(l, u) {
      u = u || 0;
      var g = 60 * l.start_date.getHours() + l.start_date.getMinutes(), x = 60 * l.end_date.getHours() + l.end_date.getMinutes() || 60 * n.config.last_hour;
      return { top: this._y_from_date(l.start_date), height: Math.max(u, (x - g) * this.config.hour_size_px / 60) };
    }, n.render_event = function(l, u, g) {
      var x = n.xy.menu_width, y = this.config.use_select_menu_space ? 0 : x;
      if (!(l._sday < 0)) {
        var h = n.locate_holder(l._sday);
        if (h) {
          u = u || h;
          var v = this._calc_event_y(l, n.xy.min_event_height), c = v.top, p = v.height, m = l._count || 1, b = l._sorder || 0;
          g = g || h.clientWidth, this.config.day_column_padding && (g -= this.config.day_column_padding);
          var D = Math.floor((g - y) / m), k = b * D + 1;
          if (l._inner || (D *= m - b), this.config.cascade_event_display) {
            const A = this.config.cascade_event_count, H = this.config.cascade_event_margin;
            let $, O = (m - b - 1) % A * H, z = b % A * H;
            m * H < g - this.config.day_column_padding ? $ = l._inner ? O / 2 : 0 : ($ = l._inner ? O / 3 : 0, k = z / 3, m * H / 2 > g - this.config.day_column_padding && ($ = l._inner ? O / A : 0, k = z / A)), D = Math.floor(g - y - k - $);
          }
          l._mode = p < 30 ? "smallest" : p < 42 ? "small" : null;
          var S = this._render_v_bar(l, y + k, c, D, p, l._text_style, n.templates.event_header(l.start_date, l.end_date, l), n.templates.event_text(l.start_date, l.end_date, l));
          if (l._mode === "smallest" ? S.classList.add("dhx_cal_event--xsmall") : l._mode === "small" && S.classList.add("dhx_cal_event--small"), this._waiAria.eventAttr(l, S), this._rendered.push(S), u.appendChild(S), k = k + parseInt(this.config.rtl ? h.style.right : h.style.left, 10) + y, this._edit_id == l.id) {
            S.style.zIndex = 1, D = Math.max(D, n.xy.editor_width), (S = document.createElement("div")).setAttribute("event_id", l.id), S.setAttribute(this.config.event_attribute, l.id), this._waiAria.eventAttr(l, S), S.className = "dhx_cal_event dhx_cal_editor", this.config.rtl && k++, this.set_xy(S, D, p, k, c), l.color && S.style.setProperty("--dhx-scheduler-event-background", l.color);
            var f = n.templates.event_class(l.start_date, l.end_date, l);
            f && (S.className += " " + f);
            var w = document.createElement("div");
            w.style.cssText += "overflow:hidden;height:100%", S.appendChild(w), this._els.dhx_cal_data[0].appendChild(S), this._rendered.push(S), w.innerHTML = "<textarea class='dhx_cal_editor'>" + l.text + "</textarea>", this._editor = w.querySelector("textarea"), n.event(this._editor, "keydown", function(A) {
              if (A.shiftKey)
                return !0;
              var H = A.keyCode;
              H == n.keys.edit_save && n.editStop(!0), H == n.keys.edit_cancel && n.editStop(!1), H != n.keys.edit_save && H != n.keys.edit_cancel || A.preventDefault && A.preventDefault();
            }), n.event(this._editor, "selectstart", function(A) {
              return A.cancelBubble = !0, !0;
            }), n._focus(this._editor, !0), this._els.dhx_cal_data[0].scrollLeft = 0;
          }
          if (this.xy.menu_width !== 0 && this._select_id == l.id) {
            this.config.cascade_event_display && this._drag_mode && (S.style.zIndex = 1);
            for (var E, M = this.config["icons_" + (this._edit_id == l.id ? "edit" : "select")], N = "", T = 0; T < M.length; T++) {
              const A = M[T];
              E = this._waiAria.eventMenuAttrString(A), N += `<div class='dhx_menu_icon ${A}' title='${this.locale.labels[A]}' ${E}></div>`;
            }
            var C = this._render_v_bar(l, k - x - 1, c, x, null, "", "<div class='dhx_menu_head'></div>", N, !0);
            l.color && C.style.setProperty("--dhx-scheduler-event-background", l.color), l.textColor && C.style.setProperty("--dhx-scheduler-event-color", l.textColor), this._els.dhx_cal_data[0].appendChild(C), this._rendered.push(C);
          }
          this.config.drag_highlight && this._drag_id == l.id && this.highlightEventPosition(l);
        }
      }
    }, n._render_v_bar = function(l, u, g, x, y, h, v, c, p) {
      var m = document.createElement("div"), b = l.id, D = p ? "dhx_cal_event dhx_cal_select_menu" : "dhx_cal_event", k = n.getState();
      k.drag_id == l.id && (D += " dhx_cal_event_drag"), k.select_id == l.id && (D += " dhx_cal_event_selected");
      var S = n.templates.event_class(l.start_date, l.end_date, l);
      S && (D = D + " " + S), this.config.cascade_event_display && (D += " dhx_cal_event_cascade");
      var f = x - 1, w = `<div event_id="${b}" ${this.config.event_attribute}="${b}" class="${D}"
				style="position:absolute; top:${g}px; ${this.config.rtl ? "right:" : "left:"}${u}px; width:${f}px; height:${y}px; ${h || ""}" 
				data-bar-start="${l.start_date.valueOf()}" data-bar-end="${l.end_date.valueOf()}">
				</div>`;
      m.innerHTML = w;
      var E = m.cloneNode(!0).firstChild;
      if (!p && n.renderEvent(E, l, x, y, v, c))
        return l.color && E.style.setProperty("--dhx-scheduler-event-background", l.color), l.textColor && E.style.setProperty("--dhx-scheduler-event-color", l.textColor), E;
      E = m.firstChild, l.color && E.style.setProperty("--dhx-scheduler-event-background", l.color), l.textColor && E.style.setProperty("--dhx-scheduler-event-color", l.textColor);
      var M = '<div class="dhx_event_move dhx_header" >&nbsp;</div>';
      M += '<div class="dhx_event_move dhx_title">' + v + "</div>", M += '<div class="dhx_body">' + c + "</div>";
      var N = "dhx_event_resize dhx_footer";
      return (p || l._drag_resize === !1) && (N = "dhx_resize_denied " + N), M += '<div class="' + N + '" style=" width:' + (p ? " margin-top:-1px;" : "") + '" ></div>', E.innerHTML = M, E;
    }, n.renderEvent = function() {
      return !1;
    }, n.locate_holder = function(l) {
      return this._mode == "day" ? this._els.dhx_cal_data[0].firstChild : this._els.dhx_cal_data[0].childNodes[l];
    }, n.locate_holder_day = function(l, u) {
      var g = Math.floor((this._correct_shift(l, 1) - this._min_date) / 864e5);
      return u && this.date.time_part(l) && g++, g;
    }, n._get_dnd_order = function(l, u, g) {
      if (!this._drag_event)
        return l;
      this._drag_event._orig_sorder ? l = this._drag_event._orig_sorder : this._drag_event._orig_sorder = l;
      for (var x = u * l; x + u > g; )
        l--, x -= u;
      return Math.max(l, 0);
    }, n._get_event_bar_pos = function(l) {
      var u = this.config.rtl, g = this._colsS, x = g[l._sday], y = g[l._eday];
      u && (x = g[g.col_length] - g[l._eday] + g[0], y = g[g.col_length] - g[l._sday] + g[0]), y == x && (y = g[l._eday + 1]);
      var h = this.xy.bar_height, v = l._sorder;
      if (l.id == this._drag_id) {
        var c = g.heights[l._sweek + 1] - g.heights[l._sweek] - this.xy.month_head_height;
        v = n._get_dnd_order(v, h, c);
      }
      var p = v * h;
      return { x, x2: y, y: g.heights[l._sweek] + (g.height ? this.xy.month_scale_height + 2 : 2) + p };
    }, n.render_event_bar = function(l) {
      var u = this._rendered_location, g = this._get_event_bar_pos(l), x = g.y, y = g.x, h = g.x2, v = "";
      if (h) {
        var c = n.config.resize_month_events && this._mode == "month" && (!l._timed || n.config.resize_month_timed), p = document.createElement("div"), m = l.hasOwnProperty("_first_chunk") && l._first_chunk, b = l.hasOwnProperty("_last_chunk") && l._last_chunk, D = c && (l._timed || m), k = c && (l._timed || b), S = !0, f = "dhx_cal_event_clear";
        l._timed && !c || (S = !1, f = "dhx_cal_event_line"), m && (f += " dhx_cal_event_line_start"), b && (f += " dhx_cal_event_line_end"), D && (v += "<div class='dhx_event_resize dhx_event_resize_start'></div>"), k && (v += "<div class='dhx_event_resize dhx_event_resize_end'></div>");
        var w = n.templates.event_class(l.start_date, l.end_date, l);
        w && (f += " " + w);
        var E = l.color ? "--dhx-scheduler-event-background:" + l.color + ";" : "", M = l.textColor ? "--dhx-scheduler-event-color:" + l.textColor + ";" : "", N = ["position:absolute", "top:" + x + "px", "left:" + y + "px", "width:" + (h - y - (S ? 1 : 0)) + "px", "height:" + (this.xy.bar_height - 2) + "px", M, E, l._text_style || ""].join(";"), T = "<div event_id='" + l.id + "' " + this.config.event_attribute + "='" + l.id + "' class='" + f + "' style='" + N + "'" + this._waiAria.eventBarAttrString(l) + ">";
        c && (T += v), n.getState().mode != "month" || l._beforeEventChangedFlag || (l = n.getEvent(l.id)), l._timed && (T += `<span class='dhx_cal_event_clear_date'>${n.templates.event_bar_date(l.start_date, l.end_date, l)}</span>`), T += "<div class='dhx_cal_event_line_content'>", T += n.templates.event_bar_text(l.start_date, l.end_date, l) + "</div>", T += "</div>", T += "</div>", p.innerHTML = T, this._rendered.push(p.firstChild), u.appendChild(p.firstChild);
      }
    }, n._locate_event = function(l) {
      for (var u = null; l && !u && l.getAttribute; )
        u = l.getAttribute(this.config.event_attribute), l = l.parentNode;
      return u;
    }, n.edit = function(l) {
      this._edit_id != l && (this.editStop(!1, l), this._edit_id = l, this.updateEvent(l));
    }, n.editStop = function(l, u) {
      if (!u || this._edit_id != u) {
        var g = this.getEvent(this._edit_id);
        g && (l && (g.text = this._editor.value), this._edit_id = null, this._editor = null, this.updateEvent(g.id), this._edit_stop_event(g, l));
      }
    }, n._edit_stop_event = function(l, u) {
      this._new_event ? (u ? this.callEvent("onEventAdded", [l.id, l]) : l && this.deleteEvent(l.id, !0), delete l.$new, this._new_event = null) : u && this.callEvent("onEventChanged", [l.id, l]);
    }, n.getEvents = function(l, u) {
      var g = [];
      for (var x in this._events) {
        var y = this._events[x];
        y && (!l && !u || y.start_date < u && y.end_date > l) && g.push(y);
      }
      return g;
    }, n.getRenderedEvent = function(l) {
      if (l) {
        for (var u = n._rendered, g = 0; g < u.length; g++) {
          var x = u[g];
          if (x.getAttribute(n.config.event_attribute) == l)
            return x;
        }
        return null;
      }
    }, n.showEvent = function(l, u) {
      l && typeof l == "object" && (u = l.mode, b = l.section, l = l.section);
      var g = typeof l == "number" || typeof l == "string" ? n.getEvent(l) : l;
      if (u = u || n._mode, g && (!this.checkEvent("onBeforeEventDisplay") || this.callEvent("onBeforeEventDisplay", [g, u]))) {
        var x = n.config.scroll_hour;
        n.config.scroll_hour = g.start_date.getHours();
        var y = n.config.preserve_scroll;
        n.config.preserve_scroll = !1;
        var h = g.color, v = g.textColor;
        if (n.config.highlight_displayed_event && (g.color = n.config.displayed_event_color, g.textColor = n.config.displayed_event_text_color), n.setCurrentView(new Date(g.start_date), u), n.config.scroll_hour = x, n.config.preserve_scroll = y, n.matrix && n.matrix[u]) {
          var c = n.getView(), p = c.y_property, m = n.getEvent(g.id);
          if (m) {
            if (!b) {
              var b = m[p];
              Array.isArray(b) ? b = b[0] : typeof b == "string" && n.config.section_delimiter && b.indexOf(n.config.section_delimiter) > -1 && (b = b.split(n.config.section_delimiter)[0]);
            }
            var D = c.getSectionTop(b), k = c.posFromDate(m.start_date), S = n.$container.querySelector(".dhx_timeline_data_wrapper");
            if (k -= (S.offsetWidth - c.dx) / 2, D = D - S.offsetHeight / 2 + c.dy / 2, c._smartRenderingEnabled())
              var f = c.attachEvent("onScroll", function() {
                w(), c.detachEvent(f);
              });
            c.scrollTo({ left: k, top: D }), c._smartRenderingEnabled() || w();
          }
        } else
          w();
        n.callEvent("onAfterEventDisplay", [g, u]);
      }
      function w() {
        g.color = h, g.textColor = v;
      }
    };
  }(i), function(n) {
    n._append_drag_marker = function(d) {
      if (!d.parentNode) {
        var l = n._els.dhx_cal_data[0].lastChild, u = n._getClassName(l);
        u.indexOf("dhx_scale_holder") < 0 && l.previousSibling && (l = l.previousSibling), u = n._getClassName(l), l && u.indexOf("dhx_scale_holder") === 0 && l.appendChild(d);
      }
    }, n._update_marker_position = function(d, l) {
      var u = n._calc_event_y(l, 0);
      d.style.top = u.top + "px", d.style.height = u.height + "px";
    }, n.highlightEventPosition = function(d) {
      var l = document.createElement("div");
      l.setAttribute("event_id", d.id), l.setAttribute(this.config.event_attribute, d.id), this._rendered.push(l), this._update_marker_position(l, d);
      var u = this.templates.drag_marker_class(d.start_date, d.end_date, d), g = this.templates.drag_marker_content(d.start_date, d.end_date, d);
      l.className = "dhx_drag_marker", u && (l.className += " " + u), g && (l.innerHTML = g), this._append_drag_marker(l);
    };
  }(i), Pa(i), Ra(i), ja(i), function(n) {
    n.getRootView = function() {
      return { view: { render: function() {
        return { tag: "div", type: 1, attrs: { style: "width:100%;height:100%;" }, hooks: { didInsert: function() {
          n.setCurrentView();
        } }, body: [{ el: this.el, type: 1 }] };
      }, init: function() {
        var d = document.createElement("DIV");
        d.id = "scheduler_" + n.uid(), d.style.width = "100%", d.style.height = "100%", d.classList.add("dhx_cal_container"), d.cmp = "grid", d.innerHTML = '<div class="dhx_cal_navline"><div class="dhx_cal_prev_button"></div><div class="dhx_cal_next_button"></div><div class="dhx_cal_today_button"></div><div class="dhx_cal_date"></div><div class="dhx_cal_tab" data-tab="day"></div><div class="dhx_cal_tab" data-tab="week"></div><div class="dhx_cal_tab" data-tab="month"></div></div><div class="dhx_cal_header"></div><div class="dhx_cal_data"></div>', n.init(d), this.el = d;
      } }, type: 4 };
    };
  }(i), Ia(i), typeof window < "u" && window.jQuery && (a = window.jQuery, o = 0, r = [], a.fn.dhx_scheduler = function(n) {
    if (typeof n != "string") {
      var d = [];
      return this.each(function() {
        if (this && this.getAttribute)
          if (this.getAttribute("dhxscheduler"))
            d.push(window[this.getAttribute("dhxscheduler")]);
          else {
            var l = "scheduler";
            o && (l = "scheduler" + (o + 1), window[l] = Scheduler.getSchedulerInstance());
            var u = window[l];
            for (var g in this.setAttribute("dhxscheduler", l), n)
              g != "data" && (u.config[g] = n[g]);
            this.getElementsByTagName("div").length || (this.innerHTML = '<div class="dhx_cal_navline"><div class="dhx_cal_prev_button"></div><div class="dhx_cal_next_button"></div><div class="dhx_cal_today_button"></div><div class="dhx_cal_date"></div><div class="dhx_cal_tab" name="day_tab" data-tab="day" style="right:204px;"></div><div class="dhx_cal_tab" name="week_tab" data-tab="week" style="right:140px;"></div><div class="dhx_cal_tab" name="month_tab" data-tab="month" style="right:76px;"></div></div><div class="dhx_cal_header"></div><div class="dhx_cal_data"></div>', this.className += " dhx_cal_container"), u.init(this, u.config.date, u.config.mode), n.data && u.parse(n.data), d.push(u), o++;
          }
      }), d.length === 1 ? d[0] : d;
    }
    if (r[n])
      return r[n].apply(this, []);
    a.error("Method " + n + " does not exist on jQuery.dhx_scheduler");
  }), function(n) {
    (function() {
      var d = n.setCurrentView, l = n.updateView, u = null, g = null, x = function(v, c) {
        var p = this;
        I.clearTimeout(g), I.clearTimeout(u);
        var m = p._date, b = p._mode;
        h(this, v, c), g = setTimeout(function() {
          n.$destroyed || (p.callEvent("onBeforeViewChange", [b, m, c || p._mode, v || p._date]) ? (l.call(p, v, c), p.callEvent("onViewChange", [p._mode, p._date]), I.clearTimeout(u), g = 0) : h(p, m, b));
        }, n.config.delay_render);
      }, y = function(v, c) {
        var p = this, m = arguments;
        h(this, v, c), I.clearTimeout(u), u = setTimeout(function() {
          n.$destroyed || g || l.apply(p, m);
        }, n.config.delay_render);
      };
      function h(v, c, p) {
        c && (v._date = c), p && (v._mode = p);
      }
      n.attachEvent("onSchedulerReady", function() {
        n.config.delay_render ? (n.setCurrentView = x, n.updateView = y) : (n.setCurrentView = d, n.updateView = l);
      });
    })();
  }(i), function(n) {
    n.createDataProcessor = function(d) {
      var l, u;
      d instanceof Function ? l = d : d.hasOwnProperty("router") ? l = d.router : d.hasOwnProperty("event") && (l = d), u = l ? "CUSTOM" : d.mode || "REST-JSON";
      var g = new ct(d.url);
      return g.init(n), g.setTransactionMode({ mode: u, router: l }, d.batchUpdate), g;
    }, n.DataProcessor = ct;
  }(i), function(n) {
    n.attachEvent("onSchedulerReady", function() {
      typeof dhtmlxError < "u" && window.dhtmlxError.catchError("LoadXML", function(d, l, u) {
        var g = u[0].responseText;
        switch (n.config.ajax_error) {
          case "alert":
            I.alert(g);
            break;
          case "console":
            I.console.log(g);
        }
      });
    });
  }(i);
  const s = new Fa(Ua);
  i.i18n = { addLocale: s.addLocale, setLocale: function(n) {
    if (typeof n == "string") {
      var d = s.getLocale(n);
      d || (d = s.getLocale("en")), i.locale = d;
    } else if (n)
      if (i.locale)
        for (var l in n)
          n[l] && typeof n[l] == "object" ? (i.locale[l] || (i.locale[l] = {}), i.mixin(i.locale[l], n[l], !0)) : i.locale[l] = n[l];
      else
        i.locale = n;
    var u = i.locale.labels;
    u.dhx_save_btn = u.icon_save, u.dhx_cancel_btn = u.icon_cancel, u.dhx_delete_btn = u.icon_delete, i.$container && i.get_elements();
  }, getLocale: s.getLocale }, i.i18n.setLocale("en"), i.ext = {}, wa(i);
  const _ = {};
  return i.plugins = function(n) {
    return function(l, u, g) {
      const x = [];
      for (const y in l)
        if (l[y]) {
          const h = y.toLowerCase();
          u[h] && u[h].forEach(function(v) {
            const c = v.toLowerCase();
            l[c] || x.push(c);
          }), x.push(h);
        }
      return x.sort(function(y, h) {
        const v = g[y] || 0, c = g[h] || 0;
        return v > c ? 1 : v < c ? -1 : 0;
      }), x;
    }(n, { treetimeline: ["timeline"], daytimeline: ["timeline"], outerdrag: ["legacy"] }, { legacy: 1, limit: 1, timeline: 2, daytimeline: 3, treetimeline: 3, outerdrag: 6 }).forEach(function(l) {
      if (!_[l]) {
        const u = e.getExtension(l);
        if (!u)
          throw new Error("unknown plugin " + l);
        u(i), _[l] = !0;
      }
    }), _;
  }, i.plugins({ all_timed: "short" }), i;
}
class Ja {
  constructor(i) {
    this._extensions = {};
    for (const t in i)
      this._extensions[t] = i[t];
  }
  addExtension(i, t) {
    this._extensions[i] = t;
  }
  getExtension(i) {
    return this._extensions[i];
  }
}
typeof dhtmlx < "u" && dhtmlx.attaches && (dhtmlx.attaches.attachScheduler = function(e, i, t, a) {
  t = t || '<div class="dhx_cal_tab" name="day_tab" data-tab="day" style="right:204px;"></div><div class="dhx_cal_tab" name="week_tab" data-tab="week" style="right:140px;"></div><div class="dhx_cal_tab" name="month_tab" data-tab="month" style="right:76px;"></div>';
  var o = document.createElement("DIV");
  return o.id = "dhxSchedObj_" + this._genStr(12), o.innerHTML = '<div id="' + o.id + '" class="dhx_cal_container" style="width:100%; height:100%;"><div class="dhx_cal_navline"><div class="dhx_cal_prev_button"></div><div class="dhx_cal_next_button"></div><div class="dhx_cal_today_button"></div><div class="dhx_cal_date"></div>' + t + '</div><div class="dhx_cal_header"></div><div class="dhx_cal_data"></div></div>', document.body.appendChild(o.firstChild), this.attachObject(o.id, !1, !0), this.vs[this.av].sched = a, this.vs[this.av].schedId = o.id, a.setSizes = a.updateView, a.destructor = function() {
  }, a.init(o.id, e, i), this.vs[this._viewRestore()].sched;
});
function $t(e) {
  e._inited_multisection_copies || (e.attachEvent("onEventIdChange", function(i, t) {
    var a = this._multisection_copies;
    if (a && a[i] && !a[t]) {
      var o = a[i];
      delete a[i], a[t] = o;
    }
  }), e._inited_multisection_copies = !0), e._register_copies_array = function(i) {
    for (var t = 0; t < i.length; t++)
      this._register_copy(i[t]);
  }, e._register_copy = function(i) {
    if (this._multisection_copies) {
      this._multisection_copies[i.id] || (this._multisection_copies[i.id] = {});
      var t = i[this._get_section_property()];
      this._multisection_copies[i.id][t] = i;
    }
  }, e._get_copied_event = function(i, t) {
    if (!this._multisection_copies[i])
      return null;
    if (this._multisection_copies[i][t])
      return this._multisection_copies[i][t];
    var a = this._multisection_copies[i];
    if (e._drag_event && e._drag_event._orig_section && a[e._drag_event._orig_section])
      return a[e._drag_event._orig_section];
    var o = 1 / 0, r = null;
    for (var s in a)
      a[s]._sorder < o && (r = a[s], o = a[s]._sorder);
    return r;
  }, e._clear_copied_events = function() {
    this._multisection_copies = {};
  }, e._restore_render_flags = function(i) {
    for (var t = this._get_section_property(), a = 0; a < i.length; a++) {
      var o = i[a], r = e._get_copied_event(o.id, o[t]);
      if (r)
        for (var s in r)
          s.indexOf("_") === 0 && (o[s] = r[s]);
    }
  };
}
const et = { from_scheduler: null, to_scheduler: null, drag_data: null, drag_placeholder: null, delete_dnd_holder: function() {
  var e = this.drag_placeholder;
  e && (e.parentNode && e.parentNode.removeChild(e), document.body.className = document.body.className.replace(" dhx_no_select", ""), this.drag_placeholder = null);
}, copy_event_node: function(e, i) {
  for (var t = null, a = 0; a < i._rendered.length; a++) {
    var o = i._rendered[a];
    if (o.getAttribute(i.config.event_attribute) == e.id || o.getAttribute(i.config.event_attribute) == i._drag_id) {
      (t = o.cloneNode(!0)).style.position = t.style.top = t.style.left = "";
      break;
    }
  }
  return t || document.createElement("div");
}, create_dnd_holder: function(e, i) {
  if (this.drag_placeholder)
    return this.drag_placeholder;
  var t = document.createElement("div"), a = i.templates.event_outside(e.start_date, e.end_date, e);
  return a ? t.innerHTML = a : t.appendChild(this.copy_event_node(e, i)), t.className = "dhx_drag_placeholder", t.style.position = "absolute", this.drag_placeholder = t, document.body.appendChild(t), document.body.className += " dhx_no_select", t;
}, move_dnd_holder: function(e) {
  var i = { x: e.clientX, y: e.clientY };
  if (this.create_dnd_holder(this.drag_data.ev, this.from_scheduler), this.drag_placeholder) {
    var t = i.x, a = i.y, o = document.documentElement, r = document.body, s = this.drag_placeholder;
    s.style.left = 10 + t + (o && o.scrollLeft || r && r.scrollLeft || 0) - (o.clientLeft || 0) + "px", s.style.top = 10 + a + (o && o.scrollTop || r && r.scrollTop || 0) - (o.clientTop || 0) + "px";
  }
}, clear_scheduler_dnd: function(e) {
  e._drag_id = e._drag_pos = e._drag_mode = e._drag_event = e._new_event = null;
}, stop_drag: function(e) {
  e && this.clear_scheduler_dnd(e), this.delete_dnd_holder(), this.drag_data = null;
}, inject_into_scheduler: function(e, i, t) {
  e._count = 1, e._sorder = 0, e.event_pid && e.event_pid != "0" && (e.event_pid = null, e.rec_type = e.rec_pattern = "", e.event_length = 0), i._drag_event = e, i._events[e.id] = e, i._drag_id = e.id, i._drag_mode = "move", t && i._on_mouse_move(t);
}, start_dnd: function(e) {
  if (e.config.drag_out) {
    this.from_scheduler = e, this.to_scheduler = e;
    var i = this.drag_data = {};
    i.ev = e._drag_event, i.orig_id = e._drag_event.id;
  }
}, land_into_scheduler: function(e, i) {
  if (!e.config.drag_in)
    return this.move_dnd_holder(i), !1;
  var t = this.drag_data, a = e._lame_clone(t.ev);
  if (e != this.from_scheduler) {
    a.id = e.uid();
    var o = a.end_date - a.start_date;
    a.start_date = new Date(e.getState().min_date), a.end_date = new Date(a.start_date.valueOf() + o);
  } else
    a.id = this.drag_data.orig_id, a._dhx_changed = !0;
  return this.drag_data.target_id = a.id, !!e.callEvent("onBeforeEventDragIn", [a.id, a, i]) && (this.to_scheduler = e, this.inject_into_scheduler(a, e, i), this.delete_dnd_holder(), e.updateView(), e.callEvent("onEventDragIn", [a.id, a, i]), !0);
}, drag_from_scheduler: function(e, i) {
  if (this.drag_data && e._drag_id && e.config.drag_out) {
    if (!e.callEvent("onBeforeEventDragOut", [e._drag_id, e._drag_event, i]))
      return !1;
    this.to_scheduler == e && (this.to_scheduler = null), this.create_dnd_holder(this.drag_data.ev, e);
    var t = e._drag_id;
    return this.drag_data.target_id = null, delete e._events[t], this.clear_scheduler_dnd(e), e.updateEvent(t), e.callEvent("onEventDragOut", [t, this.drag_data.ev, i]), !0;
  }
  return !1;
}, reset_event: function(e, i) {
  this.inject_into_scheduler(e, i), this.stop_drag(i), i.updateView();
}, move_permanently: function(e, i, t, a) {
  a.callEvent("onEventAdded", [i.id, i]), this.inject_into_scheduler(e, t), this.stop_drag(t), e.event_pid && e.event_pid != "0" ? (t.callEvent("onConfirmedBeforeEventDelete", [e.id]), t.updateEvent(i.event_pid)) : t.deleteEvent(e.id), t.updateView(), a.updateView();
} };
let ht = !1;
const ra = [];
function ia(e) {
  e.attachEvent("onSchedulerReady", function() {
    (function(i) {
      i.event(document.body, "mousemove", function(t) {
        var a = et, o = a.target_scheduler;
        if (o)
          if (a.from_scheduler) {
            if (!o._drag_id) {
              var r = a.to_scheduler;
              r && !a.drag_from_scheduler(r, t) || a.land_into_scheduler(o, t);
            }
          } else
            o.getState().drag_mode == "move" && o.config.drag_out && a.start_dnd(o);
        else
          a.from_scheduler && (a.to_scheduler ? a.drag_from_scheduler(a.to_scheduler, t) : a.move_dnd_holder(t));
        a.target_scheduler = null;
      }), i.event(document.body, "mouseup", function(t) {
        var a = et, o = a.from_scheduler, r = a.to_scheduler;
        if (o)
          if (r && o == r)
            o.updateEvent(a.drag_data.target_id);
          else if (r && o !== r) {
            var s = a.drag_data.ev, _ = r.getEvent(a.drag_data.target_id);
            o.callEvent("onEventDropOut", [s.id, s, r, t]) ? a.move_permanently(s, _, o, r) : a.reset_event(s, o);
          } else
            s = a.drag_data.ev, o.callEvent("onEventDropOut", [s.id, s, null, t]) && a.reset_event(s, o);
        a.stop_drag(), a.current_scheduler = a.from_scheduler = a.to_scheduler = null;
      });
    })(e), ht = !0;
  }, { once: !0 }), e.attachEvent("onDestroy", function() {
    ht = !1;
    const i = ra.pop();
    i && ia(i);
  }, { once: !0 });
}
function Xa(e) {
  (function() {
    var i = [];
    function t() {
      return !!i.length;
    }
    function a(_) {
      setTimeout(function() {
        if (e.$destroyed)
          return !0;
        t() || function(n, d) {
          for (; n && n != d; )
            n = n.parentNode;
          return n == d;
        }(document.activeElement, e.$container) || e.focus();
      }, 1);
    }
    function o(_) {
      var n = (_ = _ || window.event).currentTarget;
      n == i[i.length - 1] && e.$keyboardNavigation.trapFocus(n, _);
    }
    if (e.attachEvent("onLightbox", function() {
      var _;
      _ = e.getLightbox(), e.eventRemove(_, "keydown", o), e.event(_, "keydown", o), i.push(_);
    }), e.attachEvent("onAfterLightbox", function() {
      var _ = i.pop();
      _ && e.eventRemove(_, "keydown", o), a();
    }), e.attachEvent("onAfterQuickInfo", function() {
      a();
    }), !e._keyNavMessagePopup) {
      e._keyNavMessagePopup = !0;
      var r = null, s = null;
      const _ = [];
      e.attachEvent("onMessagePopup", function(n) {
        for (r = document.activeElement, s = r; s && e._getClassName(s).indexOf("dhx_cal_data") < 0; )
          s = s.parentNode;
        s && (s = s.parentNode), e.eventRemove(n, "keydown", o), e.event(n, "keydown", o), _.push(n);
      }), e.attachEvent("onAfterMessagePopup", function() {
        var n = _.pop();
        n && e.eventRemove(n, "keydown", o), setTimeout(function() {
          if (e.$destroyed)
            return !0;
          for (var d = document.activeElement; d && e._getClassName(d).indexOf("dhx_cal_light") < 0; )
            d = d.parentNode;
          d || (r && r.parentNode ? r.focus() : s && s.parentNode && s.focus(), r = null, s = null);
        }, 1);
      });
    }
    e.$keyboardNavigation.isModal = t;
  })();
}
function Ka(e) {
  e._temp_key_scope = function() {
    e.config.key_nav = !0, e.$keyboardNavigation._pasteDate = null, e.$keyboardNavigation._pasteSection = null;
    var i = null, t = {};
    function a(s) {
      s = s || window.event, t.x = s.clientX, t.y = s.clientY;
    }
    function o() {
      for (var s, _, n = document.elementFromPoint(t.x, t.y); n && n != e._obj; )
        n = n.parentNode;
      return s = n == e._obj, _ = e.$keyboardNavigation.dispatcher.isEnabled(), s || _;
    }
    function r(s) {
      return e._lame_copy({}, s);
    }
    document.body ? e.event(document.body, "mousemove", a) : e.event(window, "load", function() {
      e.event(document.body, "mousemove", a);
    }), e.attachEvent("onMouseMove", function(s, _) {
      var n = e.getState();
      if (n.mode && n.min_date) {
        var d = e.getActionData(_);
        e.$keyboardNavigation._pasteDate = d.date, e.$keyboardNavigation._pasteSection = d.section;
      }
    }), e._make_pasted_event = function(s) {
      var _ = e.$keyboardNavigation._pasteDate, n = e.$keyboardNavigation._pasteSection, d = s.end_date - s.start_date, l = r(s);
      if (function(g) {
        delete g.rec_type, delete g.rec_pattern, delete g.event_pid, delete g.event_length;
      }(l), l.start_date = new Date(_), l.end_date = new Date(l.start_date.valueOf() + d), n) {
        var u = e._get_section_property();
        e.config.multisection && s[u] && e.isMultisectionEvent && e.isMultisectionEvent(s) ? l[u] = s[u] : l[u] = n;
      }
      return l;
    }, e._do_paste = function(s, _, n) {
      e.callEvent("onBeforeEventPasted", [s, _, n]) !== !1 && (e.addEvent(_), e.callEvent("onEventPasted", [s, _, n]));
    }, e._is_key_nav_active = function() {
      return !(!this._is_initialized() || this._is_lightbox_open() || !this.config.key_nav);
    }, e.event(document, "keydown", function(s) {
      (s.ctrlKey || s.metaKey) && s.keyCode == 86 && e._buffer_event && !e.$keyboardNavigation.dispatcher.isEnabled() && (e.$keyboardNavigation.dispatcher.isActive = o());
    }), e._key_nav_copy_paste = function(s) {
      if (!e._is_key_nav_active())
        return !0;
      if (s.keyCode == 37 || s.keyCode == 39) {
        s.cancelBubble = !0;
        var _ = e.date.add(e._date, s.keyCode == 37 ? -1 : 1, e._mode);
        return e.setCurrentView(_), !0;
      }
      var n, d = (n = e.$keyboardNavigation.dispatcher.getActiveNode()) && n.eventId ? n.eventId : e._select_id;
      if ((s.ctrlKey || s.metaKey) && s.keyCode == 67)
        return d && (e._buffer_event = r(e.getEvent(d)), i = !0, e.callEvent("onEventCopied", [e.getEvent(d)])), !0;
      if ((s.ctrlKey || s.metaKey) && s.keyCode == 88 && d) {
        i = !1;
        var l = e._buffer_event = r(e.getEvent(d));
        e.updateEvent(l.id), e.callEvent("onEventCut", [l]);
      }
      if ((s.ctrlKey || s.metaKey) && s.keyCode == 86 && o()) {
        if (l = (l = e._buffer_event ? e.getEvent(e._buffer_event.id) : e._buffer_event) || e._buffer_event) {
          var u = e._make_pasted_event(l);
          i ? (u.id = e.uid(), e._do_paste(i, u, l)) : e.callEvent("onBeforeEventChanged", [u, s, !1, l]) && (e._do_paste(i, u, l), i = !0);
        }
        return !0;
      }
    };
  }, e._temp_key_scope();
}
function Ga(e) {
  e.$keyboardNavigation.attachSchedulerHandlers = function() {
    var i, t = e.$keyboardNavigation.dispatcher, a = function(n) {
      if (e.config.key_nav)
        return t.keyDownHandler(n);
    }, o = function() {
      t.keepScrollPosition(function() {
        t.focusGlobalNode();
      });
    };
    e.attachEvent("onDataRender", function() {
      e.config.key_nav && t.isEnabled() && !e.getState().editor_id && (clearTimeout(i), i = setTimeout(function() {
        if (e.$destroyed)
          return !0;
        t.isEnabled() || t.enable(), r();
      }));
    });
    var r = function() {
      if (t.isEnabled()) {
        var n = t.getActiveNode();
        n && (n.isValid() || (n = n.fallback()), !n || n instanceof e.$keyboardNavigation.MinicalButton || n instanceof e.$keyboardNavigation.MinicalCell || t.keepScrollPosition(function() {
          n.focus(!0);
        }));
      }
    };
    function s(n) {
      if (!e.config.key_nav)
        return !0;
      const d = e.getView();
      let l = !1;
      if (e.getState().mode === "month")
        l = e.$keyboardNavigation.isChildOf(n.target || n.srcElement, e.$container.querySelector(".dhx_cal_month_table"));
      else if (d && d.layout === "timeline")
        l = e.$keyboardNavigation.isChildOf(n.target || n.srcElement, e.$container.querySelector(".dhx_timeline_data_col"));
      else {
        const x = e.$container.querySelectorAll(".dhx_scale_holder");
        l = Array.from(x).some((y) => y === n.target.parentNode);
      }
      var u, g = e.getActionData(n);
      e._locate_event(n.target || n.srcElement) ? u = new e.$keyboardNavigation.Event(e._locate_event(n.target || n.srcElement)) : l && (u = new e.$keyboardNavigation.TimeSlot(), g.date && l && (u = u.nextSlot(new e.$keyboardNavigation.TimeSlot(g.date, null, g.section)))), u && (t.isEnabled() ? g.date && l && t.delay(function() {
        t.setActiveNode(u);
      }) : t.activeNode = u);
    }
    e.attachEvent("onSchedulerReady", function() {
      var n = e.$container;
      e.eventRemove(document, "keydown", a), e.eventRemove(n, "mousedown", s), e.eventRemove(n, "focus", o), e.config.key_nav ? (e.event(document, "keydown", a), e.event(n, "mousedown", s), e.event(n, "focus", o), n.setAttribute("tabindex", "0")) : n.removeAttribute("tabindex");
    });
    var _ = e.updateEvent;
    e.updateEvent = function(n) {
      var d = _.apply(this, arguments);
      if (e.config.key_nav && t.isEnabled() && e.getState().select_id == n) {
        var l = new e.$keyboardNavigation.Event(n);
        e.getState().lightbox_id || function(u) {
          if (e.config.key_nav && t.isEnabled()) {
            var g = u, x = new e.$keyboardNavigation.Event(g.eventId);
            if (!x.isValid()) {
              var y = x.start || g.start, h = x.end || g.end, v = x.section || g.section;
              (x = new e.$keyboardNavigation.TimeSlot(y, h, v)).isValid() || (x = new e.$keyboardNavigation.TimeSlot());
            }
            t.setActiveNode(x);
            var c = t.getActiveNode();
            c && c.getNode && document.activeElement != c.getNode() && t.focusNode(t.getActiveNode());
          }
        }(l);
      }
      return d;
    }, e.attachEvent("onEventDeleted", function(n) {
      return e.config.key_nav && t.isEnabled() && t.getActiveNode().eventId == n && t.setActiveNode(new e.$keyboardNavigation.TimeSlot()), !0;
    }), e.attachEvent("onClearAll", function() {
      if (!e.config.key_nav)
        return !0;
      t.isEnabled() && t.getActiveNode() instanceof e.$keyboardNavigation.Event && t.setActiveNode(new e.$keyboardNavigation.TimeSlot());
    });
  };
}
function ut(e, i, t) {
  return this.catches || (this.catches = []), this;
}
ut.prototype.catchError = function(e, i) {
  this.catches[e] = i;
}, ut.prototype.throwError = function(e, i, t) {
  return this.catches[e] ? this.catches[e](e, i, t) : this.catches.ALL ? this.catches.ALL(e, i, t) : (global.alert("Error type: " + arguments[0] + `
Description: ` + arguments[1]), null);
};
class Za {
  constructor(i) {
    this.map = null, this._markers = [], this.scheduler = i;
  }
  onEventClick(i) {
    if (this._markers && this._markers.length > 0) {
      for (let t = 0; t < this._markers.length; t++)
        if (i.id == this._markers[t].event.id) {
          let a = this.settings.zoom_after_resolve || this.settings.initial_zoom;
          i.lat && i.lng ? (this.map.setCenter({ lat: i.lat, lng: i.lng }), this.map.setZoom(a)) : (this.map.setCenter({ lat: this.settings.error_position.lat, lng: this.settings.error_position.lng }), this.map.setZoom(a)), google.maps.event.trigger(this._markers[t].marker, "click");
        }
    }
  }
  initialize(i, t) {
    this.settings = t;
    let a = this.scheduler, o = { center: { lat: t.initial_position.lat, lng: t.initial_position.lng }, zoom: t.initial_zoom, mapId: i.id, scrollwheel: !0, mapTypeId: t.type };
    if (this.map === null)
      this.map = new google.maps.Map(i, o);
    else {
      let r = this.map;
      i.appendChild(this.map.__gm.messageOverlay), i.appendChild(this.map.__gm.outerContainer), setTimeout(function() {
        r.setOptions({ container: i.id });
      }, 500);
    }
    google.maps.event.addListener(this.map, "dblclick", function(r) {
      const s = new google.maps.Geocoder();
      if (!a.config.readonly && a.config.dblclick_create) {
        let _ = r.latLng;
        s.geocode({ latLng: _ }, function(n, d) {
          d == google.maps.GeocoderStatus.OK ? (_ = n[0].geometry.location, a.addEventNow({ lat: _.lat(), lng: _.lng(), event_location: n[0].formatted_address, start_date: a.getState().date, end_date: a.date.add(a.getState().date, a.config.time_step, "minute") })) : console.error("Geocode was not successful for the following reason: " + d);
        });
      }
    });
  }
  destroy(i) {
    for (google.maps.event.clearInstanceListeners(window), google.maps.event.clearInstanceListeners(document), google.maps.event.clearInstanceListeners(i); i.firstChild; )
      i.firstChild.remove();
    i.innerHTML = "";
  }
  async addEventMarker(i) {
    let t = { title: i.text, position: {}, map: {} };
    i.lat && i.lng ? t.position = { lat: i.lat, lng: i.lng } : t.position = { lat: this.settings.error_position.lat, lng: this.settings.error_position.lng };
    const { AdvancedMarkerElement: a } = await google.maps.importLibrary("marker");
    let o;
    this.scheduler.ext.mapView.createMarker ? (t.map = this.map, o = this.scheduler.ext.mapView.createMarker(t)) : (o = new a(t), o.map = this.map), o.setMap(this.map), i["!nativeeditor_status"] == "true_deleted" && o.setMap(null), google.maps.event.addListener(o, "click", () => {
      this.infoWindow && this.infoWindow.close(), this.infoWindow = new google.maps.InfoWindow({ maxWidth: this.settings.info_window_max_width }), this.infoWindow.setContent(this.scheduler.templates.map_info_content(i)), this.infoWindow.open({ anchor: o, map: this.map });
    });
    let r = { event: i, ...t, marker: o };
    this._markers.push(r);
  }
  removeEventMarker(i) {
    for (let t = 0; t < this._markers.length; t++)
      i == this._markers[t].event.id && (this._markers[t].marker.setVisible(!1), this._markers[t].marker.setMap(null), this._markers[t].marker.setPosition(null), this._markers[t].marker = null, this._markers.splice(t, 1), t--);
  }
  updateEventMarker(i) {
    for (let t = 0; t < this._markers.length; t++)
      if (this._markers[t].event.id == i.id) {
        this._markers[t].event = i, this._markers[t].position.lat = i.lat, this._markers[t].position.lng = i.lng, this._markers[t].text = i.text;
        let a = new google.maps.LatLng(i.lat, i.lng);
        this._markers[t].marker.setPosition(a);
      }
  }
  clearEventMarkers() {
    if (this._markers.length > 0) {
      for (let i = 0; i < this._markers.length; i++)
        this._markers[i].marker.setMap(null);
      this._markers = [];
    }
  }
  setView(i, t, a) {
    this.map.setCenter({ lat: i, lng: t }), this.map.setZoom(a);
  }
  async resolveAddress(i) {
    const t = new google.maps.Geocoder();
    return await new Promise((a) => {
      t.geocode({ address: i }, function(o, r) {
        r == google.maps.GeocoderStatus.OK ? a({ lat: o[0].geometry.location.lat(), lng: o[0].geometry.location.lng() }) : (console.error("Geocode was not successful for the following reason: " + r), a({}));
      });
    });
  }
}
class Qa {
  constructor(i) {
    this.map = null, this._markers = [], this.scheduler = i;
  }
  onEventClick(i) {
    if (this._markers && this._markers.length > 0)
      for (let t = 0; t < this._markers.length; t++)
        i.id == this._markers[t].event.id && (this._markers[t].marker.openPopup(), this._markers[t].marker.closeTooltip(), i.lat && i.lng ? this.setView(i.lat, i.lng, this.settings.zoom_after_resolve || this.settings.initial_zoom) : this.setView(this.settings.error_position.lat, this.settings.error_position.lng, this.settings.zoom_after_resolve || this.settings.initial_zoom));
  }
  initialize(i, t) {
    let a = this.scheduler, o = document.createElement("div");
    o.className = "mapWrapper", o.id = "mapWrapper", o.style.width = i.style.width, o.style.height = i.style.height, i.appendChild(o);
    let r = L.map(o, { center: L.latLng(t.initial_position.lat, t.initial_position.lng), zoom: t.initial_zoom, keyboard: !1 });
    L.tileLayer("http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(r), r.on("dblclick", async function(s) {
      let _ = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${s.latlng.lat}&lon=${s.latlng.lng}&format=json`, { method: "GET", headers: { "Accept-Language": "en" } }).then((n) => n.json());
      if (_.address) {
        let n = _.address.country;
        a.addEventNow({ lat: s.latlng.lat, lng: s.latlng.lng, event_location: n, start_date: a.getState().date, end_date: a.date.add(a.getState().date, a.config.time_step, "minute") });
      } else
        console.error("unable recieve a position of the event", _.error);
    }), this.map = r, this.settings = t;
  }
  destroy(i) {
    for (this.map.remove(); i.firstChild; )
      i.firstChild.remove();
    i.innerHTML = "";
  }
  addEventMarker(i) {
    const t = L.icon({ iconUrl: "https://unpkg.com/leaflet@1.0.3/dist/images/marker-icon.png", iconSize: [25, 41], shadowSize: [30, 65], iconAnchor: [12, 41], shadowAnchor: [7, 65] });
    let a = { minWidth: 180, maxWidth: this.settings.info_window_max_width };
    const o = L.popup(a).setContent(this.scheduler.templates.map_info_content(i)), r = L.tooltip().setContent(i.text);
    let s = [i.lat, i.lng];
    i.lat && i.lng || (s = [this.settings.error_position.lat, this.settings.error_position.lng]);
    const _ = { event: i, marker: L.marker(s, { icon: t }).bindPopup(o).bindTooltip(r).addTo(this.map) };
    this._markers.push(_);
  }
  removeEventMarker(i) {
    for (let t = 0; t < this._markers.length; t++)
      i == this._markers[t].event.id && (this.map.removeLayer(this._markers[t].marker), this._markers.splice(t, 1), t--);
  }
  updateEventMarker(i) {
    for (let t = 0; t < this._markers.length; t++)
      this._markers[t].event.id == i.id && (this._markers[t].event = i, i.lat && i.lng ? this._markers[t].marker.setLatLng([i.lat, i.lng]) : this._markers[t].marker.setLatLng([this.settings.error_position.lat, this.settings.error_position.lng]));
  }
  clearEventMarkers() {
    if (this._markers) {
      for (let i = 0; i < this._markers.length; i++)
        this.map.removeLayer(this._markers[i].marker);
      this._markers = [];
    }
  }
  setView(i, t, a) {
    this.map.setView([i, t], a);
  }
  async resolveAddress(i) {
    let t = {}, a = await fetch(`https://nominatim.openstreetmap.org/search?q=${i}&format=json`, { method: "GET", headers: { "Accept-Language": "en" } }).then((o) => o.json());
    return a && a.length ? (t.lat = +a[0].lat, t.lng = +a[0].lon) : console.error(`Unable recieve a position of the event's location: ${i}`), t;
  }
}
class en {
  constructor(i) {
    this.map = null, this._markers = [], this.scheduler = i;
  }
  onEventClick(i) {
    if (this._markers && this._markers.length > 0)
      for (let t = 0; t < this._markers.length; t++) {
        const a = this._markers[t].marker.getPopup();
        a.isOpen() && a.remove(), i.id == this._markers[t].event.id && (this._markers[t].marker.togglePopup(), i.lat && i.lng ? this.setView(i.lat, i.lng, this.settings.zoom_after_resolve || this.settings.initial_zoom) : this.setView(this.settings.error_position.lat, this.settings.error_position.lng, this.settings.zoom_after_resolve || this.settings.initial_zoom));
      }
  }
  initialize(i, t) {
    let a = this.scheduler;
    mapboxgl.accessToken = t.accessToken;
    const o = new mapboxgl.Map({ container: i, center: [t.initial_position.lng, t.initial_position.lat], zoom: t.initial_zoom + 1 });
    o.on("dblclick", async function(r) {
      let s = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${r.lngLat.lng},${r.lngLat.lat}.json?access_token=${t.accessToken}`).then((_) => _.json());
      if (s.features) {
        let _ = s.features[0].place_name;
        a.addEventNow({ lat: r.lngLat.lat, lng: r.lngLat.lng, event_location: _, start_date: a.getState().date, end_date: a.date.add(a.getState().date, a.config.time_step, "minute") });
      } else
        console.error("unable recieve a position of the event");
    }), this.map = o, this.settings = t;
  }
  destroy(i) {
    for (this.map.remove(); i.firstChild; )
      i.firstChild.remove();
    i.innerHTML = "";
  }
  addEventMarker(i) {
    let t = [i.lng, i.lat];
    i.lat && i.lng || (t = [this.settings.error_position.lng, this.settings.error_position.lat]);
    const a = new mapboxgl.Popup({ offset: 25, focusAfterOpen: !1 }).setMaxWidth(`${this.settings.info_window_max_width}px`).setHTML(this.scheduler.templates.map_info_content(i)), o = { event: i, marker: new mapboxgl.Marker().setLngLat(t).setPopup(a).addTo(this.map) };
    this._markers.push(o);
  }
  removeEventMarker(i) {
    for (let t = 0; t < this._markers.length; t++)
      i == this._markers[t].event.id && (this._markers[t].marker.remove(), this._markers.splice(t, 1), t--);
  }
  updateEventMarker(i) {
    for (let t = 0; t < this._markers.length; t++)
      this._markers[t].event.id == i.id && (this._markers[t].event = i, i.lat && i.lng ? this._markers[t].marker.setLngLat([i.lng, i.lat]) : this._markers[t].marker.setLngLat([this.settings.error_position.lng, this.settings.error_position.lat]));
  }
  clearEventMarkers() {
    for (let i = 0; i < this._markers.length; i++)
      this._markers[i].marker.remove();
    this._markers = [];
  }
  setView(i, t, a) {
    this.map.setCenter([t, i]), this.map.setZoom(a);
  }
  async resolveAddress(i) {
    let t = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${i}.json?access_token=${this.settings.accessToken}`).then((o) => o.json()), a = {};
    return t && t.features.length ? (a.lng = t.features[0].center[0], a.lat = t.features[0].center[1]) : console.error(`Unable recieve a position of the event's location: ${i}`), a;
  }
}
var ft = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"], se = function() {
  function e(i, t) {
    if (t === 0)
      throw new Error("Can't create weekday with n == 0");
    this.weekday = i, this.n = t;
  }
  return e.fromStr = function(i) {
    return new e(ft.indexOf(i));
  }, e.prototype.nth = function(i) {
    return this.n === i ? this : new e(this.weekday, i);
  }, e.prototype.equals = function(i) {
    return this.weekday === i.weekday && this.n === i.n;
  }, e.prototype.toString = function() {
    var i = ft[this.weekday];
    return this.n && (i = (this.n > 0 ? "+" : "") + String(this.n) + i), i;
  }, e.prototype.getJsWeekday = function() {
    return this.weekday === 6 ? 0 : this.weekday + 1;
  }, e;
}(), Q = function(e) {
  return e != null;
}, we = function(e) {
  return typeof e == "number";
}, Ht = function(e) {
  return typeof e == "string" && ft.includes(e);
}, ce = Array.isArray, Ee = function(e, i) {
  i === void 0 && (i = e), arguments.length === 1 && (i = e, e = 0);
  for (var t = [], a = e; a < i; a++)
    t.push(a);
  return t;
}, J = function(e, i) {
  var t = 0, a = [];
  if (ce(e))
    for (; t < i; t++)
      a[t] = [].concat(e);
  else
    for (; t < i; t++)
      a[t] = e;
  return a;
}, tn = function(e) {
  return ce(e) ? e : [e];
};
function Ie(e, i, t) {
  t === void 0 && (t = " ");
  var a = String(e);
  return i |= 0, a.length > i ? String(a) : ((i -= a.length) > t.length && (t += J(t, i / t.length)), t.slice(0, i) + String(a));
}
var fe = function(e, i) {
  var t = e % i;
  return t * i < 0 ? t + i : t;
}, _t = function(e, i) {
  return { div: Math.floor(e / i), mod: fe(e, i) };
}, ke = function(e) {
  return !Q(e) || e.length === 0;
}, te = function(e) {
  return !ke(e);
}, K = function(e, i) {
  return te(e) && e.indexOf(i) !== -1;
}, Pe = function(e, i, t, a, o, r) {
  return a === void 0 && (a = 0), o === void 0 && (o = 0), r === void 0 && (r = 0), new Date(Date.UTC(e, i - 1, t, a, o, r));
}, an = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], oa = 864e5, sa = Pe(1970, 1, 1), nn = [6, 0, 1, 2, 3, 4, 5], Xe = function(e) {
  return e % 4 == 0 && e % 100 != 0 || e % 400 == 0;
}, _a = function(e) {
  return e instanceof Date;
}, Ke = function(e) {
  return _a(e) && !isNaN(e.getTime());
}, pt = function(e) {
  return i = sa, t = e.getTime() - i.getTime(), Math.round(t / oa);
  var i, t;
}, da = function(e) {
  return new Date(sa.getTime() + e * oa);
}, rn = function(e) {
  var i = e.getUTCMonth();
  return i === 1 && Xe(e.getUTCFullYear()) ? 29 : an[i];
}, Fe = function(e) {
  return nn[e.getUTCDay()];
}, zt = function(e, i) {
  var t = Pe(e, i + 1, 1);
  return [Fe(t), rn(t)];
}, la = function(e, i) {
  return i = i || e, new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate(), i.getHours(), i.getMinutes(), i.getSeconds(), i.getMilliseconds()));
}, gt = function(e) {
  return new Date(e.getTime());
}, qt = function(e) {
  for (var i = [], t = 0; t < e.length; t++)
    i.push(gt(e[t]));
  return i;
}, Ge = function(e) {
  e.sort(function(i, t) {
    return i.getTime() - t.getTime();
  });
}, wt = function(e, i) {
  i === void 0 && (i = !0);
  var t = new Date(e);
  return [Ie(t.getUTCFullYear().toString(), 4, "0"), Ie(t.getUTCMonth() + 1, 2, "0"), Ie(t.getUTCDate(), 2, "0"), "T", Ie(t.getUTCHours(), 2, "0"), Ie(t.getUTCMinutes(), 2, "0"), Ie(t.getUTCSeconds(), 2, "0"), i ? "Z" : ""].join("");
}, kt = function(e) {
  var i = /^(\d{4})(\d{2})(\d{2})(T(\d{2})(\d{2})(\d{2})Z?)?$/.exec(e);
  if (!i)
    throw new Error("Invalid UNTIL value: ".concat(e));
  return new Date(Date.UTC(parseInt(i[1], 10), parseInt(i[2], 10) - 1, parseInt(i[3], 10), parseInt(i[5], 10) || 0, parseInt(i[6], 10) || 0, parseInt(i[7], 10) || 0));
}, Pt = function(e, i) {
  return e.toLocaleString("sv-SE", { timeZone: i }).replace(" ", "T") + "Z";
}, Ye = function() {
  function e(i, t) {
    this.minDate = null, this.maxDate = null, this._result = [], this.total = 0, this.method = i, this.args = t, i === "between" ? (this.maxDate = t.inc ? t.before : new Date(t.before.getTime() - 1), this.minDate = t.inc ? t.after : new Date(t.after.getTime() + 1)) : i === "before" ? this.maxDate = t.inc ? t.dt : new Date(t.dt.getTime() - 1) : i === "after" && (this.minDate = t.inc ? t.dt : new Date(t.dt.getTime() + 1));
  }
  return e.prototype.accept = function(i) {
    ++this.total;
    var t = this.minDate && i < this.minDate, a = this.maxDate && i > this.maxDate;
    if (this.method === "between") {
      if (t)
        return !0;
      if (a)
        return !1;
    } else if (this.method === "before") {
      if (a)
        return !1;
    } else if (this.method === "after")
      return !!t || (this.add(i), !1);
    return this.add(i);
  }, e.prototype.add = function(i) {
    return this._result.push(i), !0;
  }, e.prototype.getValue = function() {
    var i = this._result;
    switch (this.method) {
      case "all":
      case "between":
        return i;
      default:
        return i.length ? i[i.length - 1] : null;
    }
  }, e.prototype.clone = function() {
    return new e(this.method, this.args);
  }, e;
}(), mt = function(e, i) {
  return mt = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(t, a) {
    t.__proto__ = a;
  } || function(t, a) {
    for (var o in a)
      Object.prototype.hasOwnProperty.call(a, o) && (t[o] = a[o]);
  }, mt(e, i);
};
function Et(e, i) {
  if (typeof i != "function" && i !== null)
    throw new TypeError("Class extends value " + String(i) + " is not a constructor or null");
  function t() {
    this.constructor = e;
  }
  mt(e, i), e.prototype = i === null ? Object.create(i) : (t.prototype = i.prototype, new t());
}
var he = function() {
  return he = Object.assign || function(e) {
    for (var i, t = 1, a = arguments.length; t < a; t++)
      for (var o in i = arguments[t])
        Object.prototype.hasOwnProperty.call(i, o) && (e[o] = i[o]);
    return e;
  }, he.apply(this, arguments);
};
function j(e, i, t) {
  if (t || arguments.length === 2)
    for (var a, o = 0, r = i.length; o < r; o++)
      !a && o in i || (a || (a = Array.prototype.slice.call(i, 0, o)), a[o] = i[o]);
  return e.concat(a || Array.prototype.slice.call(i));
}
var X, Rt = function(e) {
  function i(t, a, o) {
    var r = e.call(this, t, a) || this;
    return r.iterator = o, r;
  }
  return Et(i, e), i.prototype.add = function(t) {
    return !!this.iterator(t, this._result.length) && (this._result.push(t), !0);
  }, i;
}(Ye), tt = { dayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], tokens: { SKIP: /^[ \r\n\t]+|^\.$/, number: /^[1-9][0-9]*/, numberAsText: /^(one|two|three)/i, every: /^every/i, "day(s)": /^days?/i, "weekday(s)": /^weekdays?/i, "week(s)": /^weeks?/i, "hour(s)": /^hours?/i, "minute(s)": /^minutes?/i, "month(s)": /^months?/i, "year(s)": /^years?/i, on: /^(on|in)/i, at: /^(at)/i, the: /^the/i, first: /^first/i, second: /^second/i, third: /^third/i, nth: /^([1-9][0-9]*)(\.|th|nd|rd|st)/i, last: /^last/i, for: /^for/i, "time(s)": /^times?/i, until: /^(un)?til/i, monday: /^mo(n(day)?)?/i, tuesday: /^tu(e(s(day)?)?)?/i, wednesday: /^we(d(n(esday)?)?)?/i, thursday: /^th(u(r(sday)?)?)?/i, friday: /^fr(i(day)?)?/i, saturday: /^sa(t(urday)?)?/i, sunday: /^su(n(day)?)?/i, january: /^jan(uary)?/i, february: /^feb(ruary)?/i, march: /^mar(ch)?/i, april: /^apr(il)?/i, may: /^may/i, june: /^june?/i, july: /^july?/i, august: /^aug(ust)?/i, september: /^sep(t(ember)?)?/i, october: /^oct(ober)?/i, november: /^nov(ember)?/i, december: /^dec(ember)?/i, comma: /^(,\s*|(and|or)\s*)+/i } }, jt = function(e, i) {
  return e.indexOf(i) !== -1;
}, on = function(e) {
  return e.toString();
}, sn = function(e, i, t) {
  return "".concat(i, " ").concat(t, ", ").concat(e);
}, Ne = function() {
  function e(i, t, a, o) {
    if (t === void 0 && (t = on), a === void 0 && (a = tt), o === void 0 && (o = sn), this.text = [], this.language = a || tt, this.gettext = t, this.dateFormatter = o, this.rrule = i, this.options = i.options, this.origOptions = i.origOptions, this.origOptions.bymonthday) {
      var r = [].concat(this.options.bymonthday), s = [].concat(this.options.bynmonthday);
      r.sort(function(l, u) {
        return l - u;
      }), s.sort(function(l, u) {
        return u - l;
      }), this.bymonthday = r.concat(s), this.bymonthday.length || (this.bymonthday = null);
    }
    if (Q(this.origOptions.byweekday)) {
      var _ = ce(this.origOptions.byweekday) ? this.origOptions.byweekday : [this.origOptions.byweekday], n = String(_);
      this.byweekday = { allWeeks: _.filter(function(l) {
        return !l.n;
      }), someWeeks: _.filter(function(l) {
        return !!l.n;
      }), isWeekdays: n.indexOf("MO") !== -1 && n.indexOf("TU") !== -1 && n.indexOf("WE") !== -1 && n.indexOf("TH") !== -1 && n.indexOf("FR") !== -1 && n.indexOf("SA") === -1 && n.indexOf("SU") === -1, isEveryDay: n.indexOf("MO") !== -1 && n.indexOf("TU") !== -1 && n.indexOf("WE") !== -1 && n.indexOf("TH") !== -1 && n.indexOf("FR") !== -1 && n.indexOf("SA") !== -1 && n.indexOf("SU") !== -1 };
      var d = function(l, u) {
        return l.weekday - u.weekday;
      };
      this.byweekday.allWeeks.sort(d), this.byweekday.someWeeks.sort(d), this.byweekday.allWeeks.length || (this.byweekday.allWeeks = null), this.byweekday.someWeeks.length || (this.byweekday.someWeeks = null);
    } else
      this.byweekday = null;
  }
  return e.isFullyConvertible = function(i) {
    if (!(i.options.freq in e.IMPLEMENTED) || i.origOptions.until && i.origOptions.count)
      return !1;
    for (var t in i.origOptions) {
      if (jt(["dtstart", "tzid", "wkst", "freq"], t))
        return !0;
      if (!jt(e.IMPLEMENTED[i.options.freq], t))
        return !1;
    }
    return !0;
  }, e.prototype.isFullyConvertible = function() {
    return e.isFullyConvertible(this.rrule);
  }, e.prototype.toString = function() {
    var i = this.gettext;
    if (!(this.options.freq in e.IMPLEMENTED))
      return i("RRule error: Unable to fully convert this rrule to text");
    if (this.text = [i("every")], this[R.FREQUENCIES[this.options.freq]](), this.options.until) {
      this.add(i("until"));
      var t = this.options.until;
      this.add(this.dateFormatter(t.getUTCFullYear(), this.language.monthNames[t.getUTCMonth()], t.getUTCDate()));
    } else
      this.options.count && this.add(i("for")).add(this.options.count.toString()).add(this.plural(this.options.count) ? i("times") : i("time"));
    return this.isFullyConvertible() || this.add(i("(~ approximate)")), this.text.join("");
  }, e.prototype.HOURLY = function() {
    var i = this.gettext;
    this.options.interval !== 1 && this.add(this.options.interval.toString()), this.add(this.plural(this.options.interval) ? i("hours") : i("hour"));
  }, e.prototype.MINUTELY = function() {
    var i = this.gettext;
    this.options.interval !== 1 && this.add(this.options.interval.toString()), this.add(this.plural(this.options.interval) ? i("minutes") : i("minute"));
  }, e.prototype.DAILY = function() {
    var i = this.gettext;
    this.options.interval !== 1 && this.add(this.options.interval.toString()), this.byweekday && this.byweekday.isWeekdays ? this.add(this.plural(this.options.interval) ? i("weekdays") : i("weekday")) : this.add(this.plural(this.options.interval) ? i("days") : i("day")), this.origOptions.bymonth && (this.add(i("in")), this._bymonth()), this.bymonthday ? this._bymonthday() : this.byweekday ? this._byweekday() : this.origOptions.byhour && this._byhour();
  }, e.prototype.WEEKLY = function() {
    var i = this.gettext;
    this.options.interval !== 1 && this.add(this.options.interval.toString()).add(this.plural(this.options.interval) ? i("weeks") : i("week")), this.byweekday && this.byweekday.isWeekdays ? this.options.interval === 1 ? this.add(this.plural(this.options.interval) ? i("weekdays") : i("weekday")) : this.add(i("on")).add(i("weekdays")) : this.byweekday && this.byweekday.isEveryDay ? this.add(this.plural(this.options.interval) ? i("days") : i("day")) : (this.options.interval === 1 && this.add(i("week")), this.origOptions.bymonth && (this.add(i("in")), this._bymonth()), this.bymonthday ? this._bymonthday() : this.byweekday && this._byweekday(), this.origOptions.byhour && this._byhour());
  }, e.prototype.MONTHLY = function() {
    var i = this.gettext;
    this.origOptions.bymonth ? (this.options.interval !== 1 && (this.add(this.options.interval.toString()).add(i("months")), this.plural(this.options.interval) && this.add(i("in"))), this._bymonth()) : (this.options.interval !== 1 && this.add(this.options.interval.toString()), this.add(this.plural(this.options.interval) ? i("months") : i("month"))), this.bymonthday ? this._bymonthday() : this.byweekday && this.byweekday.isWeekdays ? this.add(i("on")).add(i("weekdays")) : this.byweekday && this._byweekday();
  }, e.prototype.YEARLY = function() {
    var i = this.gettext;
    this.origOptions.bymonth ? (this.options.interval !== 1 && (this.add(this.options.interval.toString()), this.add(i("years"))), this._bymonth()) : (this.options.interval !== 1 && this.add(this.options.interval.toString()), this.add(this.plural(this.options.interval) ? i("years") : i("year"))), this.bymonthday ? this._bymonthday() : this.byweekday && this._byweekday(), this.options.byyearday && this.add(i("on the")).add(this.list(this.options.byyearday, this.nth, i("and"))).add(i("day")), this.options.byweekno && this.add(i("in")).add(this.plural(this.options.byweekno.length) ? i("weeks") : i("week")).add(this.list(this.options.byweekno, void 0, i("and")));
  }, e.prototype._bymonthday = function() {
    var i = this.gettext;
    this.byweekday && this.byweekday.allWeeks ? this.add(i("on")).add(this.list(this.byweekday.allWeeks, this.weekdaytext, i("or"))).add(i("the")).add(this.list(this.bymonthday, this.nth, i("or"))) : this.add(i("on the")).add(this.list(this.bymonthday, this.nth, i("and")));
  }, e.prototype._byweekday = function() {
    var i = this.gettext;
    this.byweekday.allWeeks && !this.byweekday.isWeekdays && this.add(i("on")).add(this.list(this.byweekday.allWeeks, this.weekdaytext)), this.byweekday.someWeeks && (this.byweekday.allWeeks && this.add(i("and")), this.add(i("on the")).add(this.list(this.byweekday.someWeeks, this.weekdaytext, i("and"))));
  }, e.prototype._byhour = function() {
    var i = this.gettext;
    this.add(i("at")).add(this.list(this.origOptions.byhour, void 0, i("and")));
  }, e.prototype._bymonth = function() {
    this.add(this.list(this.options.bymonth, this.monthtext, this.gettext("and")));
  }, e.prototype.nth = function(i) {
    var t;
    i = parseInt(i.toString(), 10);
    var a = this.gettext;
    if (i === -1)
      return a("last");
    var o = Math.abs(i);
    switch (o) {
      case 1:
      case 21:
      case 31:
        t = o + a("st");
        break;
      case 2:
      case 22:
        t = o + a("nd");
        break;
      case 3:
      case 23:
        t = o + a("rd");
        break;
      default:
        t = o + a("th");
    }
    return i < 0 ? t + " " + a("last") : t;
  }, e.prototype.monthtext = function(i) {
    return this.language.monthNames[i - 1];
  }, e.prototype.weekdaytext = function(i) {
    var t = we(i) ? (i + 1) % 7 : i.getJsWeekday();
    return (i.n ? this.nth(i.n) + " " : "") + this.language.dayNames[t];
  }, e.prototype.plural = function(i) {
    return i % 100 != 1;
  }, e.prototype.add = function(i) {
    return this.text.push(" "), this.text.push(i), this;
  }, e.prototype.list = function(i, t, a, o) {
    var r = this;
    o === void 0 && (o = ","), ce(i) || (i = [i]), t = t || function(_) {
      return _.toString();
    };
    var s = function(_) {
      return t && t.call(r, _);
    };
    return a ? function(_, n, d) {
      for (var l = "", u = 0; u < _.length; u++)
        u !== 0 && (u === _.length - 1 ? l += " " + d + " " : l += n + " "), l += _[u];
      return l;
    }(i.map(s), o, a) : i.map(s).join(o + " ");
  }, e;
}(), _n = function() {
  function e(i) {
    this.done = !0, this.rules = i;
  }
  return e.prototype.start = function(i) {
    return this.text = i, this.done = !1, this.nextSymbol();
  }, e.prototype.isDone = function() {
    return this.done && this.symbol === null;
  }, e.prototype.nextSymbol = function() {
    var i, t;
    this.symbol = null, this.value = null;
    do {
      if (this.done)
        return !1;
      for (var a in i = null, this.rules) {
        var o = this.rules[a].exec(this.text);
        o && (i === null || o[0].length > i[0].length) && (i = o, t = a);
      }
      if (i != null && (this.text = this.text.substr(i[0].length), this.text === "" && (this.done = !0)), i == null)
        return this.done = !0, this.symbol = null, void (this.value = null);
    } while (t === "SKIP");
    return this.symbol = t, this.value = i, !0;
  }, e.prototype.accept = function(i) {
    if (this.symbol === i) {
      if (this.value) {
        var t = this.value;
        return this.nextSymbol(), t;
      }
      return this.nextSymbol(), !0;
    }
    return !1;
  }, e.prototype.acceptNumber = function() {
    return this.accept("number");
  }, e.prototype.expect = function(i) {
    if (this.accept(i))
      return !0;
    throw new Error("expected " + i + " but found " + this.symbol);
  }, e;
}();
function ca(e, i) {
  i === void 0 && (i = tt);
  var t = {}, a = new _n(i.tokens);
  return a.start(e) ? (function() {
    a.expect("every");
    var l = a.acceptNumber();
    if (l && (t.interval = parseInt(l[0], 10)), a.isDone())
      throw new Error("Unexpected end");
    switch (a.symbol) {
      case "day(s)":
        t.freq = R.DAILY, a.nextSymbol() && (r(), d());
        break;
      case "weekday(s)":
        t.freq = R.WEEKLY, t.byweekday = [R.MO, R.TU, R.WE, R.TH, R.FR], a.nextSymbol(), r(), d();
        break;
      case "week(s)":
        t.freq = R.WEEKLY, a.nextSymbol() && (o(), r(), d());
        break;
      case "hour(s)":
        t.freq = R.HOURLY, a.nextSymbol() && (o(), d());
        break;
      case "minute(s)":
        t.freq = R.MINUTELY, a.nextSymbol() && (o(), d());
        break;
      case "month(s)":
        t.freq = R.MONTHLY, a.nextSymbol() && (o(), d());
        break;
      case "year(s)":
        t.freq = R.YEARLY, a.nextSymbol() && (o(), d());
        break;
      case "monday":
      case "tuesday":
      case "wednesday":
      case "thursday":
      case "friday":
      case "saturday":
      case "sunday":
        t.freq = R.WEEKLY;
        var u = a.symbol.substr(0, 2).toUpperCase();
        if (t.byweekday = [R[u]], !a.nextSymbol())
          return;
        for (; a.accept("comma"); ) {
          if (a.isDone())
            throw new Error("Unexpected end");
          var g = _();
          if (!g)
            throw new Error("Unexpected symbol " + a.symbol + ", expected weekday");
          t.byweekday.push(R[g]), a.nextSymbol();
        }
        r(), function() {
          a.accept("on"), a.accept("the");
          var y = n();
          if (y)
            for (t.bymonthday = [y], a.nextSymbol(); a.accept("comma"); ) {
              if (!(y = n()))
                throw new Error("Unexpected symbol " + a.symbol + "; expected monthday");
              t.bymonthday.push(y), a.nextSymbol();
            }
        }(), d();
        break;
      case "january":
      case "february":
      case "march":
      case "april":
      case "may":
      case "june":
      case "july":
      case "august":
      case "september":
      case "october":
      case "november":
      case "december":
        if (t.freq = R.YEARLY, t.bymonth = [s()], !a.nextSymbol())
          return;
        for (; a.accept("comma"); ) {
          if (a.isDone())
            throw new Error("Unexpected end");
          var x = s();
          if (!x)
            throw new Error("Unexpected symbol " + a.symbol + ", expected month");
          t.bymonth.push(x), a.nextSymbol();
        }
        o(), d();
        break;
      default:
        throw new Error("Unknown symbol");
    }
  }(), t) : null;
  function o() {
    var l = a.accept("on"), u = a.accept("the");
    if (l || u)
      do {
        var g = n(), x = _(), y = s();
        if (g)
          x ? (a.nextSymbol(), t.byweekday || (t.byweekday = []), t.byweekday.push(R[x].nth(g))) : (t.bymonthday || (t.bymonthday = []), t.bymonthday.push(g), a.accept("day(s)"));
        else if (x)
          a.nextSymbol(), t.byweekday || (t.byweekday = []), t.byweekday.push(R[x]);
        else if (a.symbol === "weekday(s)")
          a.nextSymbol(), t.byweekday || (t.byweekday = [R.MO, R.TU, R.WE, R.TH, R.FR]);
        else if (a.symbol === "week(s)") {
          a.nextSymbol();
          var h = a.acceptNumber();
          if (!h)
            throw new Error("Unexpected symbol " + a.symbol + ", expected week number");
          for (t.byweekno = [parseInt(h[0], 10)]; a.accept("comma"); ) {
            if (!(h = a.acceptNumber()))
              throw new Error("Unexpected symbol " + a.symbol + "; expected monthday");
            t.byweekno.push(parseInt(h[0], 10));
          }
        } else {
          if (!y)
            return;
          a.nextSymbol(), t.bymonth || (t.bymonth = []), t.bymonth.push(y);
        }
      } while (a.accept("comma") || a.accept("the") || a.accept("on"));
  }
  function r() {
    if (a.accept("at"))
      do {
        var l = a.acceptNumber();
        if (!l)
          throw new Error("Unexpected symbol " + a.symbol + ", expected hour");
        for (t.byhour = [parseInt(l[0], 10)]; a.accept("comma"); ) {
          if (!(l = a.acceptNumber()))
            throw new Error("Unexpected symbol " + a.symbol + "; expected hour");
          t.byhour.push(parseInt(l[0], 10));
        }
      } while (a.accept("comma") || a.accept("at"));
  }
  function s() {
    switch (a.symbol) {
      case "january":
        return 1;
      case "february":
        return 2;
      case "march":
        return 3;
      case "april":
        return 4;
      case "may":
        return 5;
      case "june":
        return 6;
      case "july":
        return 7;
      case "august":
        return 8;
      case "september":
        return 9;
      case "october":
        return 10;
      case "november":
        return 11;
      case "december":
        return 12;
      default:
        return !1;
    }
  }
  function _() {
    switch (a.symbol) {
      case "monday":
      case "tuesday":
      case "wednesday":
      case "thursday":
      case "friday":
      case "saturday":
      case "sunday":
        return a.symbol.substr(0, 2).toUpperCase();
      default:
        return !1;
    }
  }
  function n() {
    switch (a.symbol) {
      case "last":
        return a.nextSymbol(), -1;
      case "first":
        return a.nextSymbol(), 1;
      case "second":
        return a.nextSymbol(), a.accept("last") ? -2 : 2;
      case "third":
        return a.nextSymbol(), a.accept("last") ? -3 : 3;
      case "nth":
        var l = parseInt(a.value[1], 10);
        if (l < -366 || l > 366)
          throw new Error("Nth out of range: " + l);
        return a.nextSymbol(), a.accept("last") ? -l : l;
      default:
        return !1;
    }
  }
  function d() {
    if (a.symbol === "until") {
      var l = Date.parse(a.text);
      if (!l)
        throw new Error("Cannot parse until date:" + a.text);
      t.until = new Date(l);
    } else
      a.accept("for") && (t.count = parseInt(a.value[0], 10), a.expect("number"));
  }
}
function dt(e) {
  return e < X.HOURLY;
}
(function(e) {
  e[e.YEARLY = 0] = "YEARLY", e[e.MONTHLY = 1] = "MONTHLY", e[e.WEEKLY = 2] = "WEEKLY", e[e.DAILY = 3] = "DAILY", e[e.HOURLY = 4] = "HOURLY", e[e.MINUTELY = 5] = "MINUTELY", e[e.SECONDLY = 6] = "SECONDLY";
})(X || (X = {}));
var dn = function(e, i) {
  return i === void 0 && (i = tt), new R(ca(e, i) || void 0);
}, Ve = ["count", "until", "interval", "byweekday", "bymonthday", "bymonth"];
Ne.IMPLEMENTED = [], Ne.IMPLEMENTED[X.HOURLY] = Ve, Ne.IMPLEMENTED[X.MINUTELY] = Ve, Ne.IMPLEMENTED[X.DAILY] = ["byhour"].concat(Ve), Ne.IMPLEMENTED[X.WEEKLY] = Ve, Ne.IMPLEMENTED[X.MONTHLY] = Ve, Ne.IMPLEMENTED[X.YEARLY] = ["byweekno", "byyearday"].concat(Ve);
var ln = Ne.isFullyConvertible, at = function() {
  function e(i, t, a, o) {
    this.hour = i, this.minute = t, this.second = a, this.millisecond = o || 0;
  }
  return e.prototype.getHours = function() {
    return this.hour;
  }, e.prototype.getMinutes = function() {
    return this.minute;
  }, e.prototype.getSeconds = function() {
    return this.second;
  }, e.prototype.getMilliseconds = function() {
    return this.millisecond;
  }, e.prototype.getTime = function() {
    return 1e3 * (60 * this.hour * 60 + 60 * this.minute + this.second) + this.millisecond;
  }, e;
}(), cn = function(e) {
  function i(t, a, o, r, s, _, n) {
    var d = e.call(this, r, s, _, n) || this;
    return d.year = t, d.month = a, d.day = o, d;
  }
  return Et(i, e), i.fromDate = function(t) {
    return new this(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), t.getUTCHours(), t.getUTCMinutes(), t.getUTCSeconds(), t.valueOf() % 1e3);
  }, i.prototype.getWeekday = function() {
    return Fe(new Date(this.getTime()));
  }, i.prototype.getTime = function() {
    return new Date(Date.UTC(this.year, this.month - 1, this.day, this.hour, this.minute, this.second, this.millisecond)).getTime();
  }, i.prototype.getDay = function() {
    return this.day;
  }, i.prototype.getMonth = function() {
    return this.month;
  }, i.prototype.getYear = function() {
    return this.year;
  }, i.prototype.addYears = function(t) {
    this.year += t;
  }, i.prototype.addMonths = function(t) {
    if (this.month += t, this.month > 12) {
      var a = Math.floor(this.month / 12), o = fe(this.month, 12);
      this.month = o, this.year += a, this.month === 0 && (this.month = 12, --this.year);
    }
  }, i.prototype.addWeekly = function(t, a) {
    a > this.getWeekday() ? this.day += -(this.getWeekday() + 1 + (6 - a)) + 7 * t : this.day += -(this.getWeekday() - a) + 7 * t, this.fixDay();
  }, i.prototype.addDaily = function(t) {
    this.day += t, this.fixDay();
  }, i.prototype.addHours = function(t, a, o) {
    for (a && (this.hour += Math.floor((23 - this.hour) / t) * t); ; ) {
      this.hour += t;
      var r = _t(this.hour, 24), s = r.div, _ = r.mod;
      if (s && (this.hour = _, this.addDaily(s)), ke(o) || K(o, this.hour))
        break;
    }
  }, i.prototype.addMinutes = function(t, a, o, r) {
    for (a && (this.minute += Math.floor((1439 - (60 * this.hour + this.minute)) / t) * t); ; ) {
      this.minute += t;
      var s = _t(this.minute, 60), _ = s.div, n = s.mod;
      if (_ && (this.minute = n, this.addHours(_, !1, o)), (ke(o) || K(o, this.hour)) && (ke(r) || K(r, this.minute)))
        break;
    }
  }, i.prototype.addSeconds = function(t, a, o, r, s) {
    for (a && (this.second += Math.floor((86399 - (3600 * this.hour + 60 * this.minute + this.second)) / t) * t); ; ) {
      this.second += t;
      var _ = _t(this.second, 60), n = _.div, d = _.mod;
      if (n && (this.second = d, this.addMinutes(n, !1, o, r)), (ke(o) || K(o, this.hour)) && (ke(r) || K(r, this.minute)) && (ke(s) || K(s, this.second)))
        break;
    }
  }, i.prototype.fixDay = function() {
    if (!(this.day <= 28)) {
      var t = zt(this.year, this.month - 1)[1];
      if (!(this.day <= t))
        for (; this.day > t; ) {
          if (this.day -= t, ++this.month, this.month === 13 && (this.month = 1, ++this.year, this.year > 9999))
            return;
          t = zt(this.year, this.month - 1)[1];
        }
    }
  }, i.prototype.add = function(t, a) {
    var o = t.freq, r = t.interval, s = t.wkst, _ = t.byhour, n = t.byminute, d = t.bysecond;
    switch (o) {
      case X.YEARLY:
        return this.addYears(r);
      case X.MONTHLY:
        return this.addMonths(r);
      case X.WEEKLY:
        return this.addWeekly(r, s);
      case X.DAILY:
        return this.addDaily(r);
      case X.HOURLY:
        return this.addHours(r, a, _);
      case X.MINUTELY:
        return this.addMinutes(r, a, _, n);
      case X.SECONDLY:
        return this.addSeconds(r, a, _, n, d);
    }
  }, i;
}(at);
function ha(e) {
  for (var i = [], t = 0, a = Object.keys(e); t < a.length; t++) {
    var o = a[t];
    K($n, o) || i.push(o), _a(e[o]) && !Ke(e[o]) && i.push(o);
  }
  if (i.length)
    throw new Error("Invalid options: " + i.join(", "));
  return he({}, e);
}
function hn(e) {
  var i = he(he({}, Dt), ha(e));
  if (Q(i.byeaster) && (i.freq = R.YEARLY), !Q(i.freq) || !R.FREQUENCIES[i.freq])
    throw new Error("Invalid frequency: ".concat(i.freq, " ").concat(e.freq));
  if (i.dtstart || (i.dtstart = new Date((/* @__PURE__ */ new Date()).setMilliseconds(0))), Q(i.wkst) ? we(i.wkst) || (i.wkst = i.wkst.weekday) : i.wkst = R.MO.weekday, Q(i.bysetpos)) {
    we(i.bysetpos) && (i.bysetpos = [i.bysetpos]);
    for (var t = 0; t < i.bysetpos.length; t++)
      if ((r = i.bysetpos[t]) === 0 || !(r >= -366 && r <= 366))
        throw new Error("bysetpos must be between 1 and 366, or between -366 and -1");
  }
  if (!(i.byweekno || te(i.byweekno) || te(i.byyearday) || i.bymonthday || te(i.bymonthday) || Q(i.byweekday) || Q(i.byeaster)))
    switch (i.freq) {
      case R.YEARLY:
        i.bymonth || (i.bymonth = i.dtstart.getUTCMonth() + 1), i.bymonthday = i.dtstart.getUTCDate();
        break;
      case R.MONTHLY:
        i.bymonthday = i.dtstart.getUTCDate();
        break;
      case R.WEEKLY:
        i.byweekday = [Fe(i.dtstart)];
    }
  if (Q(i.bymonth) && !ce(i.bymonth) && (i.bymonth = [i.bymonth]), Q(i.byyearday) && !ce(i.byyearday) && we(i.byyearday) && (i.byyearday = [i.byyearday]), Q(i.bymonthday))
    if (ce(i.bymonthday)) {
      var a = [], o = [];
      for (t = 0; t < i.bymonthday.length; t++) {
        var r;
        (r = i.bymonthday[t]) > 0 ? a.push(r) : r < 0 && o.push(r);
      }
      i.bymonthday = a, i.bynmonthday = o;
    } else
      i.bymonthday < 0 ? (i.bynmonthday = [i.bymonthday], i.bymonthday = []) : (i.bynmonthday = [], i.bymonthday = [i.bymonthday]);
  else
    i.bymonthday = [], i.bynmonthday = [];
  if (Q(i.byweekno) && !ce(i.byweekno) && (i.byweekno = [i.byweekno]), Q(i.byweekday))
    if (we(i.byweekday))
      i.byweekday = [i.byweekday], i.bynweekday = null;
    else if (Ht(i.byweekday))
      i.byweekday = [se.fromStr(i.byweekday).weekday], i.bynweekday = null;
    else if (i.byweekday instanceof se)
      !i.byweekday.n || i.freq > R.MONTHLY ? (i.byweekday = [i.byweekday.weekday], i.bynweekday = null) : (i.bynweekday = [[i.byweekday.weekday, i.byweekday.n]], i.byweekday = null);
    else {
      var s = [], _ = [];
      for (t = 0; t < i.byweekday.length; t++) {
        var n = i.byweekday[t];
        we(n) ? s.push(n) : Ht(n) ? s.push(se.fromStr(n).weekday) : !n.n || i.freq > R.MONTHLY ? s.push(n.weekday) : _.push([n.weekday, n.n]);
      }
      i.byweekday = te(s) ? s : null, i.bynweekday = te(_) ? _ : null;
    }
  else
    i.bynweekday = null;
  return Q(i.byhour) ? we(i.byhour) && (i.byhour = [i.byhour]) : i.byhour = i.freq < R.HOURLY ? [i.dtstart.getUTCHours()] : null, Q(i.byminute) ? we(i.byminute) && (i.byminute = [i.byminute]) : i.byminute = i.freq < R.MINUTELY ? [i.dtstart.getUTCMinutes()] : null, Q(i.bysecond) ? we(i.bysecond) && (i.bysecond = [i.bysecond]) : i.bysecond = i.freq < R.SECONDLY ? [i.dtstart.getUTCSeconds()] : null, { parsedOptions: i };
}
function vt(e) {
  var i = e.split(`
`).map(un).filter(function(t) {
    return t !== null;
  });
  return he(he({}, i[0]), i[1]);
}
function nt(e) {
  var i = {}, t = /DTSTART(?:;TZID=([^:=]+?))?(?::|=)([^;\s]+)/i.exec(e);
  if (!t)
    return i;
  var a = t[1], o = t[2];
  return a && (i.tzid = a), i.dtstart = kt(o), i;
}
function un(e) {
  if (!(e = e.replace(/^\s+|\s+$/, "")).length)
    return null;
  var i = /^([A-Z]+?)[:;]/.exec(e.toUpperCase());
  if (!i)
    return It(e);
  var t = i[1];
  switch (t.toUpperCase()) {
    case "RRULE":
    case "EXRULE":
      return It(e);
    case "DTSTART":
      return nt(e);
    default:
      throw new Error("Unsupported RFC prop ".concat(t, " in ").concat(e));
  }
}
function It(e) {
  var i = nt(e.replace(/^RRULE:/i, ""));
  return e.replace(/^(?:RRULE|EXRULE):/i, "").split(";").forEach(function(t) {
    var a = t.split("="), o = a[0], r = a[1];
    switch (o.toUpperCase()) {
      case "FREQ":
        i.freq = X[r.toUpperCase()];
        break;
      case "WKST":
        i.wkst = me[r.toUpperCase()];
        break;
      case "COUNT":
      case "INTERVAL":
      case "BYSETPOS":
      case "BYMONTH":
      case "BYMONTHDAY":
      case "BYYEARDAY":
      case "BYWEEKNO":
      case "BYHOUR":
      case "BYMINUTE":
      case "BYSECOND":
        var s = function(d) {
          return d.indexOf(",") !== -1 ? d.split(",").map(Vt) : Vt(d);
        }(r), _ = o.toLowerCase();
        i[_] = s;
        break;
      case "BYWEEKDAY":
      case "BYDAY":
        i.byweekday = function(d) {
          var l = d.split(",");
          return l.map(function(u) {
            if (u.length === 2)
              return me[u];
            var g = u.match(/^([+-]?\d{1,2})([A-Z]{2})$/);
            if (!g || g.length < 3)
              throw new SyntaxError("Invalid weekday string: ".concat(u));
            var x = Number(g[1]), y = g[2], h = me[y].weekday;
            return new se(h, x);
          });
        }(r);
        break;
      case "DTSTART":
      case "TZID":
        var n = nt(e);
        i.tzid = n.tzid, i.dtstart = n.dtstart;
        break;
      case "UNTIL":
        i.until = kt(r);
        break;
      case "BYEASTER":
        i.byeaster = Number(r);
        break;
      default:
        throw new Error("Unknown RRULE property '" + o + "'");
    }
  }), i;
}
function Vt(e) {
  return /^[+-]?\d+$/.test(e) ? Number(e) : e;
}
var rt = function() {
  function e(i, t) {
    if (isNaN(i.getTime()))
      throw new RangeError("Invalid date passed to DateWithZone");
    this.date = i, this.tzid = t;
  }
  return Object.defineProperty(e.prototype, "isUTC", { get: function() {
    return !this.tzid || this.tzid.toUpperCase() === "UTC";
  }, enumerable: !1, configurable: !0 }), e.prototype.toString = function() {
    var i = wt(this.date.getTime(), this.isUTC);
    return this.isUTC ? ":".concat(i) : ";TZID=".concat(this.tzid, ":").concat(i);
  }, e.prototype.getTime = function() {
    return this.date.getTime();
  }, e.prototype.rezonedDate = function() {
    return this.isUTC ? this.date : (i = this.date, t = this.tzid, a = Intl.DateTimeFormat().resolvedOptions().timeZone, o = new Date(Pt(i, a)), r = new Date(Pt(i, t ?? "UTC")).getTime() - o.getTime(), new Date(i.getTime() - r));
    var i, t, a, o, r;
  }, e;
}();
function yt(e) {
  for (var i = [], t = "", a = Object.keys(e), o = Object.keys(Dt), r = 0; r < a.length; r++)
    if (a[r] !== "tzid" && K(o, a[r])) {
      var s = a[r].toUpperCase(), _ = e[a[r]], n = "";
      if (Q(_) && (!ce(_) || _.length)) {
        switch (s) {
          case "FREQ":
            n = R.FREQUENCIES[e.freq];
            break;
          case "WKST":
            n = we(_) ? new se(_).toString() : _.toString();
            break;
          case "BYWEEKDAY":
            s = "BYDAY", n = tn(_).map(function(x) {
              return x instanceof se ? x : ce(x) ? new se(x[0], x[1]) : new se(x);
            }).toString();
            break;
          case "DTSTART":
            t = fn(_, e.tzid);
            break;
          case "UNTIL":
            n = wt(_, !e.tzid);
            break;
          default:
            if (ce(_)) {
              for (var d = [], l = 0; l < _.length; l++)
                d[l] = String(_[l]);
              n = d.toString();
            } else
              n = String(_);
        }
        n && i.push([s, n]);
      }
    }
  var u = i.map(function(x) {
    var y = x[0], h = x[1];
    return "".concat(y, "=").concat(h.toString());
  }).join(";"), g = "";
  return u !== "" && (g = "RRULE:".concat(u)), [t, g].filter(function(x) {
    return !!x;
  }).join(`
`);
}
function fn(e, i) {
  return e ? "DTSTART" + new rt(new Date(e), i).toString() : "";
}
function pn(e, i) {
  return Array.isArray(e) ? !!Array.isArray(i) && e.length === i.length && e.every(function(t, a) {
    return t.getTime() === i[a].getTime();
  }) : e instanceof Date ? i instanceof Date && e.getTime() === i.getTime() : e === i;
}
var gn = function() {
  function e() {
    this.all = !1, this.before = [], this.after = [], this.between = [];
  }
  return e.prototype._cacheAdd = function(i, t, a) {
    t && (t = t instanceof Date ? gt(t) : qt(t)), i === "all" ? this.all = t : (a._value = t, this[i].push(a));
  }, e.prototype._cacheGet = function(i, t) {
    var a = !1, o = t ? Object.keys(t) : [], r = function(l) {
      for (var u = 0; u < o.length; u++) {
        var g = o[u];
        if (!pn(t[g], l[g]))
          return !0;
      }
      return !1;
    }, s = this[i];
    if (i === "all")
      a = this.all;
    else if (ce(s))
      for (var _ = 0; _ < s.length; _++) {
        var n = s[_];
        if (!o.length || !r(n)) {
          a = n._value;
          break;
        }
      }
    if (!a && this.all) {
      var d = new Ye(i, t);
      for (_ = 0; _ < this.all.length && d.accept(this.all[_]); _++)
        ;
      a = d.getValue(), this._cacheAdd(i, a, t);
    }
    return ce(a) ? qt(a) : a instanceof Date ? gt(a) : a;
  }, e;
}(), mn = j(j(j(j(j(j(j(j(j(j(j(j(j([], J(1, 31), !0), J(2, 28), !0), J(3, 31), !0), J(4, 30), !0), J(5, 31), !0), J(6, 30), !0), J(7, 31), !0), J(8, 31), !0), J(9, 30), !0), J(10, 31), !0), J(11, 30), !0), J(12, 31), !0), J(1, 7), !0), vn = j(j(j(j(j(j(j(j(j(j(j(j(j([], J(1, 31), !0), J(2, 29), !0), J(3, 31), !0), J(4, 30), !0), J(5, 31), !0), J(6, 30), !0), J(7, 31), !0), J(8, 31), !0), J(9, 30), !0), J(10, 31), !0), J(11, 30), !0), J(12, 31), !0), J(1, 7), !0), yn = Ee(1, 29), bn = Ee(1, 30), Oe = Ee(1, 31), ie = Ee(1, 32), xn = j(j(j(j(j(j(j(j(j(j(j(j(j([], ie, !0), bn, !0), ie, !0), Oe, !0), ie, !0), Oe, !0), ie, !0), ie, !0), Oe, !0), ie, !0), Oe, !0), ie, !0), ie.slice(0, 7), !0), wn = j(j(j(j(j(j(j(j(j(j(j(j(j([], ie, !0), yn, !0), ie, !0), Oe, !0), ie, !0), Oe, !0), ie, !0), ie, !0), Oe, !0), ie, !0), Oe, !0), ie, !0), ie.slice(0, 7), !0), kn = Ee(-28, 0), En = Ee(-29, 0), Le = Ee(-30, 0), oe = Ee(-31, 0), Dn = j(j(j(j(j(j(j(j(j(j(j(j(j([], oe, !0), En, !0), oe, !0), Le, !0), oe, !0), Le, !0), oe, !0), oe, !0), Le, !0), oe, !0), Le, !0), oe, !0), oe.slice(0, 7), !0), Sn = j(j(j(j(j(j(j(j(j(j(j(j(j([], oe, !0), kn, !0), oe, !0), Le, !0), oe, !0), Le, !0), oe, !0), oe, !0), Le, !0), oe, !0), Le, !0), oe, !0), oe.slice(0, 7), !0), Mn = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335, 366], Nn = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365], Yt = function() {
  for (var e = [], i = 0; i < 55; i++)
    e = e.concat(Ee(7));
  return e;
}();
function Tn(e, i) {
  var t, a, o = Pe(e, 1, 1), r = Xe(e) ? 366 : 365, s = Xe(e + 1) ? 366 : 365, _ = pt(o), n = Fe(o), d = he(he({ yearlen: r, nextyearlen: s, yearordinal: _, yearweekday: n }, function(S) {
    var f = Xe(S) ? 366 : 365, w = Pe(S, 1, 1), E = Fe(w);
    return f === 365 ? { mmask: mn, mdaymask: wn, nmdaymask: Sn, wdaymask: Yt.slice(E), mrange: Nn } : { mmask: vn, mdaymask: xn, nmdaymask: Dn, wdaymask: Yt.slice(E), mrange: Mn };
  }(e)), { wnomask: null });
  if (ke(i.byweekno))
    return d;
  d.wnomask = J(0, r + 7);
  var l = t = fe(7 - n + i.wkst, 7);
  l >= 4 ? (l = 0, a = d.yearlen + fe(n - i.wkst, 7)) : a = r - l;
  for (var u = Math.floor(a / 7), g = fe(a, 7), x = Math.floor(u + g / 4), y = 0; y < i.byweekno.length; y++) {
    var h = i.byweekno[y];
    if (h < 0 && (h += x + 1), h > 0 && h <= x) {
      var v = void 0;
      h > 1 ? (v = l + 7 * (h - 1), l !== t && (v -= 7 - t)) : v = l;
      for (var c = 0; c < 7 && (d.wnomask[v] = 1, v++, d.wdaymask[v] !== i.wkst); c++)
        ;
    }
  }
  if (K(i.byweekno, 1) && (v = l + 7 * x, l !== t && (v -= 7 - t), v < r))
    for (y = 0; y < 7 && (d.wnomask[v] = 1, v += 1, d.wdaymask[v] !== i.wkst); y++)
      ;
  if (l) {
    var p = void 0;
    if (K(i.byweekno, -1))
      p = -1;
    else {
      var m = Fe(Pe(e - 1, 1, 1)), b = fe(7 - m.valueOf() + i.wkst, 7), D = Xe(e - 1) ? 366 : 365, k = void 0;
      b >= 4 ? (b = 0, k = D + fe(m - i.wkst, 7)) : k = r - l, p = Math.floor(52 + fe(k, 7) / 4);
    }
    if (K(i.byweekno, p))
      for (v = 0; v < l; v++)
        d.wnomask[v] = 1;
  }
  return d;
}
var An = function() {
  function e(i) {
    this.options = i;
  }
  return e.prototype.rebuild = function(i, t) {
    var a = this.options;
    if (i !== this.lastyear && (this.yearinfo = Tn(i, a)), te(a.bynweekday) && (t !== this.lastmonth || i !== this.lastyear)) {
      var o = this.yearinfo, r = o.yearlen, s = o.mrange, _ = o.wdaymask;
      this.monthinfo = function(n, d, l, u, g, x) {
        var y = { lastyear: n, lastmonth: d, nwdaymask: [] }, h = [];
        if (x.freq === R.YEARLY)
          if (ke(x.bymonth))
            h = [[0, l]];
          else
            for (var v = 0; v < x.bymonth.length; v++)
              d = x.bymonth[v], h.push(u.slice(d - 1, d + 1));
        else
          x.freq === R.MONTHLY && (h = [u.slice(d - 1, d + 1)]);
        if (ke(h))
          return y;
        for (y.nwdaymask = J(0, l), v = 0; v < h.length; v++)
          for (var c = h[v], p = c[0], m = c[1] - 1, b = 0; b < x.bynweekday.length; b++) {
            var D = void 0, k = x.bynweekday[b], S = k[0], f = k[1];
            f < 0 ? (D = m + 7 * (f + 1), D -= fe(g[D] - S, 7)) : (D = p + 7 * (f - 1), D += fe(7 - g[D] + S, 7)), p <= D && D <= m && (y.nwdaymask[D] = 1);
          }
        return y;
      }(i, t, r, s, _, a);
    }
    Q(a.byeaster) && (this.eastermask = function(n, d) {
      d === void 0 && (d = 0);
      var l = n % 19, u = Math.floor(n / 100), g = n % 100, x = Math.floor(u / 4), y = u % 4, h = Math.floor((u + 8) / 25), v = Math.floor((u - h + 1) / 3), c = Math.floor(19 * l + u - x - v + 15) % 30, p = Math.floor(g / 4), m = g % 4, b = Math.floor(32 + 2 * y + 2 * p - c - m) % 7, D = Math.floor((l + 11 * c + 22 * b) / 451), k = Math.floor((c + b - 7 * D + 114) / 31), S = (c + b - 7 * D + 114) % 31 + 1, f = Date.UTC(n, k - 1, S + d), w = Date.UTC(n, 0, 1);
      return [Math.ceil((f - w) / 864e5)];
    }(i, a.byeaster));
  }, Object.defineProperty(e.prototype, "lastyear", { get: function() {
    return this.monthinfo ? this.monthinfo.lastyear : null;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "lastmonth", { get: function() {
    return this.monthinfo ? this.monthinfo.lastmonth : null;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "yearlen", { get: function() {
    return this.yearinfo.yearlen;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "yearordinal", { get: function() {
    return this.yearinfo.yearordinal;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "mrange", { get: function() {
    return this.yearinfo.mrange;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "wdaymask", { get: function() {
    return this.yearinfo.wdaymask;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "mmask", { get: function() {
    return this.yearinfo.mmask;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "wnomask", { get: function() {
    return this.yearinfo.wnomask;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "nwdaymask", { get: function() {
    return this.monthinfo ? this.monthinfo.nwdaymask : [];
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "nextyearlen", { get: function() {
    return this.yearinfo.nextyearlen;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "mdaymask", { get: function() {
    return this.yearinfo.mdaymask;
  }, enumerable: !1, configurable: !0 }), Object.defineProperty(e.prototype, "nmdaymask", { get: function() {
    return this.yearinfo.nmdaymask;
  }, enumerable: !1, configurable: !0 }), e.prototype.ydayset = function() {
    return [Ee(this.yearlen), 0, this.yearlen];
  }, e.prototype.mdayset = function(i, t) {
    for (var a = this.mrange[t - 1], o = this.mrange[t], r = J(null, this.yearlen), s = a; s < o; s++)
      r[s] = s;
    return [r, a, o];
  }, e.prototype.wdayset = function(i, t, a) {
    for (var o = J(null, this.yearlen + 7), r = pt(Pe(i, t, a)) - this.yearordinal, s = r, _ = 0; _ < 7 && (o[r] = r, ++r, this.wdaymask[r] !== this.options.wkst); _++)
      ;
    return [o, s, r];
  }, e.prototype.ddayset = function(i, t, a) {
    var o = J(null, this.yearlen), r = pt(Pe(i, t, a)) - this.yearordinal;
    return o[r] = r, [o, r, r + 1];
  }, e.prototype.htimeset = function(i, t, a, o) {
    var r = this, s = [];
    return this.options.byminute.forEach(function(_) {
      s = s.concat(r.mtimeset(i, _, a, o));
    }), Ge(s), s;
  }, e.prototype.mtimeset = function(i, t, a, o) {
    var r = this.options.bysecond.map(function(s) {
      return new at(i, t, s, o);
    });
    return Ge(r), r;
  }, e.prototype.stimeset = function(i, t, a, o) {
    return [new at(i, t, a, o)];
  }, e.prototype.getdayset = function(i) {
    switch (i) {
      case X.YEARLY:
        return this.ydayset.bind(this);
      case X.MONTHLY:
        return this.mdayset.bind(this);
      case X.WEEKLY:
        return this.wdayset.bind(this);
      case X.DAILY:
      default:
        return this.ddayset.bind(this);
    }
  }, e.prototype.gettimeset = function(i) {
    switch (i) {
      case X.HOURLY:
        return this.htimeset.bind(this);
      case X.MINUTELY:
        return this.mtimeset.bind(this);
      case X.SECONDLY:
        return this.stimeset.bind(this);
    }
  }, e;
}();
function Cn(e, i, t, a, o, r) {
  for (var s = [], _ = 0; _ < e.length; _++) {
    var n = void 0, d = void 0, l = e[_];
    l < 0 ? (n = Math.floor(l / i.length), d = fe(l, i.length)) : (n = Math.floor((l - 1) / i.length), d = fe(l - 1, i.length));
    for (var u = [], g = t; g < a; g++) {
      var x = r[g];
      Q(x) && u.push(x);
    }
    var y = void 0;
    y = n < 0 ? u.slice(n)[0] : u[n];
    var h = i[d], v = da(o.yearordinal + y), c = la(v, h);
    K(s, c) || s.push(c);
  }
  return Ge(s), s;
}
function ua(e, i) {
  var t = i.dtstart, a = i.freq, o = i.interval, r = i.until, s = i.bysetpos, _ = i.count;
  if (_ === 0 || o === 0)
    return Me(e);
  var n = cn.fromDate(t), d = new An(i);
  d.rebuild(n.year, n.month);
  for (var l = function(f, w, E) {
    var M = E.freq, N = E.byhour, T = E.byminute, C = E.bysecond;
    return dt(M) ? function(A) {
      var H = A.dtstart.getTime() % 1e3;
      if (!dt(A.freq))
        return [];
      var $ = [];
      return A.byhour.forEach(function(O) {
        A.byminute.forEach(function(z) {
          A.bysecond.forEach(function(P) {
            $.push(new at(O, z, P, H));
          });
        });
      }), $;
    }(E) : M >= R.HOURLY && te(N) && !K(N, w.hour) || M >= R.MINUTELY && te(T) && !K(T, w.minute) || M >= R.SECONDLY && te(C) && !K(C, w.second) ? [] : f.gettimeset(M)(w.hour, w.minute, w.second, w.millisecond);
  }(d, n, i); ; ) {
    var u = d.getdayset(a)(n.year, n.month, n.day), g = u[0], x = u[1], y = u[2], h = Ln(g, x, y, d, i);
    if (te(s))
      for (var v = Cn(s, l, x, y, d, g), c = 0; c < v.length; c++) {
        var p = v[c];
        if (r && p > r)
          return Me(e);
        if (p >= t) {
          var m = Ft(p, i);
          if (!e.accept(m) || _ && !--_)
            return Me(e);
        }
      }
    else
      for (c = x; c < y; c++) {
        var b = g[c];
        if (Q(b))
          for (var D = da(d.yearordinal + b), k = 0; k < l.length; k++) {
            var S = l[k];
            if (p = la(D, S), r && p > r || p >= t && (m = Ft(p, i), !e.accept(m) || _ && !--_))
              return Me(e);
          }
      }
    if (i.interval === 0 || (n.add(i, h), n.year > 9999))
      return Me(e);
    dt(a) || (l = d.gettimeset(a)(n.hour, n.minute, n.second, 0)), d.rebuild(n.year, n.month);
  }
}
function On(e, i, t) {
  var a = t.bymonth, o = t.byweekno, r = t.byweekday, s = t.byeaster, _ = t.bymonthday, n = t.bynmonthday, d = t.byyearday;
  return te(a) && !K(a, e.mmask[i]) || te(o) && !e.wnomask[i] || te(r) && !K(r, e.wdaymask[i]) || te(e.nwdaymask) && !e.nwdaymask[i] || s !== null && !K(e.eastermask, i) || (te(_) || te(n)) && !K(_, e.mdaymask[i]) && !K(n, e.nmdaymask[i]) || te(d) && (i < e.yearlen && !K(d, i + 1) && !K(d, -e.yearlen + i) || i >= e.yearlen && !K(d, i + 1 - e.yearlen) && !K(d, -e.nextyearlen + i - e.yearlen));
}
function Ft(e, i) {
  return new rt(e, i.tzid).rezonedDate();
}
function Me(e) {
  return e.getValue();
}
function Ln(e, i, t, a, o) {
  for (var r = !1, s = i; s < t; s++) {
    var _ = e[s];
    (r = On(a, _, o)) && (e[_] = null);
  }
  return r;
}
var me = { MO: new se(0), TU: new se(1), WE: new se(2), TH: new se(3), FR: new se(4), SA: new se(5), SU: new se(6) }, Dt = { freq: X.YEARLY, dtstart: null, interval: 1, wkst: me.MO, count: null, until: null, tzid: null, bysetpos: null, bymonth: null, bymonthday: null, bynmonthday: null, byyearday: null, byweekno: null, byweekday: null, bynweekday: null, byhour: null, byminute: null, bysecond: null, byeaster: null }, $n = Object.keys(Dt), R = function() {
  function e(i, t) {
    i === void 0 && (i = {}), t === void 0 && (t = !1), this._cache = t ? null : new gn(), this.origOptions = ha(i);
    var a = hn(i).parsedOptions;
    this.options = a;
  }
  return e.parseText = function(i, t) {
    return ca(i, t);
  }, e.fromText = function(i, t) {
    return dn(i, t);
  }, e.fromString = function(i) {
    return new e(e.parseString(i) || void 0);
  }, e.prototype._iter = function(i) {
    return ua(i, this.options);
  }, e.prototype._cacheGet = function(i, t) {
    return !!this._cache && this._cache._cacheGet(i, t);
  }, e.prototype._cacheAdd = function(i, t, a) {
    if (this._cache)
      return this._cache._cacheAdd(i, t, a);
  }, e.prototype.all = function(i) {
    if (i)
      return this._iter(new Rt("all", {}, i));
    var t = this._cacheGet("all");
    return t === !1 && (t = this._iter(new Ye("all", {})), this._cacheAdd("all", t)), t;
  }, e.prototype.between = function(i, t, a, o) {
    if (a === void 0 && (a = !1), !Ke(i) || !Ke(t))
      throw new Error("Invalid date passed in to RRule.between");
    var r = { before: t, after: i, inc: a };
    if (o)
      return this._iter(new Rt("between", r, o));
    var s = this._cacheGet("between", r);
    return s === !1 && (s = this._iter(new Ye("between", r)), this._cacheAdd("between", s, r)), s;
  }, e.prototype.before = function(i, t) {
    if (t === void 0 && (t = !1), !Ke(i))
      throw new Error("Invalid date passed in to RRule.before");
    var a = { dt: i, inc: t }, o = this._cacheGet("before", a);
    return o === !1 && (o = this._iter(new Ye("before", a)), this._cacheAdd("before", o, a)), o;
  }, e.prototype.after = function(i, t) {
    if (t === void 0 && (t = !1), !Ke(i))
      throw new Error("Invalid date passed in to RRule.after");
    var a = { dt: i, inc: t }, o = this._cacheGet("after", a);
    return o === !1 && (o = this._iter(new Ye("after", a)), this._cacheAdd("after", o, a)), o;
  }, e.prototype.count = function() {
    return this.all().length;
  }, e.prototype.toString = function() {
    return yt(this.origOptions);
  }, e.prototype.toText = function(i, t, a) {
    return function(o, r, s, _) {
      return new Ne(o, r, s, _).toString();
    }(this, i, t, a);
  }, e.prototype.isFullyConvertibleToText = function() {
    return ln(this);
  }, e.prototype.clone = function() {
    return new e(this.origOptions);
  }, e.FREQUENCIES = ["YEARLY", "MONTHLY", "WEEKLY", "DAILY", "HOURLY", "MINUTELY", "SECONDLY"], e.YEARLY = X.YEARLY, e.MONTHLY = X.MONTHLY, e.WEEKLY = X.WEEKLY, e.DAILY = X.DAILY, e.HOURLY = X.HOURLY, e.MINUTELY = X.MINUTELY, e.SECONDLY = X.SECONDLY, e.MO = me.MO, e.TU = me.TU, e.WE = me.WE, e.TH = me.TH, e.FR = me.FR, e.SA = me.SA, e.SU = me.SU, e.parseString = vt, e.optionsToString = yt, e;
}(), Ut = { dtstart: null, cache: !1, unfold: !1, forceset: !1, compatible: !1, tzid: null };
function Hn(e, i) {
  var t = [], a = [], o = [], r = [], s = nt(e), _ = s.dtstart, n = s.tzid, d = function(l, u) {
    if (u === void 0 && (u = !1), l = l && l.trim(), !l)
      throw new Error("Invalid empty string");
    if (!u)
      return l.split(/\s/);
    for (var g = l.split(`
`), x = 0; x < g.length; ) {
      var y = g[x] = g[x].replace(/\s+$/g, "");
      y ? x > 0 && y[0] === " " ? (g[x - 1] += y.slice(1), g.splice(x, 1)) : x += 1 : g.splice(x, 1);
    }
    return g;
  }(e, i.unfold);
  return d.forEach(function(l) {
    var u;
    if (l) {
      var g = function(c) {
        var p = function(k) {
          if (k.indexOf(":") === -1)
            return { name: "RRULE", value: k };
          var S = (E = k, M = ":", N = 1, T = E.split(M), N ? T.slice(0, N).concat([T.slice(N).join(M)]) : T), f = S[0], w = S[1], E, M, N, T;
          return { name: f, value: w };
        }(c), m = p.name, b = p.value, D = m.split(";");
        if (!D)
          throw new Error("empty property name");
        return { name: D[0].toUpperCase(), parms: D.slice(1), value: b };
      }(l), x = g.name, y = g.parms, h = g.value;
      switch (x.toUpperCase()) {
        case "RRULE":
          if (y.length)
            throw new Error("unsupported RRULE parm: ".concat(y.join(",")));
          t.push(vt(l));
          break;
        case "RDATE":
          var v = ((u = /RDATE(?:;TZID=([^:=]+))?/i.exec(l)) !== null && u !== void 0 ? u : [])[1];
          v && !n && (n = v), a = a.concat(Bt(h, y));
          break;
        case "EXRULE":
          if (y.length)
            throw new Error("unsupported EXRULE parm: ".concat(y.join(",")));
          o.push(vt(h));
          break;
        case "EXDATE":
          r = r.concat(Bt(h, y));
          break;
        case "DTSTART":
          break;
        default:
          throw new Error("unsupported property: " + x);
      }
    }
  }), { dtstart: _, tzid: n, rrulevals: t, rdatevals: a, exrulevals: o, exdatevals: r };
}
function qe(e, i) {
  return i === void 0 && (i = {}), function(t, a) {
    var o = Hn(t, a), r = o.rrulevals, s = o.rdatevals, _ = o.exrulevals, n = o.exdatevals, d = o.dtstart, l = o.tzid, u = a.cache === !1;
    if (a.compatible && (a.forceset = !0, a.unfold = !0), a.forceset || r.length > 1 || s.length || _.length || n.length) {
      var g = new zn(u);
      return g.dtstart(d), g.tzid(l || void 0), r.forEach(function(y) {
        g.rrule(new R(lt(y, d, l), u));
      }), s.forEach(function(y) {
        g.rdate(y);
      }), _.forEach(function(y) {
        g.exrule(new R(lt(y, d, l), u));
      }), n.forEach(function(y) {
        g.exdate(y);
      }), a.compatible && a.dtstart && g.rdate(d), g;
    }
    var x = r[0] || {};
    return new R(lt(x, x.dtstart || a.dtstart || d, x.tzid || a.tzid || l), u);
  }(e, function(t) {
    var a = [], o = Object.keys(t), r = Object.keys(Ut);
    if (o.forEach(function(s) {
      K(r, s) || a.push(s);
    }), a.length)
      throw new Error("Invalid options: " + a.join(", "));
    return he(he({}, Ut), t);
  }(i));
}
function lt(e, i, t) {
  return he(he({}, e), { dtstart: i, tzid: t });
}
function Bt(e, i) {
  return function(t) {
    t.forEach(function(a) {
      if (!/(VALUE=DATE(-TIME)?)|(TZID=)/.test(a))
        throw new Error("unsupported RDATE/EXDATE parm: " + a);
    });
  }(i), e.split(",").map(function(t) {
    return kt(t);
  });
}
function Wt(e) {
  var i = this;
  return function(t) {
    if (t !== void 0 && (i["_".concat(e)] = t), i["_".concat(e)] !== void 0)
      return i["_".concat(e)];
    for (var a = 0; a < i._rrule.length; a++) {
      var o = i._rrule[a].origOptions[e];
      if (o)
        return o;
    }
  };
}
var zn = function(e) {
  function i(t) {
    t === void 0 && (t = !1);
    var a = e.call(this, {}, t) || this;
    return a.dtstart = Wt.apply(a, ["dtstart"]), a.tzid = Wt.apply(a, ["tzid"]), a._rrule = [], a._rdate = [], a._exrule = [], a._exdate = [], a;
  }
  return Et(i, e), i.prototype._iter = function(t) {
    return function(a, o, r, s, _, n) {
      var d = {}, l = a.accept;
      function u(h, v) {
        r.forEach(function(c) {
          c.between(h, v, !0).forEach(function(p) {
            d[Number(p)] = !0;
          });
        });
      }
      _.forEach(function(h) {
        var v = new rt(h, n).rezonedDate();
        d[Number(v)] = !0;
      }), a.accept = function(h) {
        var v = Number(h);
        return isNaN(v) ? l.call(this, h) : !(!d[v] && (u(new Date(v - 1), new Date(v + 1)), !d[v])) || (d[v] = !0, l.call(this, h));
      }, a.method === "between" && (u(a.args.after, a.args.before), a.accept = function(h) {
        var v = Number(h);
        return !!d[v] || (d[v] = !0, l.call(this, h));
      });
      for (var g = 0; g < s.length; g++) {
        var x = new rt(s[g], n).rezonedDate();
        if (!a.accept(new Date(x.getTime())))
          break;
      }
      o.forEach(function(h) {
        ua(a, h.options);
      });
      var y = a._result;
      switch (Ge(y), a.method) {
        case "all":
        case "between":
          return y;
        case "before":
          return y.length && y[y.length - 1] || null;
        default:
          return y.length && y[0] || null;
      }
    }(t, this._rrule, this._exrule, this._rdate, this._exdate, this.tzid());
  }, i.prototype.rrule = function(t) {
    Jt(t, this._rrule);
  }, i.prototype.exrule = function(t) {
    Jt(t, this._exrule);
  }, i.prototype.rdate = function(t) {
    Xt(t, this._rdate);
  }, i.prototype.exdate = function(t) {
    Xt(t, this._exdate);
  }, i.prototype.rrules = function() {
    return this._rrule.map(function(t) {
      return qe(t.toString());
    });
  }, i.prototype.exrules = function() {
    return this._exrule.map(function(t) {
      return qe(t.toString());
    });
  }, i.prototype.rdates = function() {
    return this._rdate.map(function(t) {
      return new Date(t.getTime());
    });
  }, i.prototype.exdates = function() {
    return this._exdate.map(function(t) {
      return new Date(t.getTime());
    });
  }, i.prototype.valueOf = function() {
    var t = [];
    return !this._rrule.length && this._dtstart && (t = t.concat(yt({ dtstart: this._dtstart }))), this._rrule.forEach(function(a) {
      t = t.concat(a.toString().split(`
`));
    }), this._exrule.forEach(function(a) {
      t = t.concat(a.toString().split(`
`).map(function(o) {
        return o.replace(/^RRULE:/, "EXRULE:");
      }).filter(function(o) {
        return !/^DTSTART/.test(o);
      }));
    }), this._rdate.length && t.push(Kt("RDATE", this._rdate, this.tzid())), this._exdate.length && t.push(Kt("EXDATE", this._exdate, this.tzid())), t;
  }, i.prototype.toString = function() {
    return this.valueOf().join(`
`);
  }, i.prototype.clone = function() {
    var t = new i(!!this._cache);
    return this._rrule.forEach(function(a) {
      return t.rrule(a.clone());
    }), this._exrule.forEach(function(a) {
      return t.exrule(a.clone());
    }), this._rdate.forEach(function(a) {
      return t.rdate(new Date(a.getTime()));
    }), this._exdate.forEach(function(a) {
      return t.exdate(new Date(a.getTime()));
    }), t;
  }, i;
}(R);
function Jt(e, i) {
  if (!(e instanceof R))
    throw new TypeError(String(e) + " is not RRule instance");
  K(i.map(String), String(e)) || i.push(e);
}
function Xt(e, i) {
  if (!(e instanceof Date))
    throw new TypeError(String(e) + " is not Date instance");
  K(i.map(Number), Number(e)) || (i.push(e), Ge(i));
}
function Kt(e, i, t) {
  var a = !t || t.toUpperCase() === "UTC", o = a ? "".concat(e, ":") : "".concat(e, ";TZID=").concat(t, ":"), r = i.map(function(s) {
    return wt(s.valueOf(), a);
  }).join(",");
  return "".concat(o).concat(r);
}
function qn(e) {
  let i = null, t = null;
  function a(s) {
    i && clearInterval(i);
    const _ = e.matrix[e._mode];
    if (!_)
      return;
    e._schedulerOuter = e.$container.querySelector(".dhx_timeline_data_wrapper"), _.scrollable || (e._schedulerOuter = e.$container.querySelector(".dhx_cal_data"));
    const n = { pageX: s.touches ? s.touches[0].pageX : s.pageX, pageY: s.touches ? s.touches[0].pageY : s.pageY };
    i = setInterval(function() {
      (function(d) {
        if (!e.getState().drag_id)
          return clearInterval(i), void (t = null);
        const l = e.matrix[e._mode];
        if (!l)
          return;
        const u = e._schedulerOuter, g = function(b, D) {
          const k = e.matrix[e._mode], S = {}, f = {};
          let w = D;
          for (S.x = b.touches ? b.touches[0].pageX : b.pageX, S.y = b.touches ? b.touches[0].pageY : b.pageY, f.left = w.offsetLeft + k.dx, f.top = w.offsetTop; w; )
            f.left += w.offsetLeft, f.top += w.offsetTop, w = w.offsetParent;
          return { x: S.x - f.left, y: S.y - f.top };
        }(d, u), x = u.offsetWidth - l.dx, y = u.offsetHeight, h = g.x, v = g.y;
        let c = l.autoscroll || {};
        c === !0 && (c = {}), e._merge(c, { range_x: 200, range_y: 100, speed_x: 20, speed_y: 10 });
        let p = o(h, x, t ? t.x : 0, c.range_x);
        l.scrollable || (p = 0);
        let m = o(v, y, t ? t.y : 0, c.range_y);
        !m && !p || t || (t = { x: h, y: v }, p = 0, m = 0), p *= c.speed_x, m *= c.speed_y, p && m && (Math.abs(p / 5) > Math.abs(m) ? m = 0 : Math.abs(m / 5) > Math.abs(p) && (p = 0)), p || m ? (t.started = !0, function(b, D) {
          const k = e._schedulerOuter;
          D && (k.scrollTop += D), b && (k.scrollLeft += b);
        }(p, m)) : clearInterval(i);
      })(n);
    }, 10);
  }
  function o(s, _, n, d) {
    return s < d && (!t || t.started || s < n) ? -1 : _ - s < d && (!t || t.started || s > n) ? 1 : 0;
  }
  e.attachEvent("onDestroy", function() {
    clearInterval(i);
  });
  var r = e.attachEvent("onSchedulerReady", function() {
    e.matrix && (e.event(document.body, "mousemove", a), e.detachEvent(r));
  });
}
const Pn = function() {
  var e, i = { minMax: "[0;max]", maxMin: "[max;0]", nMaxMin: "[-max;0]" };
  function t() {
    var r = i.minMax, s = function() {
      var _ = document.createElement("div");
      _.style.cssText = "direction: rtl;overflow: auto;width:100px;height: 100px;position:absolute;top: -100500px;left: -100500px;";
      var n = document.createElement("div");
      return n.style.cssText = "width: 100500px;height: 1px;", _.appendChild(n), _;
    }();
    return document.body.appendChild(s), s.scrollLeft > 0 ? r = i.minMax : (s.scrollLeft = -50, r = s.scrollLeft === -50 ? i.nMaxMin : i.maxMin), document.body.removeChild(s), r;
  }
  function a(r, s) {
    var _ = o();
    return _ === i.nMaxMin ? r ? -r : 0 : _ === i.minMax ? s - r : r;
  }
  function o() {
    return e || (e = t()), e;
  }
  return { modes: i, getMode: o, normalizeValue: a, getScrollValue: function(r) {
    var s = getComputedStyle(r).direction;
    if (s && s !== "ltr") {
      var _ = r.scrollWidth - r.offsetWidth;
      return a(r.scrollLeft, _);
    }
    return r.scrollLeft;
  }, setScrollValue: function(r, s) {
    var _ = getComputedStyle(r).direction;
    if (_ && _ !== "ltr") {
      var n = a(s, r.scrollWidth - r.offsetWidth);
      r.scrollLeft = n;
    } else
      r.scrollLeft = s;
  } };
};
class Rn {
  constructor(i) {
    this._scheduler = i;
  }
  getNode() {
    const i = this._scheduler;
    return this._tooltipNode || (this._tooltipNode = document.createElement("div"), this._tooltipNode.className = "dhtmlXTooltip scheduler_tooltip tooltip", i._waiAria.tooltipAttr(this._tooltipNode)), i.config.rtl ? this._tooltipNode.classList.add("dhtmlXTooltip_rtl") : this._tooltipNode.classList.remove("dhtmlXTooltip_rtl"), this._tooltipNode;
  }
  setViewport(i) {
    return this._root = i, this;
  }
  show(i, t) {
    const a = this._scheduler, o = a.$domHelpers, r = document.body, s = this.getNode();
    if (o.isChildOf(s, r) || (this.hide(), r.appendChild(s)), this._isLikeMouseEvent(i)) {
      const _ = this._calculateTooltipPosition(i);
      t = _.top, i = _.left;
    }
    return s.style.top = t + "px", s.style.left = i + "px", a._waiAria.tooltipVisibleAttr(s), this;
  }
  hide() {
    const i = this._scheduler, t = this.getNode();
    return t && t.parentNode && t.parentNode.removeChild(t), i._waiAria.tooltipHiddenAttr(t), this;
  }
  setContent(i) {
    return this.getNode().innerHTML = i, this;
  }
  _isLikeMouseEvent(i) {
    return !(!i || typeof i != "object") && "clientX" in i && "clientY" in i;
  }
  _getViewPort() {
    return this._root || document.body;
  }
  _calculateTooltipPosition(i) {
    const t = this._scheduler, a = t.$domHelpers, o = this._getViewPortSize(), r = this.getNode(), s = { top: 0, left: 0, width: r.offsetWidth, height: r.offsetHeight, bottom: 0, right: 0 }, _ = t.config.tooltip_offset_x, n = t.config.tooltip_offset_y, d = document.body, l = a.getRelativeEventPosition(i, d), u = a.getNodePosition(d);
    l.y += u.y, s.top = l.y, s.left = l.x, s.top += n, s.left += _, s.bottom = s.top + s.height, s.right = s.left + s.width;
    const g = window.scrollY + d.scrollTop;
    return s.top < o.top - g ? (s.top = o.top, s.bottom = s.top + s.height) : s.bottom > o.bottom && (s.bottom = o.bottom, s.top = s.bottom - s.height), s.left < o.left ? (s.left = o.left, s.right = o.left + s.width) : s.right > o.right && (s.right = o.right, s.left = s.right - s.width), l.x >= s.left && l.x <= s.right && (s.left = l.x - s.width - _, s.right = s.left + s.width), l.y >= s.top && l.y <= s.bottom && (s.top = l.y - s.height - n, s.bottom = s.top + s.height), s.left < 0 && (s.left = 0), s.right < 0 && (s.right = 0), s;
  }
  _getViewPortSize() {
    const i = this._scheduler, t = i.$domHelpers, a = this._getViewPort();
    let o, r = a, s = window.scrollY + document.body.scrollTop, _ = window.scrollX + document.body.scrollLeft;
    return a === i.$event_data ? (r = i.$event, s = 0, _ = 0, o = t.getNodePosition(i.$event)) : o = t.getNodePosition(r), { left: o.x + _, top: o.y + s, width: o.width, height: o.height, bottom: o.y + o.height + s, right: o.x + o.width + _ };
  }
}
class jn {
  constructor(i) {
    this._listeners = {}, this.tooltip = new Rn(i), this._scheduler = i, this._domEvents = i._createDomEventScope(), this._initDelayedFunctions();
  }
  destructor() {
    this.tooltip.hide(), this._domEvents.detachAll();
  }
  hideTooltip() {
    this.delayHide();
  }
  attach(i) {
    let t = document.body;
    const a = this._scheduler, o = a.$domHelpers;
    i.global || (t = a.$root);
    let r = null;
    const s = (_) => {
      const n = o.getTargetNode(_), d = o.closest(n, i.selector);
      if (o.isChildOf(n, this.tooltip.getNode()))
        return;
      const l = () => {
        r = d, i.onmouseenter(_, d);
      };
      a._mobile && a.config.touch_tooltip && (d ? l() : i.onmouseleave(_, d)), r ? d && d === r ? i.onmousemove(_, d) : (i.onmouseleave(_, r), r = null, d && d !== r && l()) : d && l();
    };
    this.detach(i.selector), this._domEvents.attach(t, "mousemove", s), this._listeners[i.selector] = { node: t, handler: s };
  }
  detach(i) {
    const t = this._listeners[i];
    t && this._domEvents.detach(t.node, "mousemove", t.handler);
  }
  tooltipFor(i) {
    const t = (a) => {
      let o = a;
      return document.createEventObject && !document.createEvent && (o = document.createEventObject(a)), o;
    };
    this._initDelayedFunctions(), this.attach({ selector: i.selector, global: i.global, onmouseenter: (a, o) => {
      const r = i.html(a, o);
      r && this.delayShow(t(a), r);
    }, onmousemove: (a, o) => {
      const r = i.html(a, o);
      r ? this.delayShow(t(a), r) : (this.delayShow.$cancelTimeout(), this.delayHide());
    }, onmouseleave: () => {
      this.delayShow.$cancelTimeout(), this.delayHide();
    } });
  }
  _initDelayedFunctions() {
    const i = this._scheduler;
    this.delayShow && this.delayShow.$cancelTimeout(), this.delayHide && this.delayHide.$cancelTimeout(), this.tooltip.hide(), this.delayShow = ve.delay((t, a) => {
      i.callEvent("onBeforeTooltip", [t]) === !1 ? this.tooltip.hide() : (this.tooltip.setContent(a), this.tooltip.show(t));
    }, i.config.tooltip_timeout || 1), this.delayHide = ve.delay(() => {
      this.delayShow.$cancelTimeout(), this.tooltip.hide();
    }, i.config.tooltip_hide_timeout || 1);
  }
}
const In = { active_links: function(e) {
  e.config.active_link_view = "day", e._active_link_click = function(i) {
    var t = i.target.getAttribute("data-link-date"), a = e.date.str_to_date(e.config.api_date, !1, !0);
    if (t)
      return e.setCurrentView(a(t), e.config.active_link_view), i && i.preventDefault && i.preventDefault(), !1;
  }, e.attachEvent("onTemplatesReady", function() {
    var i = function(a, o) {
      o = o || a + "_scale_date", e.templates["_active_links_old_" + o] || (e.templates["_active_links_old_" + o] = e.templates[o]);
      var r = e.templates["_active_links_old_" + o], s = e.date.date_to_str(e.config.api_date);
      e.templates[o] = function(_) {
        return "<a data-link-date='" + s(_) + "' href='#'>" + r(_) + "</a>";
      };
    };
    if (i("week"), i("", "month_day"), this.matrix)
      for (var t in this.matrix)
        i(t);
    this._detachDomEvent(this._obj, "click", e._active_link_click), e.event(this._obj, "click", e._active_link_click);
  });
}, agenda_legacy: function(e) {
  e.date.add_agenda_legacy = function(i) {
    return e.date.add(i, 1, "year");
  }, e.templates.agenda_legacy_time = function(i, t, a) {
    return a._timed ? this.day_date(a.start_date, a.end_date, a) + " " + this.event_date(i) : e.templates.day_date(i) + " &ndash; " + e.templates.day_date(t);
  }, e.templates.agenda_legacy_text = function(i, t, a) {
    return a.text;
  }, e.templates.agenda_legacy_date = function() {
    return "";
  }, e.date.agenda_legacy_start = function() {
    return e.date.date_part(e._currentDate());
  }, e.attachEvent("onTemplatesReady", function() {
    var i = e.dblclick_dhx_cal_data;
    e.dblclick_dhx_cal_data = function() {
      if (this._mode == "agenda_legacy")
        !this.config.readonly && this.config.dblclick_create && this.addEventNow();
      else if (i)
        return i.apply(this, arguments);
    };
    var t = e.render_data;
    e.render_data = function(r) {
      if (this._mode != "agenda_legacy")
        return t.apply(this, arguments);
      o();
    };
    var a = e.render_view_data;
    function o() {
      var r = e.get_visible_events();
      r.sort(function(c, p) {
        return c.start_date > p.start_date ? 1 : -1;
      });
      for (var s, _ = "<div class='dhx_agenda_area' " + e._waiAria.agendaDataAttrString() + ">", n = 0; n < r.length; n++) {
        var d = r[n], l = d.color ? "--dhx-scheduler-event-background:" + d.color + ";" : "", u = d.textColor ? "--dhx-scheduler-event-color:" + d.textColor + ";" : "", g = e.templates.event_class(d.start_date, d.end_date, d);
        s = e._waiAria.agendaEventAttrString(d);
        var x = e._waiAria.agendaDetailsBtnString();
        _ += "<div " + s + " class='dhx_agenda_line" + (g ? " " + g : "") + "' event_id='" + d.id + "' " + e.config.event_attribute + "='" + d.id + "' style='" + u + l + (d._text_style || "") + "'><div class='dhx_agenda_event_time'>" + (e.config.rtl ? e.templates.agenda_time(d.end_date, d.start_date, d) : e.templates.agenda_time(d.start_date, d.end_date, d)) + "</div>", _ += `<div ${x} class='dhx_event_icon icon_details'><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M15.4444 16.4H4.55556V7.6H15.4444V16.4ZM13.1111 2V3.6H6.88889V2H5.33333V3.6H4.55556C3.69222 3.6 3 4.312 3 5.2V16.4C3 16.8243 3.16389 17.2313 3.45561 17.5314C3.74733 17.8314 4.143 18 4.55556 18H15.4444C15.857 18 16.2527 17.8314 16.5444 17.5314C16.8361 17.2313 17 16.8243 17 16.4V5.2C17 4.312 16.3 3.6 15.4444 3.6H14.6667V2H13.1111ZM13.8889 10.8H10V14.8H13.8889V10.8Z" fill="#A1A4A6"/>
			</svg></div>`, _ += "<span>" + e.templates.agenda_text(d.start_date, d.end_date, d) + "</span></div>";
      }
      _ += "<div class='dhx_v_border'></div></div>", e._els.dhx_cal_data[0].innerHTML = _, e._els.dhx_cal_data[0].childNodes[0].scrollTop = e._agendaScrollTop || 0;
      var y = e._els.dhx_cal_data[0].childNodes[0];
      y.childNodes[y.childNodes.length - 1].style.height = y.offsetHeight < e._els.dhx_cal_data[0].offsetHeight ? "100%" : y.offsetHeight + "px";
      var h = e._els.dhx_cal_data[0].firstChild.childNodes, v = e._getNavDateElement();
      for (v && (v.innerHTML = e.templates.agenda_date(e._min_date, e._max_date, e._mode)), e._reset_rendered_events(), n = 0; n < h.length - 1; n++)
        e._rendered[n] = h[n];
    }
    e.render_view_data = function() {
      return this._mode == "agenda_legacy" && (e._agendaScrollTop = e._els.dhx_cal_data[0].childNodes[0].scrollTop, e._els.dhx_cal_data[0].childNodes[0].scrollTop = 0), a.apply(this, arguments);
    }, e.agenda_legacy_view = function(r) {
      e._min_date = e.config.agenda_start || e.date.agenda_legacy_start(e._date), e._max_date = e.config.agenda_end || e.date.add_agenda_legacy(e._min_date, 1), function(s) {
        if (s) {
          var _ = e.locale.labels, n = e._waiAria.agendaHeadAttrString(), d = e._waiAria.agendaHeadDateString(_.date), l = e._waiAria.agendaHeadDescriptionString(_.description);
          e._els.dhx_cal_header[0].innerHTML = "<div " + n + " class='dhx_agenda_line dhx_agenda_line_header'><div " + d + ">" + _.date + "</div><span class = 'description_header' style='padding-left:25px' " + l + ">" + _.description + "</span></div>", e._table_view = !0, e.set_sizes();
        }
      }(r), r ? (e._cols = null, e._colsS = null, e._table_view = !0, o()) : e._table_view = !1;
    };
  });
}, agenda_view: function(e) {
  e.date.add_agenda = function(o, r) {
    return e.date.add(o, 1 * r, "month");
  }, e.templates.agenda_time = function(o, r, s) {
    return s._timed ? `${this.event_date(o)} - ${this.event_date(r)}` : e.locale.labels.full_day;
  }, e.templates.agenda_text = function(o, r, s) {
    return s.text;
  };
  const i = e.date.date_to_str("%F %j"), t = e.date.date_to_str("%l");
  e.templates.agenda_day = function(o) {
    return `<div class="dhx_agenda_day_date">${i(o)}</div>
		<div class="dhx_agenda_day_dow">${t(o)}</div>`;
  }, e.templates.agenda_date = function(o, r) {
    return e.templates.month_date(e.getState().date);
  }, e.date.agenda_start = function(o) {
    return e.date.month_start(new Date(o));
  };
  let a = 0;
  e.attachEvent("onTemplatesReady", function() {
    var o = e.dblclick_dhx_cal_data;
    e.dblclick_dhx_cal_data = function() {
      if (this._mode == "agenda")
        !this.config.readonly && this.config.dblclick_create && this.addEventNow();
      else if (o)
        return o.apply(this, arguments);
    };
    var r = e.render_data;
    e.render_data = function(d) {
      if (this._mode != "agenda")
        return r.apply(this, arguments);
      _();
    };
    var s = e.render_view_data;
    function _() {
      const d = e.get_visible_events();
      d.sort(function(v, c) {
        return v.start_date > c.start_date ? 1 : -1;
      });
      const l = {};
      let u = e.getState().min_date;
      const g = e.getState().max_date;
      for (; u.valueOf() < g.valueOf(); )
        l[u.valueOf()] = [], u = e.date.add(u, 1, "day");
      let x = !1;
      if (d.forEach((v) => {
        let c = e.date.day_start(new Date(v.start_date));
        for (; c.valueOf() < v.end_date.valueOf(); )
          l[c.valueOf()] && (l[c.valueOf()].push(v), x = !0), c = e.date.day_start(e.date.add(c, 1, "day"));
      }), x) {
        let v = "";
        for (let c in l)
          e.ignore_agenda && e.ignore_agenda(new Date(1 * c)) || (v += n(new Date(1 * c), l[c]));
        e._els.dhx_cal_data[0].innerHTML = v;
      } else
        e._els.dhx_cal_data[0].innerHTML = `<div class="dhx_cal_agenda_no_events">${e.locale.labels.agenda_tab}</div>`;
      e._els.dhx_cal_data[0].scrollTop = a;
      let y = e._els.dhx_cal_data[0].querySelectorAll(".dhx_cal_agenda_event_line");
      e._reset_rendered_events();
      for (var h = 0; h < y.length - 1; h++)
        e._rendered[h] = y[h];
    }
    function n(d, l) {
      if (!l.length)
        return "";
      let u = `
<div class="dhx_cal_agenda_day" data-date="${e.templates.format_date(d)}" data-day="${d.getDay()}">
	<div class="dhx_cal_agenda_day_header">${e.templates.agenda_day(d)}</div>
	<div class="dhx_cal_agenda_day_events">
`;
      return l.forEach((g) => {
        u += function(x, y) {
          const h = e.templates.agenda_time(y.start_date, y.end_date, y), v = e.getState().select_id, c = e.templates.event_class(y.start_date, y.end_date, y), p = e.templates.agenda_text(y.start_date, y.end_date, y);
          let m = "";
          return (y.color || y.textColor) && (m = ` style="${y.color ? "--dhx-scheduler-event-background:" + y.color + ";" : ""}${y.textColor ? "--dhx-scheduler-event-color:" + y.textColor + ";" : ""}" `), `<div class="dhx_cal_agenda_event_line ${c || ""} ${y.id == v ? "dhx_cal_agenda_event_line_selected" : ""}" ${m} ${e.config.event_attribute}="${y.id}">
	<div class="dhx_cal_agenda_event_line_marker"></div>
	<div class="dhx_cal_agenda_event_line_time">${h}</div>
	<div class="dhx_cal_agenda_event_line_text">${p}</div>
</div>`;
        }(0, g);
      }), u += "</div></div>", u;
    }
    e.render_view_data = function() {
      return this._mode == "agenda" && (a = e._els.dhx_cal_data[0].scrollTop, e._els.dhx_cal_data[0].scrollTop = 0), s.apply(this, arguments);
    }, e.agenda_view = function(d) {
      if (d) {
        e._min_date = e.config.agenda_start || e.date.agenda_start(e._date), e._max_date = e.config.agenda_end || e.date.add_agenda(e._min_date, 1), e._cols = null, e._colsS = null, e._table_view = !0;
        const l = e._getNavDateElement();
        l && (l.innerHTML = e.templates.agenda_date(e._date)), e.set_sizes(), _();
      } else
        e._table_view = !1;
    };
  });
}, all_timed: function(e) {
  e.config.all_timed = "short", e.config.all_timed_month = !1, e.ext.allTimed = { isMainAreaEvent: function(_) {
    return !!(_._timed || e.config.all_timed === !0 || e.config.all_timed == "short" && i(_));
  } };
  var i = function(_) {
    return !((_.end_date - _.start_date) / 36e5 >= 24) || e._drag_mode == "resize" && e._drag_id == _.id;
  };
  e._safe_copy = function(_) {
    var n = null, d = e._copy_event(_);
    return _.event_pid && (n = e.getEvent(_.event_pid)), n && n.isPrototypeOf(_) && (delete d.event_length, delete d.event_pid, delete d.rec_pattern, delete d.rec_type), d;
  };
  var t = e._pre_render_events_line, a = e._pre_render_events_table, o = function(_, n) {
    return this._table_view ? a.call(this, _, n) : t.call(this, _, n);
  };
  e._pre_render_events_line = e._pre_render_events_table = function(_, n) {
    if (!this.config.all_timed || this._table_view && this._mode != "month" || this._mode == "month" && !this.config.all_timed_month)
      return o.call(this, _, n);
    for (var d = 0; d < _.length; d++) {
      var l = _[d];
      if (!l._timed)
        if (this.config.all_timed != "short" || i(l)) {
          var u = this._safe_copy(l);
          l._virtual ? u._first_chunk = !1 : u._first_chunk = !0, u._drag_resize = !1, u._virtual = !0, u.start_date = new Date(u.start_date), h(l) ? (u.end_date = v(u.start_date), this.config.last_hour != 24 && (u.end_date = c(u.start_date, this.config.last_hour))) : u.end_date = new Date(l.end_date);
          var g = !1;
          u.start_date < this._max_date && u.end_date > this._min_date && u.start_date < u.end_date && (_[d] = u, g = !0);
          var x = this._safe_copy(l);
          if (x._virtual = !0, x.end_date = new Date(x.end_date), x.start_date < this._min_date ? x.start_date = c(this._min_date, this.config.first_hour) : x.start_date = c(v(l.start_date), this.config.first_hour), x.start_date < this._max_date && x.start_date < x.end_date) {
            if (!g) {
              _[d--] = x;
              continue;
            }
            _.splice(d + 1, 0, x), x._last_chunk = !1;
          } else
            u._last_chunk = !0, u._drag_resize = !0;
        } else
          this._mode != "month" && _.splice(d--, 1);
    }
    var y = this._drag_mode != "move" && n;
    return o.call(this, _, y);
    function h(p) {
      var m = v(p.start_date);
      return +p.end_date > +m;
    }
    function v(p) {
      var m = e.date.add(p, 1, "day");
      return m = e.date.date_part(m);
    }
    function c(p, m) {
      var b = e.date.date_part(new Date(p));
      return b.setHours(m), b;
    }
  };
  var r = e.get_visible_events;
  e.get_visible_events = function(_) {
    return this.config.all_timed && this.config.multi_day ? r.call(this, !1) : r.call(this, _);
  }, e.attachEvent("onBeforeViewChange", function(_, n, d, l) {
    return e._allow_dnd = d == "day" || d == "week" || e.getView(d), !0;
  }), e._is_main_area_event = function(_) {
    return e.ext.allTimed.isMainAreaEvent(_);
  };
  var s = e.updateEvent;
  e.updateEvent = function(_) {
    var n, d, l = e.getEvent(_);
    l && (n = e.config.all_timed && !(e.isOneDayEvent(e._events[_]) || e.getState().drag_id)) && (d = e.config.update_render, e.config.update_render = !0), s.apply(e, arguments), l && n && (e.config.update_render = d);
  };
}, collision: function(e) {
  let i, t;
  function a(o) {
    e._get_section_view() && o && (i = e.getEvent(o)[e._get_section_property()]);
  }
  e.config.collision_limit = 1, e.attachEvent("onBeforeDrag", function(o) {
    return a(o), !0;
  }), e.attachEvent("onBeforeLightbox", function(o) {
    const r = e.getEvent(o);
    return t = [r.start_date, r.end_date], a(o), !0;
  }), e.attachEvent("onEventChanged", function(o) {
    if (!o || !e.getEvent(o))
      return !0;
    const r = e.getEvent(o);
    if (!e.checkCollision(r)) {
      if (!t)
        return !1;
      r.start_date = t[0], r.end_date = t[1], r._timed = this.isOneDayEvent(r);
    }
    return !0;
  }), e.attachEvent("onBeforeEventChanged", function(o, r, s) {
    return e.checkCollision(o);
  }), e.attachEvent("onEventAdded", function(o, r) {
    e.checkCollision(r) || e.deleteEvent(o);
  }), e.attachEvent("onEventSave", function(o, r, s) {
    if ((r = e._lame_clone(r)).id = o, !r.start_date || !r.end_date) {
      const _ = e.getEvent(o);
      r.start_date = new Date(_.start_date), r.end_date = new Date(_.end_date);
    }
    return (r.rrule && !r.recurring_event_id || r.rec_type) && e._roll_back_dates(r), e.checkCollision(r);
  }), e._check_sections_collision = function(o, r) {
    const s = e._get_section_property();
    return o[s] == r[s] && o.id != r.id;
  }, e.checkCollision = function(o) {
    let r = [];
    const s = e.config.collision_limit;
    if (o.rec_type) {
      let l = e.getRecDates(o);
      for (let u = 0; u < l.length; u++) {
        let g = e.getEvents(l[u].start_date, l[u].end_date);
        for (let x = 0; x < g.length; x++)
          (g[x].event_pid || g[x].id) != o.id && r.push(g[x]);
      }
    } else if (o.rrule) {
      let l = e.getRecDates(o);
      for (let u = 0; u < l.length; u++) {
        let g = e.getEvents(l[u].start_date, l[u].end_date);
        for (let x = 0; x < g.length; x++)
          (String(g[x].id).split("#")[0] || g[x].id) != o.id && r.push(g[x]);
      }
    } else {
      r = e.getEvents(o.start_date, o.end_date);
      for (let l = 0; l < r.length; l++) {
        let u = r[l];
        if (u.id == o.id || u.event_length && [u.event_pid, u.event_length].join("#") == o.id) {
          r.splice(l, 1);
          break;
        }
        if (u.recurring_event_id && [u.recurring_event_id, u._pid_time].join("#") == o.id) {
          r.splice(l, 1);
          break;
        }
        if (u.id && String(u.id).split("#")[0] == o.id) {
          r.splice(l, 1);
          break;
        }
      }
    }
    const _ = e._get_section_view(), n = e._get_section_property();
    let d = !0;
    if (_) {
      let l = 0;
      for (let u = 0; u < r.length; u++)
        r[u].id != o.id && this._check_sections_collision(r[u], o) && l++;
      l >= s && (d = !1);
    } else
      r.length >= s && (d = !1);
    if (!d) {
      let l = !e.callEvent("onEventCollision", [o, r]);
      return l || (o[n] = i || o[n]), l;
    }
    return d;
  };
}, container_autoresize: function(e) {
  e.config.container_autoresize = !0, e.config.month_day_min_height = 90, e.config.min_grid_size = 25, e.config.min_map_size = 400;
  var i = e._pre_render_events, t = !0, a = 0, o = 0;
  e._pre_render_events = function(u, g) {
    if (!e.config.container_autoresize || !t)
      return i.apply(this, arguments);
    var x = this.xy.bar_height, y = this._colsS.heights, h = this._colsS.heights = [0, 0, 0, 0, 0, 0, 0], v = this._els.dhx_cal_data[0];
    if (u = this._table_view ? this._pre_render_events_table(u, g) : this._pre_render_events_line(u, g), this._table_view)
      if (g)
        this._colsS.heights = y;
      else {
        var c = v.firstChild;
        const f = c.querySelectorAll(".dhx_cal_month_row");
        if (f && f.length) {
          for (var p = 0; p < f.length; p++) {
            if (h[p]++, h[p] * x > this._colsS.height - this.xy.month_head_height) {
              var m = f[p].querySelectorAll(".dhx_cal_month_cell"), b = this._colsS.height - this.xy.month_head_height;
              1 * this.config.max_month_events !== this.config.max_month_events || h[p] <= this.config.max_month_events ? b = h[p] * x : (this.config.max_month_events + 1) * x > this._colsS.height - this.xy.month_head_height && (b = (this.config.max_month_events + 1) * x), f[p].style.height = b + this.xy.month_head_height + "px";
              for (var D = 0; D < m.length; D++)
                m[D].childNodes[1].style.height = b + "px";
              h[p] = (h[p - 1] || 0) + m[0].offsetHeight;
            }
            h[p] = (h[p - 1] || 0) + f[p].querySelectorAll(".dhx_cal_month_cell")[0].offsetHeight;
          }
          h.unshift(0), c.parentNode.offsetHeight < c.parentNode.scrollHeight && c._h_fix;
        } else if (u.length || this._els.dhx_multi_day[0].style.visibility != "visible" || (h[0] = -1), u.length || h[0] == -1) {
          var k = (h[0] + 1) * x + 1;
          o != k + 1 && (this._obj.style.height = a - o + k - 1 + "px"), k += "px";
          const w = this._els.dhx_cal_navline[0].offsetHeight, E = this._els.dhx_cal_header[0].offsetHeight;
          v.style.height = this._obj.offsetHeight - w - E - (this.xy.margin_top || 0) + "px";
          var S = this._els.dhx_multi_day[0];
          S.style.height = k, S.style.visibility = h[0] == -1 ? "hidden" : "visible", S.style.display = h[0] == -1 ? "none" : "", (S = this._els.dhx_multi_day[1]).style.height = k, S.style.visibility = h[0] == -1 ? "hidden" : "visible", S.style.display = h[0] == -1 ? "none" : "", S.className = h[0] ? "dhx_multi_day_icon" : "dhx_multi_day_icon_small", this._dy_shift = (h[0] + 1) * x, h[0] = 0;
        }
      }
    return u;
  };
  var r = ["dhx_cal_navline", "dhx_cal_header", "dhx_multi_day", "dhx_cal_data"], s = function(u) {
    a = 0;
    for (var g = 0; g < r.length; g++) {
      var x = r[g], y = e._els[x] ? e._els[x][0] : null, h = 0;
      switch (x) {
        case "dhx_cal_navline":
        case "dhx_cal_header":
          h = y.offsetHeight;
          break;
        case "dhx_multi_day":
          h = y ? y.offsetHeight - 1 : 0, o = h;
          break;
        case "dhx_cal_data":
          var v = e.getState().mode;
          if (y.childNodes[1] && v != "month") {
            let k = 0;
            for (let S = 0; S < y.childNodes.length; S++)
              y.childNodes[S].offsetHeight > k && (k = y.childNodes[S].offsetHeight);
            h = k;
          } else
            h = Math.max(y.offsetHeight - 1, y.scrollHeight);
          if (v == "month")
            e.config.month_day_min_height && !u && (h = y.querySelectorAll(".dhx_cal_month_row").length * e.config.month_day_min_height), u && (y.style.height = h + "px");
          else if (v == "year")
            h = 190 * e.config.year_y;
          else if (v == "agenda") {
            if (h = 0, y.children && y.children.length)
              if (y.children.length === 1 && y.children[0].classList.contains("dhx_cal_agenda_no_events"))
                h = 300;
              else
                for (var c = 0; c < y.children.length; c++)
                  h += y.children[c].offsetHeight;
            h + 2 < e.config.min_grid_size ? h = e.config.min_grid_size : h += 2;
          } else if (v == "week_agenda") {
            let k = l(), S = y.querySelector(".dhx_wa_ev_body") || 0, f = window.getComputedStyle(y.querySelector(".dhx_wa_scale_bar")).getPropertyValue("--dhx-scheduler-week-agenda-scale-height") || 35;
            h = k * (1.1 * S.offsetHeight) + 4 * (parseInt(f) + 10);
          } else if (v == "map") {
            h = 0;
            var p = y.querySelectorAll(".dhx_map_line");
            for (c = 0; c < p.length; c++)
              h += p[c].offsetHeight;
            h + 2 < e.config.min_map_size ? h = e.config.min_map_size : h += 2;
          } else if (e._gridView)
            if (h = 0, y.childNodes[1].childNodes[0].childNodes && y.childNodes[1].childNodes[0].childNodes.length) {
              for (p = y.childNodes[1].childNodes[0].childNodes[0].childNodes, c = 0; c < p.length; c++)
                h += p[c].offsetHeight;
              (h += 2) < e.config.min_grid_size && (h = e.config.min_grid_size);
            } else
              h = e.config.min_grid_size;
          if (e.matrix && e.matrix[v]) {
            if (u)
              h += 0, y.style.height = h + "px";
            else {
              h = 0;
              for (var m = e.matrix[v], b = m.y_unit, D = 0; D < b.length; D++)
                h += m.getSectionHeight(b[D].key);
              e.$container.clientWidth != e.$container.scrollWidth && (h += d());
            }
            h -= 1;
          }
          (v == "day" || v == "week" || e._props && e._props[v]) && (h += 2);
      }
      a += h += 1;
    }
    e._obj.style.height = a + "px", u || e.updateView();
  };
  function _() {
    t = !1, e.callEvent("onAfterSchedulerResize", []), t = !0;
  }
  var n = function() {
    if (!e.config.container_autoresize || !t || e._drag_mode && e._drag_mode === "create" && e._mobile)
      return !0;
    var u = e.getState().mode;
    if (!u)
      return !0;
    var g = window.requestAnimationFrame || window.setTimeout, x = document.documentElement.scrollTop;
    g(function() {
      !e.$destroyed && e.$initialized && s();
    }), e.matrix && e.matrix[u] || u == "month" ? g(function() {
      !e.$destroyed && e.$initialized && (s(!0), document.documentElement.scrollTop = x, _());
    }, 1) : _();
  };
  function d() {
    var u = document.createElement("div");
    u.style.cssText = "visibility:hidden;position:absolute;left:-1000px;width:100px;padding:0px;margin:0px;height:110px;min-height:100px;overflow-y:scroll;", document.body.appendChild(u);
    var g = u.offsetWidth - u.clientWidth;
    return document.body.removeChild(u), g;
  }
  function l() {
    const u = document.querySelectorAll(".dhx_wa_row_autoresize"), g = [];
    return u.forEach((x) => {
      let y = 0;
      x.querySelectorAll(".dhx_wa_day_cont").forEach((h) => {
        const v = h.querySelectorAll(".dhx_wa_ev_body").length;
        v > y && (y = v);
      }), g.push(y);
    }), g.reduce((x, y) => x + y, 0);
  }
  e.attachEvent("onBeforeViewChange", function() {
    var u = e.config.container_autoresize;
    if (e.xy.$original_scroll_width || (e.xy.$original_scroll_width = e.xy.scroll_width), e.xy.scroll_width = u ? 0 : e.xy.$original_scroll_width, e.matrix)
      for (var g in e.matrix) {
        var x = e.matrix[g];
        x.$original_section_autoheight || (x.$original_section_autoheight = x.section_autoheight), x.section_autoheight = !u && x.$original_section_autoheight;
      }
    return !0;
  }), e.attachEvent("onViewChange", n), e.attachEvent("onXLE", n), e.attachEvent("onEventChanged", n), e.attachEvent("onEventCreated", n), e.attachEvent("onEventAdded", n), e.attachEvent("onEventDeleted", n), e.attachEvent("onAfterSchedulerResize", n), e.attachEvent("onClearAll", n), e.attachEvent("onBeforeExpand", function() {
    return t = !1, !0;
  }), e.attachEvent("onBeforeCollapse", function() {
    return t = !0, !0;
  });
}, cookie: function(e) {
  function i() {
    return (e._obj.id || "scheduler") + "_settings";
  }
  const t = e.date.date_to_str("%Y-%m-%d %H:%i"), a = e.date.str_to_date("%Y-%m-%d %H:%i");
  function o() {
    const s = function(d) {
      try {
        return window.localStorage.getItem(d);
      } catch {
        return null;
      }
    }(i());
    if (!s)
      return { date: null, mode: null };
    let _;
    try {
      _ = JSON.parse(s);
    } catch {
      return { date: null, mode: null };
    }
    if (!_ || typeof _ != "object")
      return { date: null, mode: null };
    let n = null;
    if (typeof _.date == "string" && _.date.length > 0)
      try {
        n = a(_.date), isNaN(+n) && (n = null);
      } catch {
        n = null;
      }
    return { date: n, mode: typeof _.mode == "string" ? _.mode : null };
  }
  const r = e._getInitialState;
  e._getInitialState = function(s) {
    const _ = r.call(this, s);
    if (function() {
      if (!e._get_url_nav)
        return !1;
      const l = e._get_url_nav();
      return !!l && !!(l.date || l.mode || l.event);
    }())
      return _;
    const n = o(), d = { date: _.date, mode: _.mode };
    if (n.date && (d.date = n.date), n.mode)
      try {
        this.isViewExists(n.mode) && (d.mode = n.mode);
      } catch {
      }
    return d;
  }, e.attachEvent("onViewChange", function(s, _) {
    const n = i(), d = { date: t(_), mode: s };
    return function(l, u) {
      try {
        return window.localStorage.setItem(l, u), !0;
      } catch {
        return !1;
      }
    }(n, JSON.stringify(d)), !0;
  });
}, daytimeline: function(e) {
  $t(e);
  var i = e.createTimelineView;
  e.createTimelineView = function(t) {
    if (t.render == "days") {
      var a = t.name, o = t.y_property = "timeline-week" + a;
      t.y_unit = [], t.render = "bar", t.days = t.days || 7, i.call(this, t), e.templates[a + "_scalex_class"] = function() {
      }, e.templates[a + "_scaley_class"] = function() {
      }, e.templates[a + "_scale_label"] = function(b, D, k) {
        return e.templates.day_date(D);
      }, e.date[a + "_start"] = function(b) {
        return b = e.date.week_start(b), b = e.date.add(b, t.x_step * t.x_start, t.x_unit);
      }, e.date["add_" + a] = function(b, D) {
        return e.date.add(b, D * t.days, "day");
      };
      var r = e._renderMatrix;
      e._renderMatrix = function(b, D) {
        b && function() {
          var k = new Date(e.getState().date), S = e.date[a + "_start"](k);
          S = e.date.date_part(S);
          var f = [], w = e.matrix[a];
          w.y_unit = f, w.order = {};
          for (var E = 0; E < t.days; E++)
            f.push({ key: +S, label: S }), w.order[w.y_unit[E].key] = E, S = e.date.add(S, 1, "day");
        }(), r.apply(this, arguments);
      };
      var s = e.checkCollision;
      e.checkCollision = function(b) {
        return b[o] && delete (b = function(D) {
          var k = {};
          for (var S in D)
            k[S] = D[S];
          return k;
        }(b))[o], s.apply(e, [b]);
      }, e.attachEvent("onBeforeDrag", function(b, D, k) {
        var S = k.target || k.srcElement, f = e._getClassName(S);
        if (D == "resize")
          f.indexOf("dhx_event_resize_end") < 0 ? e._w_line_drag_from_start = !0 : e._w_line_drag_from_start = !1;
        else if (D == "move" && f.indexOf("no_drag_move") >= 0)
          return !1;
        return !0;
      });
      var _ = e["mouse_" + a];
      e["mouse_" + a] = function(b) {
        var D;
        this._drag_event && (D = this._drag_event._move_delta);
        var k = e.matrix[this._mode];
        if (k.scrollable && !b.converted && (b.converted = 1, b.x -= -k._x_scroll, b.y += k._y_scroll), D === void 0 && e._drag_mode == "move") {
          var S = { y: b.y };
          e._resolve_timeline_section(k, S);
          var f = b.x - k.dx, w = new Date(S.section);
          p(e._timeline_drag_date(k, f), w);
          var E = e._drag_event, M = this.getEvent(this._drag_id);
          M && (E._move_delta = (M.start_date - w) / 6e4, this.config.preserve_length && b._ignores && (E._move_delta = this._get_real_event_length(M.start_date, w, k), E._event_length = this._get_real_event_length(M.start_date, M.end_date, k)));
        }
        if (b = _.apply(e, arguments), e._drag_mode && e._drag_mode != "move") {
          var N = null;
          N = e._drag_event && e._drag_event["timeline-week" + a] ? new Date(e._drag_event["timeline-week" + a]) : new Date(b.section), b.y += Math.round((N - e.date.date_part(new Date(e._min_date))) / (6e4 * this.config.time_step)), e._drag_mode == "resize" && (b.resize_from_start = e._w_line_drag_from_start);
        } else if (e._drag_event) {
          var T = Math.floor(Math.abs(b.y / (1440 / e.config.time_step)));
          T *= b.y > 0 ? 1 : -1, b.y = b.y % (1440 / e.config.time_step);
          var C = e.date.date_part(new Date(e._min_date));
          C.valueOf() != new Date(b.section).valueOf() && (b.x = Math.floor((b.section - C) / 864e5), b.x += T);
        }
        return b;
      }, e.attachEvent("onEventCreated", function(b, D) {
        return e._events[b] && delete e._events[b][o], !0;
      }), e.attachEvent("onBeforeEventChanged", function(b, D, k, S) {
        return e._events[b.id] && delete e._events[b.id][o], !0;
      });
      var n = e._update_timeline_section;
      e._update_timeline_section = function(b) {
        var D, k;
        this._mode == a && (D = b.event) && (k = e._get_copied_event(D.id, e.date.day_start(new Date(D.start_date.valueOf())))) && (b.event._sorder = k._sorder, b.event._count = k._count), n.apply(this, arguments), D && k && (k._count = D._count, k._sorder = D._sorder);
      };
      var d = e.render_view_data;
      e.render_view_data = function(b, D) {
        return this._mode == a && b && (b = y(b), e._restore_render_flags(b)), d.apply(e, [b, D]);
      };
      var l = e.get_visible_events;
      e.get_visible_events = function() {
        if (this._mode == a) {
          this._clear_copied_events(), e._max_date = e.date.date_part(e.date.add(e._min_date, t.days, "day"));
          var b = l.apply(e, arguments);
          return b = y(b), e._register_copies_array(b), b;
        }
        return l.apply(e, arguments);
      };
      var u = e.addEventNow;
      e.addEventNow = function(b) {
        if (e.getState().mode == a)
          if (b[o]) {
            var D = new Date(b[o]);
            x(D, b.start_date), x(D, b.end_date);
          } else {
            var k = new Date(b.start_date);
            b[o] = +e.date.date_part(k);
          }
        return u.apply(e, arguments);
      };
      var g = e._render_marked_timespan;
      e._render_marked_timespan = function() {
        if (e._mode != a)
          return g.apply(this, arguments);
      };
    } else
      i.apply(this, arguments);
    function x(b, D) {
      D.setDate(1), D.setFullYear(b.getFullYear()), D.setMonth(b.getMonth()), D.setDate(b.getDate());
    }
    function y(b) {
      for (var D = [], k = 0; k < b.length; k++) {
        var S = v(b[k]);
        if (e.isOneDayEvent(S))
          c(S), D.push(S);
        else {
          for (var f = new Date(Math.min(+S.end_date, +e._max_date)), w = new Date(Math.max(+S.start_date, +e._min_date)), E = []; +w < +f; ) {
            var M = v(S);
            M.start_date = w, M.end_date = new Date(Math.min(+m(M.start_date), +f)), w = m(w), c(M), D.push(M), E.push(M);
          }
          h(E, S);
        }
      }
      return D;
    }
    function h(b, D) {
      for (var k = !1, S = !1, f = 0, w = b.length; f < w; f++) {
        var E = b[f];
        k = +E._w_start_date == +D.start_date, S = +E._w_end_date == +D.end_date, E._no_resize_start = E._no_resize_end = !0, k && (E._no_resize_start = !1), S && (E._no_resize_end = !1);
      }
    }
    function v(b) {
      var D = e.getEvent(b.event_pid);
      return D && D.isPrototypeOf(b) ? (delete (b = e._copy_event(b)).event_length, delete b.event_pid, delete b.rec_pattern, delete b.rec_type) : b = e._lame_clone(b), b;
    }
    function c(b) {
      if (!b._w_start_date || !b._w_end_date) {
        var D = e.date, k = b._w_start_date = new Date(b.start_date), S = b._w_end_date = new Date(b.end_date);
        b[o] = +D.date_part(b.start_date), b._count || (b._count = 1), b._sorder || (b._sorder = 0);
        var f = S - k;
        b.start_date = new Date(e._min_date), p(k, b.start_date), b.end_date = new Date(+b.start_date + f), k.getTimezoneOffset() != S.getTimezoneOffset() && (b.end_date = new Date(b.end_date.valueOf() + 6e4 * (k.getTimezoneOffset() - S.getTimezoneOffset())));
      }
    }
    function p(b, D) {
      D.setMinutes(b.getMinutes()), D.setHours(b.getHours());
    }
    function m(b) {
      var D = e.date.add(b, 1, "day");
      return D = e.date.date_part(D);
    }
  };
}, drag_between: function(e) {
  window.Scheduler && window.Scheduler.plugin && (window.Scheduler._outer_drag = et), ra.push(e), ht || ia(e), e.config.drag_in = !0, e.config.drag_out = !0, e.templates.event_outside = function(t, a, o) {
  };
  var i = et;
  e.attachEvent("onTemplatesReady", function() {
    e.event(e._obj, "mousemove", function(t) {
      i.target_scheduler = e;
    }), e.event(e._obj, "mouseup", function(t) {
      i.target_scheduler = e;
    });
  });
}, editors: function(e) {
  e.form_blocks.combo = { render: function(i) {
    i.cached_options || (i.cached_options = {});
    const t = i.height ? `style='height:${i.height}px;'` : "";
    var a = "";
    return a += `<div class='${i.type}' ${t}></div>`;
  }, set_value: function(i, t, a, o) {
    (function() {
      x();
      var g = e.attachEvent("onAfterLightbox", function() {
        x(), e.detachEvent(g);
      });
      function x() {
        if (i._combo && i._combo.DOMParent) {
          var y = i._combo;
          y.unload ? y.unload() : y.destructor && y.destructor(), y.DOMParent = y.DOMelem = null;
        }
      }
    })(), window.dhx_globalImgPath = o.image_path || "/", i._combo = new dhtmlXCombo(i, o.name, i.offsetWidth - 8), o.onchange && i._combo.attachEvent("onChange", o.onchange), o.options_height && i._combo.setOptionHeight(o.options_height);
    var r = i._combo;
    if (r.enableFilteringMode(o.filtering, o.script_path || null, !!o.cache), o.script_path) {
      var s = a[o.map_to];
      s ? o.cached_options[s] ? (r.addOption(s, o.cached_options[s]), r.disable(1), r.selectOption(0), r.disable(0)) : e.ajax.get(o.script_path + "?id=" + s + "&uid=" + e.uid(), function(g) {
        var x, y = g.xmlDoc.responseText;
        try {
          x = JSON.parse(y).options[0].text;
        } catch {
          x = e.ajax.xpath("//option", g.xmlDoc)[0].childNodes[0].nodeValue;
        }
        o.cached_options[s] = x, r.addOption(s, x), r.disable(1), r.selectOption(0), r.disable(0);
      }) : r.setComboValue("");
    } else {
      for (var _ = [], n = 0; n < o.options.length; n++) {
        var d = o.options[n], l = [d.key, d.label, d.css];
        _.push(l);
      }
      if (r.addOption(_), a[o.map_to]) {
        var u = r.getIndexByValue(a[o.map_to]);
        r.selectOption(u);
      }
    }
  }, get_value: function(i, t, a) {
    var o = i._combo.getSelectedValue();
    return a.script_path && (a.cached_options[o] = i._combo.getSelectedText()), o;
  }, focus: function(i) {
  } }, e.form_blocks.radio = { render: function(i) {
    var t = "";
    t += `<div class='dhx_cal_ltext dhx_cal_radio ${i.vertical ? "dhx_cal_radio_vertical" : ""}' style='height:${i.height}px;'>`;
    for (var a = 0; a < i.options.length; a++) {
      var o = e.uid();
      t += "<label class='dhx_cal_radio_item' for='" + o + "'><input id='" + o + "' type='radio' name='" + i.name + "' value='" + i.options[a].key + "'><span> " + i.options[a].label + "</span></label>";
    }
    return t += "</div>";
  }, set_value: function(i, t, a, o) {
    for (var r = i.getElementsByTagName("input"), s = 0; s < r.length; s++) {
      r[s].checked = !1;
      var _ = a[o.map_to] || t;
      r[s].value == _ && (r[s].checked = !0);
    }
  }, get_value: function(i, t, a) {
    for (var o = i.getElementsByTagName("input"), r = 0; r < o.length; r++)
      if (o[r].checked)
        return o[r].value;
  }, focus: function(i) {
  } }, e.form_blocks.checkbox = { render: function(i) {
    return e.config.wide_form ? '<div class="dhx_cal_wide_checkbox"></div>' : "";
  }, set_value: function(i, t, a, o) {
    i = e._lightbox.querySelector(`#${o.id}`), o.height && (i.style.height = `${o.height}px`);
    var r = e.uid(), s = o.checked_value !== void 0 ? t == o.checked_value : !!t;
    i.className += " dhx_cal_checkbox";
    var _ = "<input id='" + r + "' type='checkbox' value='true' name='" + o.name + "'" + (s ? "checked='true'" : "") + "'>", n = "<label for='" + r + "'>" + (e.locale.labels["section_" + o.name] || o.name) + "</label>";
    if (e.config.wide_form ? (i.innerHTML = n, i.nextSibling.innerHTML = _) : i.innerHTML = _ + n, o.handler) {
      var d = i.getElementsByTagName("input")[0];
      if (d.$_eventAttached)
        return;
      d.$_eventAttached = !0, e.event(d, "click", o.handler);
    }
  }, get_value: function(i, t, a) {
    var o = (i = e._lightbox.querySelector(`#${a.id}`)).getElementsByTagName("input")[0];
    return o || (o = i.nextSibling.getElementsByTagName("input")[0]), o.checked ? a.checked_value || !0 : a.unchecked_value || !1;
  }, focus: function(i) {
  } };
}, expand: function(e) {
  e.ext.fullscreen = { toggleIcon: null }, e.expand = function() {
    if (e.callEvent("onBeforeExpand", [])) {
      var i = e._obj;
      do
        i._position = i.style.position || "", i.style.position = "static";
      while ((i = i.parentNode) && i.style);
      (i = e._obj).style.position = "absolute", i._width = i.style.width, i._height = i.style.height, i.style.width = i.style.height = "100%", i.style.top = i.style.left = "0px";
      var t = document.body;
      t.scrollTop = 0, (t = t.parentNode) && (t.scrollTop = 0), document.body._overflow = document.body.style.overflow || "", document.body.style.overflow = "hidden", e._maximize(), e.callEvent("onExpand", []);
    }
  }, e.collapse = function() {
    if (e.callEvent("onBeforeCollapse", [])) {
      var i = e._obj;
      do
        i.style.position = i._position;
      while ((i = i.parentNode) && i.style);
      (i = e._obj).style.width = i._width, i.style.height = i._height, document.body.style.overflow = document.body._overflow, e._maximize(), e.callEvent("onCollapse", []);
    }
  }, e.attachEvent("onTemplatesReady", function() {
    var i = document.createElement("div");
    i.className = "dhx_expand_icon", e.ext.fullscreen.toggleIcon = i, i.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
	<g>
	<line x1="0.5" y1="5" x2="0.5" y2="3.0598e-08" stroke="var(--dhx-scheduler-base-colors-icons)"/>
	<line y1="0.5" x2="5" y2="0.5" stroke="var(--dhx-scheduler-base-colors-icons)"/>
	<line x1="0.5" y1="11" x2="0.5" y2="16" stroke="var(--dhx-scheduler-base-colors-icons)"/>
	<line y1="15.5" x2="5" y2="15.5" stroke="var(--dhx-scheduler-base-colors-icons)"/>
	<line x1="11" y1="0.5" x2="16" y2="0.5" stroke="var(--dhx-scheduler-base-colors-icons)"/>
	<line x1="15.5" y1="2.18557e-08" x2="15.5" y2="5" stroke="var(--dhx-scheduler-base-colors-icons)"/>
	<line x1="11" y1="15.5" x2="16" y2="15.5" stroke="var(--dhx-scheduler-base-colors-icons)"/>
	<line x1="15.5" y1="16" x2="15.5" y2="11" stroke="var(--dhx-scheduler-base-colors-icons)"/>
	</g>
	</svg>
	`, e._obj.appendChild(i), e.event(i, "click", function() {
      e.expanded ? e.collapse() : e.expand();
    });
  }), e._maximize = function() {
    this.expanded = !this.expanded, this.expanded ? this.ext.fullscreen.toggleIcon.classList.add("dhx_expand_icon--expanded") : this.ext.fullscreen.toggleIcon.classList.remove("dhx_expand_icon--expanded");
    for (var i = ["left", "top"], t = 0; t < i.length; t++) {
      var a = e["_prev_margin_" + i[t]];
      e.xy["margin_" + i[t]] ? (e["_prev_margin_" + i[t]] = e.xy["margin_" + i[t]], e.xy["margin_" + i[t]] = 0) : a && (e.xy["margin_" + i[t]] = e["_prev_margin_" + i[t]], delete e["_prev_margin_" + i[t]]);
    }
    e.setCurrentView();
  };
}, export_api: function(e) {
  (function() {
    function i(a, o) {
      for (var r in o)
        a[r] || (a[r] = o[r]);
      return a;
    }
    function t(a, o) {
      var r = {};
      return (a = o._els[a]) && a[0] ? (r.x = a[0].scrollWidth, r.y = a[0].scrollHeight) : (r.x = 0, r.y = 0), r;
    }
    window.dhtmlxAjax || (window.dhtmlxAjax = { post: function(a, o, r) {
      return window.dhx4.ajax.post(a, o, r);
    }, get: function(a, o) {
      return window.ajax.get(a, o);
    } }), function(a) {
      function o() {
        var r = a.getState().mode;
        return a.matrix && a.matrix[r] ? a.matrix[r] : null;
      }
      a.exportToPDF = function(r) {
        (r = i(r || {}, { name: "calendar.pdf", format: "A4", orientation: "landscape", dpi: 96, zoom: 1, rtl: a.config.rtl })).html = this._export_html(r), r.mode = this.getState().mode, this._send_to_export(r, "pdf");
      }, a.exportToPNG = function(r) {
        (r = i(r || {}, { name: "calendar.png", format: "A4", orientation: "landscape", dpi: 96, zoom: 1, rtl: a.config.rtl })).html = this._export_html(r), r.mode = this.getState().mode, this._send_to_export(r, "png");
      }, a.exportToICal = function(r) {
        r = i(r || {}, { name: "calendar.ical", data: this._serialize_plain(null, r) }), this._send_to_export(r, "ical");
      }, a.exportToExcel = function(r) {
        r = i(r || {}, { name: "calendar.xlsx", title: "Events", data: this._serialize_plain(this.templates.xml_format, r), columns: this._serialize_columns() }), this._send_to_export(r, "excel");
      }, a._ajax_to_export = function(r, s, _) {
        delete r.callback;
        var n = r.server || "https://export.dhtmlx.com/scheduler";
        window.dhtmlxAjax.post(n, "type=" + s + "&store=1&data=" + encodeURIComponent(JSON.stringify(r)), function(d) {
          var l = null;
          if (!(d.xmlDoc.status > 400))
            try {
              l = JSON.parse(d.xmlDoc.responseText);
            } catch {
            }
          _(l);
        });
      }, a._plain_export_copy = function(r, s) {
        var _ = {};
        for (var n in r)
          _[n] = r[n];
        return _.start_date = s(_.start_date), _.end_date = s(_.end_date), _.$text = this.templates.event_text(r.start_date, r.end_date, r), _;
      }, a._serialize_plain = function(r, s) {
        var _;
        r = r || a.date.date_to_str("%Y%m%dT%H%i%s", !0), _ = s && s.start && s.end ? a.getEvents(s.start, s.end) : a.getEvents();
        for (var n = [], d = 0; d < _.length; d++)
          n[d] = this._plain_export_copy(_[d], r);
        return n;
      }, a._serialize_columns = function() {
        return [{ id: "start_date", header: "Start Date", width: 30 }, { id: "end_date", header: "End Date", width: 30 }, { id: "$text", header: "Text", width: 100 }];
      }, a._send_to_export = function(r, s) {
        if (r.version || (r.version = a.version), r.skin || (r.skin = a.skin), r.callback)
          return a._ajax_to_export(r, s, r.callback);
        var _ = this._create_hidden_form();
        _.firstChild.action = r.server || "https://export.dhtmlx.com/scheduler", _.firstChild.childNodes[0].value = JSON.stringify(r), _.firstChild.childNodes[1].value = s, _.firstChild.submit();
      }, a._create_hidden_form = function() {
        if (!this._hidden_export_form) {
          var r = this._hidden_export_form = document.createElement("div");
          r.style.display = "none", r.innerHTML = "<form method='POST' target='_blank'><input type='text' name='data'><input type='hidden' name='type' value=''></form>", document.body.appendChild(r);
        }
        return this._hidden_export_form;
      }, a._get_export_size = function(r, s, _, n, d, l, u) {
        n = parseInt(n) / 25.4 || 4;
        var g = { A5: { x: 148, y: 210 }, A4: { x: 210, y: 297 }, A3: { x: 297, y: 420 }, A2: { x: 420, y: 594 }, A1: { x: 594, y: 841 }, A0: { x: 841, y: 1189 } }, x = t("dhx_cal_data", this).x, y = { y: t("dhx_cal_data", this).y + t("dhx_cal_header", this).y + t("dhx_multi_day", this).y };
        return y.x = r === "full" ? x : Math.floor((s === "landscape" ? g[r].y : g[r].x) * n), u && (y.x *= parseFloat(u.x) || 1, y.y *= parseFloat(u.y) || 1), y;
      }, a._export_html = function(r) {
        var s = function() {
          var d = void 0, l = void 0, u = o();
          return u && (l = u.scrollable, d = u.smart_rendering), { nav_height: a.xy.nav_height, scroll_width: a.xy.scroll_width, style_width: a._obj.style.width, style_height: a._obj.style.height, timeline_scrollable: l, timeline_smart_rendering: d };
        }(), _ = a._get_export_size(r.format, r.orientation, r.zoom, r.dpi, r.header, r.footer, r.scales), n = "";
        try {
          (function(d, l) {
            a._obj.style.width = d.x + "px", a._obj.style.height = d.y + "px", a.xy.nav_height = 0, a.xy.scroll_width = 0;
            var u = o();
            (l.timeline_scrollable || l.timeline_smart_rendering) && (u.scrollable = !1, u.smart_rendering = !1);
          })(_, s), a.setCurrentView(), n = a._obj.innerHTML;
        } catch (d) {
          console.error(d);
        } finally {
          (function(d) {
            a.xy.scroll_width = d.scroll_width, a.xy.nav_height = d.nav_height, a._obj.style.width = d.style_width, a._obj.style.height = d.style_height;
            var l = o();
            (d.timeline_scrollable || d.timeline_smart_rendering) && (l.scrollable = d.timeline_scrollable, l.smart_rendering = d.timeline_smart_rendering);
          })(s), a.setCurrentView();
        }
        return n;
      };
    }(e);
  })();
}, grid_view: function(e) {
  e._grid = { names: {}, sort_rules: { int: function(i, t, a) {
    return 1 * a(i) < 1 * a(t) ? 1 : -1;
  }, str: function(i, t, a) {
    return a(i) < a(t) ? 1 : -1;
  }, date: function(i, t, a) {
    return new Date(a(i)) < new Date(a(t)) ? 1 : -1;
  } }, _getObjName: function(i) {
    return "grid_" + i;
  }, _getViewName: function(i) {
    return i.replace(/^grid_/, "");
  } }, e.createGridView = function(i) {
    var t = i.name || "grid", a = e._grid._getObjName(t);
    function o(_) {
      return !(_ !== void 0 && (1 * _ != _ || _ < 0));
    }
    e._grid.names[t] = t, e.config[t + "_start"] = i.from || /* @__PURE__ */ new Date(0), e.config[t + "_end"] = i.to || new Date(9999, 1, 1), e[a] = i, e[a].defPadding = 8, e[a].columns = e[a].fields, e[a].unit = i.unit || "month", e[a].step = i.step || 1, delete e[a].fields;
    for (var r = e[a].columns, s = 0; s < r.length; s++)
      o(r[s].width) && (r[s].initialWidth = r[s].width), o(r[s].paddingLeft) || delete r[s].paddingLeft, o(r[s].paddingRight) || delete r[s].paddingRight;
    e[a].select = i.select === void 0 || i.select, e.locale.labels[t + "_tab"] === void 0 && (e.locale.labels[t + "_tab"] = e[a].label || e.locale.labels.grid_tab), e[a]._selected_divs = [], e.date[t + "_start"] = function(_) {
      return e.date[i.unit + "_start"] ? e.date[i.unit + "_start"](_) : _;
    }, e.date["add_" + t] = function(_, n) {
      return e.date.add(_, n * e[a].step, e[a].unit);
    }, e.templates[t + "_date"] = function(_, n) {
      return e.config.rtl ? e.templates.day_date(n) + " - " + e.templates.day_date(_) : e.templates.day_date(_) + " - " + e.templates.day_date(n);
    }, e.templates[t + "_full_date"] = function(_, n, d) {
      return e.isOneDayEvent(d) ? this[t + "_single_date"](_) : e.config.rtl ? e.templates.day_date(n) + " &ndash; " + e.templates.day_date(_) : e.templates.day_date(_) + " &ndash; " + e.templates.day_date(n);
    }, e.templates[t + "_single_date"] = function(_) {
      return e.templates.day_date(_) + " " + this.event_date(_);
    }, e.templates[t + "_field"] = function(_, n) {
      return n[_];
    }, e.attachEvent("onTemplatesReady", function() {
      e.attachEvent("onEventSelected", function(d) {
        if (this._mode == t && e[a].select)
          return e._grid.selectEvent(d, t), !1;
      }), e.attachEvent("onEventUnselected", function(d) {
        this._mode == t && e[a].select && e._grid.unselectEvent("", t);
      });
      var _ = e.render_data;
      e.render_data = function(d) {
        if (this._mode != t)
          return _.apply(this, arguments);
        e._grid._fill_grid_tab(a);
      };
      var n = e.render_view_data;
      e.render_view_data = function() {
        var d = e._els.dhx_cal_data[0].lastChild;
        return this._mode == t && d && (e._grid._gridScrollTop = d.scrollTop), n.apply(this, arguments);
      };
    }), e[t + "_view"] = function(_) {
      if (e._grid._sort_marker = null, delete e._gridView, e._grid._gridScrollTop = 0, e._reset_rendered_events(), e[a]._selected_divs = [], _) {
        var n = null, d = null;
        e[a].paging ? (n = e.date[t + "_start"](new Date(e._date)), d = e.date["add_" + t](n, 1)) : (n = e.config[t + "_start"], d = e.config[t + "_end"]), e._min_date = n, e._max_date = d, e._grid.set_full_view(a);
        var l = "";
        +n > +/* @__PURE__ */ new Date(0) && +d < +new Date(9999, 1, 1) && (l = e.templates[t + "_date"](n, d));
        var u = e._getNavDateElement();
        u && (u.innerHTML = l), e._gridView = a;
      }
    };
  }, e.dblclick_dhx_grid_area = function() {
    !this.config.readonly && this.config.dblclick_create && this.addEventNow();
  }, e._click.dhx_cal_header && (e._old_header_click = e._click.dhx_cal_header), e._click.dhx_cal_header = function(i) {
    if (e._gridView) {
      var t = i || window.event, a = e._grid._get_target_column(t, e._gridView);
      e._grid._toggle_sort_state(e._gridView, a.id), e.clear_view(), e._grid._fill_grid_tab(e._gridView);
    } else if (e._old_header_click)
      return e._old_header_click.apply(this, arguments);
  }, e._grid.selectEvent = function(i, t) {
    if (e.callEvent("onBeforeRowSelect", [i])) {
      var a = e._grid._getObjName(t);
      e.for_rendered(i, function(o) {
        o.classList.add("dhx_grid_event_selected"), e[a]._selected_divs.push(o);
      });
    }
  }, e._grid._unselectDiv = function(i) {
    i.className = i.classList.remove("dhx_grid_event_selected");
  }, e._grid.unselectEvent = function(i, t) {
    var a = e._grid._getObjName(t);
    if (a && e[a]._selected_divs)
      if (i) {
        for (o = 0; o < e[a]._selected_divs.length; o++)
          if (e[a]._selected_divs[o].getAttribute(e.config.event_attribute) == i) {
            e._grid._unselectDiv(e[a]._selected_divs[o]), e[a]._selected_divs.slice(o, 1);
            break;
          }
      } else {
        for (var o = 0; o < e[a]._selected_divs.length; o++)
          e._grid._unselectDiv(e[a]._selected_divs[o]);
        e[a]._selected_divs = [];
      }
  }, e._grid._get_target_column = function(i, t) {
    var a = i.originalTarget || i.srcElement;
    e._getClassName(a) == "dhx_grid_view_sort" && (a = a.parentNode);
    for (var o = 0, r = 0; r < a.parentNode.childNodes.length; r++)
      if (a.parentNode.childNodes[r] == a) {
        o = r;
        break;
      }
    return e[t].columns[o];
  }, e._grid._get_sort_state = function(i) {
    return e[i].sort;
  }, e._grid._toggle_sort_state = function(i, t) {
    var a = this._get_sort_state(i), o = e[i];
    a && a.column == t ? a.direction = a.direction == "asc" ? "desc" : "asc" : o.sort = { column: t, direction: "desc" };
  }, e._grid._get_sort_value_for_column = function(i) {
    var t = null;
    if (i.template) {
      var a = i.template;
      t = function(r) {
        return a(r.start_date, r.end_date, r);
      };
    } else {
      var o = i.id;
      o == "date" && (o = "start_date"), t = function(r) {
        return r[o];
      };
    }
    return t;
  }, e._grid.draw_sort_marker = function(i, t) {
    if (e._grid._sort_marker && (e._grid._sort_marker.className = e._grid._sort_marker.className.replace(/( )?dhx_grid_sort_(asc|desc)/, ""), e._grid._sort_marker.removeChild(e._grid._sort_marker.lastChild)), t) {
      var a = e._grid._get_column_node(i, t.column);
      a.className += " dhx_grid_sort_" + t.direction, e._grid._sort_marker = a;
      var o = "<div class='dhx_grid_view_sort' style='left:" + (+a.style.width.replace("px", "") - 15 + a.offsetLeft) + "px'>&nbsp;</div>";
      a.innerHTML += o;
    }
  }, e._grid.sort_grid = function(i) {
    i = i || { direction: "desc", value: function(a) {
      return a.start_date;
    }, rule: e._grid.sort_rules.date };
    var t = e.get_visible_events();
    return t.sort(function(a, o) {
      return i.rule(a, o, i.value);
    }), i.direction == "asc" && (t = t.reverse()), t;
  }, e._grid.set_full_view = function(i) {
    if (i) {
      var t = e._grid._print_grid_header(i);
      e._els.dhx_cal_header[0].innerHTML = t, e._table_view = !0, e.set_sizes();
    }
  }, e._grid._calcPadding = function(i, t) {
    return (i.paddingLeft !== void 0 ? 1 * i.paddingLeft : e[t].defPadding) + (i.paddingRight !== void 0 ? 1 * i.paddingRight : e[t].defPadding);
  }, e._grid._getStyles = function(i, t) {
    for (var a = [], o = "", r = 0; t[r]; r++)
      switch (o = t[r] + ":", t[r]) {
        case "text-align":
          i.align && a.push(o + i.align);
          break;
        case "vertical-align":
          i.valign && a.push(o + i.valign);
          break;
        case "padding-left":
          i.paddingLeft !== void 0 && a.push(o + (i.paddingLeft || "0") + "px");
          break;
        case "padding-right":
          i.paddingRight !== void 0 && a.push(o + (i.paddingRight || "0") + "px");
      }
    return a;
  }, e._grid._get_column_node = function(i, t) {
    for (var a = -1, o = 0; o < i.length; o++)
      if (i[o].id == t) {
        a = o;
        break;
      }
    return a < 0 ? null : e._obj.querySelectorAll(".dhx_grid_line > div")[a];
  }, e._grid._get_sort_rule = function(i) {
    var t, a = e[i], o = this._get_sort_state(i);
    if (o) {
      for (var r, s = 0; s < a.columns.length; s++)
        if (a.columns[s].id == o.column) {
          r = a.columns[s];
          break;
        }
      if (r) {
        var _ = e._grid._get_sort_value_for_column(r), n = r.sort;
        typeof n != "function" && (n = e._grid.sort_rules[n] || e._grid.sort_rules.str), t = { direction: o.direction, rule: n, value: _ };
      }
    }
    return t;
  }, e._grid._fill_grid_tab = function(i) {
    var t = e[i], a = this._get_sort_state(i), o = this._get_sort_rule(i);
    o && e._grid.draw_sort_marker(t.columns, a);
    for (var r = e._grid.sort_grid(o), s = e[i].columns, _ = "<div>", n = -1, d = 0; d < s.length; d++)
      n += s[d].width, d < s.length - 1 && (_ += "<div class='dhx_grid_v_border' style='" + (e.config.rtl ? "right" : "left") + ":" + n + "px'></div>");
    for (_ += "</div>", _ += "<div class='dhx_grid_area'><table " + e._waiAria.gridAttrString() + ">", d = 0; d < r.length; d++)
      _ += e._grid._print_event_row(r[d], i);
    _ += "</table></div>", e._els.dhx_cal_data[0].innerHTML = _, e._els.dhx_cal_data[0].lastChild.scrollTop = e._grid._gridScrollTop || 0;
    var l = e._els.dhx_cal_data[0].getElementsByTagName("tr");
    for (e._reset_rendered_events(), d = 0; d < l.length; d++)
      e._rendered[d] = l[d];
  }, e._grid._getCellContent = function(i, t) {
    var a = e.getState().mode;
    return t.template ? t.template(i.start_date, i.end_date, i) : t.id == "date" ? e.templates[a + "_full_date"](i.start_date, i.end_date, i) : t.id == "start_date" || t.id == "end_date" ? e.templates[a + "_single_date"](i[t.id]) : e.templates[a + "_field"](t.id, i);
  }, e._grid._print_event_row = function(i, t) {
    var a = [];
    i.color && a.push("--dhx-scheduler-event-background:" + i.color), i.textColor && a.push("--dhx-scheduler-event-color:" + i.textColor), i._text_style && a.push(i._text_style), e[t].rowHeight && a.push("height:" + e[t].rowHeight + "px");
    var o = "";
    a.length && (o = "style='" + a.join(";") + "'");
    var r = e[t].columns, s = e.templates.event_class(i.start_date, i.end_date, i);
    e.getState().select_id == i.id && (s += " dhx_grid_event_selected");
    for (var _ = "<tr " + e._waiAria.gridRowAttrString(i) + " class='dhx_grid_event" + (s ? " " + s : "") + "' event_id='" + i.id + "' " + e.config.event_attribute + "='" + i.id + "' " + o + ">", n = ["text-align", "vertical-align", "padding-left", "padding-right"], d = 0; d < r.length; d++) {
      var l = e._grid._getCellContent(i, r[d]), u = e._waiAria.gridCellAttrString(i, r[d], l), g = e._grid._getStyles(r[d], n), x = r[d].css ? ' class="' + r[d].css + '"' : "";
      _ += "<td " + u + " style='width:" + r[d].width + "px;" + g.join(";") + "' " + x + ">" + l + "</td>";
    }
    return _ += "<td class='dhx_grid_dummy'></td></tr>";
  }, e._grid._print_grid_header = function(i) {
    for (var t = "<div class='dhx_grid_line'>", a = e[i].columns, o = [], r = a.length, s = e._obj.clientWidth - 2 * a.length - 20, _ = 0; _ < a.length; _++) {
      var n = 1 * a[_].initialWidth;
      isNaN(n) || a[_].initialWidth === "" || a[_].initialWidth === null || typeof a[_].initialWidth == "boolean" ? o[_] = null : (r--, s -= n, o[_] = n);
    }
    for (var d = Math.floor(s / r), l = ["text-align", "padding-left", "padding-right"], u = 0; u < a.length; u++) {
      var g = o[u] ? o[u] : d;
      a[u].width = g;
      var x = e._grid._getStyles(a[u], l);
      t += "<div class='dhx_grid_column_label' style='line-height: " + e.xy.scale_height + "px;width:" + a[u].width + "px;" + x.join(";") + "'>" + (a[u].label === void 0 ? a[u].id : a[u].label) + "</div>";
    }
    return t += "</div>";
  };
}, html_templates: function(e) {
  e.attachEvent("onTemplatesReady", function() {
    for (var i = document.body.getElementsByTagName("DIV"), t = 0; t < i.length; t++) {
      var a = i[t].className || "";
      if ((a = a.split(":")).length == 2 && a[0] == "template") {
        var o = 'return "' + (i[t].innerHTML || "").replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\n\r]+/g, "") + '";';
        o = unescape(o).replace(/\{event\.([a-z]+)\}/g, function(r, s) {
          return '"+ev.' + s + '+"';
        }), e.templates[a[1]] = Function("start", "end", "ev", o), i[t].style.display = "none";
      }
    }
  });
}, key_nav: function(e) {
  function i(t) {
    var a = { minicalButton: e.$keyboardNavigation.MinicalButton, minicalDate: e.$keyboardNavigation.MinicalCell, scheduler: e.$keyboardNavigation.SchedulerNode, dataArea: e.$keyboardNavigation.DataArea, timeSlot: e.$keyboardNavigation.TimeSlot, event: e.$keyboardNavigation.Event }, o = {};
    for (var r in a)
      o[r.toLowerCase()] = a[r];
    return o[t = (t + "").toLowerCase()] || a.scheduler;
  }
  e.config.key_nav = !0, e.config.key_nav_step = 30, e.addShortcut = function(t, a, o) {
    var r = i(o);
    r && r.prototype.bind(t, a);
  }, e.getShortcutHandler = function(t, a) {
    var o = i(a);
    if (o) {
      var r = e.$keyboardNavigation.shortcuts.parse(t);
      if (r.length)
        return o.prototype.findHandler(r[0]);
    }
  }, e.removeShortcut = function(t, a) {
    var o = i(a);
    o && o.prototype.unbind(t);
  }, e.focus = function() {
    if (e.config.key_nav) {
      var t = e.$keyboardNavigation.dispatcher;
      t.enable();
      var a = t.getActiveNode();
      !a || a instanceof e.$keyboardNavigation.MinicalButton || a instanceof e.$keyboardNavigation.MinicalCell ? t.setDefaultNode() : t.focusNode(t.getActiveNode());
    }
  }, e.$keyboardNavigation = {}, e._compose = function() {
    for (var t = Array.prototype.slice.call(arguments, 0), a = {}, o = 0; o < t.length; o++) {
      var r = t[o];
      for (var s in typeof r == "function" && (r = new r()), r)
        a[s] = r[s];
    }
    return a;
  }, function(t) {
    t.$keyboardNavigation.shortcuts = { createCommand: function() {
      return { modifiers: { shift: !1, alt: !1, ctrl: !1, meta: !1 }, keyCode: null };
    }, parse: function(a) {
      for (var o = [], r = this.getExpressions(this.trim(a)), s = 0; s < r.length; s++) {
        for (var _ = this.getWords(r[s]), n = this.createCommand(), d = 0; d < _.length; d++)
          this.commandKeys[_[d]] ? n.modifiers[_[d]] = !0 : this.specialKeys[_[d]] ? n.keyCode = this.specialKeys[_[d]] : n.keyCode = _[d].charCodeAt(0);
        o.push(n);
      }
      return o;
    }, getCommandFromEvent: function(a) {
      var o = this.createCommand();
      o.modifiers.shift = !!a.shiftKey, o.modifiers.alt = !!a.altKey, o.modifiers.ctrl = !!a.ctrlKey, o.modifiers.meta = !!a.metaKey, o.keyCode = a.which || a.keyCode, o.keyCode >= 96 && o.keyCode <= 105 && (o.keyCode -= 48);
      var r = String.fromCharCode(o.keyCode);
      return r && (o.keyCode = r.toLowerCase().charCodeAt(0)), o;
    }, getHashFromEvent: function(a) {
      return this.getHash(this.getCommandFromEvent(a));
    }, getHash: function(a) {
      var o = [];
      for (var r in a.modifiers)
        a.modifiers[r] && o.push(r);
      return o.push(a.keyCode), o.join(this.junctionChar);
    }, getExpressions: function(a) {
      return a.split(this.junctionChar);
    }, getWords: function(a) {
      return a.split(this.combinationChar);
    }, trim: function(a) {
      return a.replace(/\s/g, "");
    }, junctionChar: ",", combinationChar: "+", commandKeys: { shift: 16, alt: 18, ctrl: 17, meta: !0 }, specialKeys: { backspace: 8, tab: 9, enter: 13, esc: 27, space: 32, up: 38, down: 40, left: 37, right: 39, home: 36, end: 35, pageup: 33, pagedown: 34, delete: 46, insert: 45, plus: 107, f1: 112, f2: 113, f3: 114, f4: 115, f5: 116, f6: 117, f7: 118, f8: 119, f9: 120, f10: 121, f11: 122, f12: 123 } };
  }(e), function(t) {
    t.$keyboardNavigation.EventHandler = { _handlers: null, findHandler: function(a) {
      this._handlers || (this._handlers = {});
      var o = t.$keyboardNavigation.shortcuts.getHash(a);
      return this._handlers[o];
    }, doAction: function(a, o) {
      var r = this.findHandler(a);
      r && (r.call(this, o), o.preventDefault ? o.preventDefault() : o.returnValue = !1);
    }, bind: function(a, o) {
      this._handlers || (this._handlers = {});
      for (var r = t.$keyboardNavigation.shortcuts, s = r.parse(a), _ = 0; _ < s.length; _++)
        this._handlers[r.getHash(s[_])] = o;
    }, unbind: function(a) {
      for (var o = t.$keyboardNavigation.shortcuts, r = o.parse(a), s = 0; s < r.length; s++)
        this._handlers[o.getHash(r[s])] && delete this._handlers[o.getHash(r[s])];
    }, bindAll: function(a) {
      for (var o in a)
        this.bind(o, a[o]);
    }, initKeys: function() {
      this._handlers || (this._handlers = {}), this.keys && this.bindAll(this.keys);
    } };
  }(e), function(t) {
    t.$keyboardNavigation.getFocusableNodes = t._getFocusableNodes, t.$keyboardNavigation.trapFocus = function(a, o) {
      if (o.keyCode != 9)
        return !1;
      for (var r, s = t.$keyboardNavigation.getFocusableNodes(a), _ = document.activeElement, n = -1, d = 0; d < s.length; d++)
        if (s[d] == _) {
          n = d;
          break;
        }
      if (o.shiftKey) {
        if (r = s[n <= 0 ? s.length - 1 : n - 1])
          return r.focus(), o.preventDefault(), !0;
      } else if (r = s[n >= s.length - 1 ? 0 : n + 1])
        return r.focus(), o.preventDefault(), !0;
      return !1;
    };
  }(e), function(t) {
    t.$keyboardNavigation.marker = { clear: function() {
      for (var a = t.$container.querySelectorAll(".dhx_focus_slot"), o = 0; o < a.length; o++)
        a[o].parentNode.removeChild(a[o]);
    }, createElement: function() {
      var a = document.createElement("div");
      return a.setAttribute("tabindex", -1), a.className = "dhx_focus_slot", a;
    }, renderMultiple: function(a, o, r) {
      for (var s = [], _ = new Date(a), n = new Date(Math.min(o.valueOf(), t.date.add(t.date.day_start(new Date(a)), 1, "day").valueOf())); _.valueOf() < o.valueOf(); )
        s = s.concat(r.call(this, _, new Date(Math.min(n.valueOf(), o.valueOf())))), _ = t.date.day_start(t.date.add(_, 1, "day")), n = t.date.day_start(t.date.add(_, 1, "day")), n = new Date(Math.min(n.valueOf(), o.valueOf()));
      return s;
    }, render: function(a, o, r) {
      this.clear();
      var s = [], _ = t.$keyboardNavigation.TimeSlot.prototype._modes;
      switch (t.$keyboardNavigation.TimeSlot.prototype._getMode()) {
        case _.units:
          s = this.renderVerticalMarker(a, o, r);
          break;
        case _.timeline:
          s = this.renderTimelineMarker(a, o, r);
          break;
        case _.year:
          s = s.concat(this.renderMultiple(a, o, this.renderYearMarker));
          break;
        case _.month:
          s = this.renderMonthMarker(a, o);
          break;
        case _.weekAgenda:
          s = s.concat(this.renderMultiple(a, o, this.renderWeekAgendaMarker));
          break;
        case _.list:
          s = this.renderAgendaMarker(a, o);
          break;
        case _.dayColumns:
          s = s.concat(this.renderMultiple(a, o, this.renderVerticalMarker));
      }
      this.addWaiAriaLabel(s, a, o, r), this.addDataAttributes(s, a, o, r);
      for (var n = s.length - 1; n >= 0; n--)
        if (s[n].offsetWidth)
          return s[n];
      return null;
    }, addDataAttributes: function(a, o, r, s) {
      for (var _ = t.date.date_to_str(t.config.api_date), n = _(o), d = _(r), l = 0; l < a.length; l++)
        a[l].setAttribute("data-start-date", n), a[l].setAttribute("data-end-date", d), s && a[l].setAttribute("data-section", s);
    }, addWaiAriaLabel: function(a, o, r, s) {
      var _ = "", n = t.getState().mode, d = !1;
      if (_ += t.templates.day_date(o), t.date.day_start(new Date(o)).valueOf() != o.valueOf() && (_ += " " + t.templates.hour_scale(o), d = !0), t.date.day_start(new Date(o)).valueOf() != t.date.day_start(new Date(r)).valueOf() && (_ += " - " + t.templates.day_date(r), (d || t.date.day_start(new Date(r)).valueOf() != r.valueOf()) && (_ += " " + t.templates.hour_scale(r))), s) {
        if (t.matrix && t.matrix[n]) {
          const u = t.matrix[n], g = u.y_unit[u.order[s]];
          _ += ", " + t.templates[n + "_scale_label"](g.key, g.label, g);
        } else if (t._props && t._props[n]) {
          const u = t._props[n], g = u.options[u.order[s]];
          _ += ", " + t.templates[n + "_scale_text"](g.key, g.label, g);
        }
      }
      for (var l = 0; l < a.length; l++)
        t._waiAria.setAttributes(a[l], { "aria-label": _, "aria-live": "polite" });
    }, renderWeekAgendaMarker: function(a, o) {
      for (var r = t.$container.querySelectorAll(".dhx_wa_day_cont .dhx_wa_scale_bar"), s = t.date.week_start(new Date(t.getState().min_date)), _ = -1, n = t.date.day_start(new Date(a)), d = 0; d < r.length && (_++, t.date.day_start(new Date(s)).valueOf() != n.valueOf()); d++)
        s = t.date.add(s, 1, "day");
      return _ != -1 ? this._wrapDiv(r[_]) : [];
    }, _wrapDiv: function(a) {
      var o = this.createElement();
      return o.style.top = a.offsetTop + "px", o.style.left = a.offsetLeft + "px", o.style.width = a.offsetWidth + "px", o.style.height = a.offsetHeight + "px", a.appendChild(o), [o];
    }, renderYearMarker: function(a, o) {
      var r = t._get_year_cell(a);
      r.style.position = "relative";
      var s = this.createElement();
      return s.style.top = "0px", s.style.left = "0px", s.style.width = "100%", s.style.height = "100%", r.appendChild(s), [s];
    }, renderAgendaMarker: function(a, o) {
      var r = this.createElement();
      return r.style.height = "1px", r.style.width = "100%", r.style.opacity = 1, r.style.top = "0px", r.style.left = "0px", t.$container.querySelector(".dhx_cal_data").appendChild(r), [r];
    }, renderTimelineMarker: function(a, o, r) {
      var s = t._lame_copy({}, t.matrix[t._mode]), _ = s._scales;
      s.round_position = !1;
      var n = [], d = a ? new Date(a) : t._min_date, l = o ? new Date(o) : t._max_date;
      if (d.valueOf() < t._min_date.valueOf() && (d = new Date(t._min_date)), l.valueOf() > t._max_date.valueOf() && (l = new Date(t._max_date)), !s._trace_x)
        return n;
      for (var u = 0; u < s._trace_x.length && !t._is_column_visible(s._trace_x[u]); u++)
        ;
      if (u == s._trace_x.length)
        return n;
      var g = _[r];
      if (!(d < o && l > a))
        return n;
      var x = this.createElement();
      let y, h;
      function v(D, k) {
        k.setDate(1), k.setFullYear(D.getFullYear()), k.setMonth(D.getMonth()), k.setDate(D.getDate());
      }
      if (t.getView().days) {
        const D = new Date(a);
        v(t._min_date, D);
        const k = new Date(o);
        v(t._min_date, k), y = t._timeline_getX({ start_date: D }, !1, s), h = t._timeline_getX({ start_date: k }, !1, s);
      } else
        y = t._timeline_getX({ start_date: a }, !1, s), h = t._timeline_getX({ start_date: o }, !1, s);
      var c = s._section_height[r] - 1 || s.dy - 1, p = 0;
      t._isRender("cell") && (p = g.offsetTop, y += s.dx, h += s.dx, g = t.$container.querySelector(".dhx_cal_data"));
      var m = Math.max(1, h - y - 1);
      let b = "left";
      return t.config.rtl && (b = "right"), x.style.cssText = `height:${c}px; ${b}:${y}px; width:${m}px; top:${p}px;`, g && (g.appendChild(x), n.push(x)), n;
    }, renderMonthCell: function(a) {
      for (var o = t.$container.querySelectorAll(".dhx_month_head"), r = [], s = 0; s < o.length; s++)
        r.push(o[s].parentNode);
      var _ = -1, n = 0, d = -1, l = t.date.week_start(new Date(t.getState().min_date)), u = t.date.day_start(new Date(a));
      for (s = 0; s < r.length && (_++, d == 6 ? (n++, d = 0) : d++, t.date.day_start(new Date(l)).valueOf() != u.valueOf()); s++)
        l = t.date.add(l, 1, "day");
      if (_ == -1)
        return [];
      var g = t._colsS[d], x = t._colsS.heights[n], y = this.createElement();
      y.style.top = x + "px", y.style.left = g + "px", y.style.width = t._cols[d] + "px", y.style.height = (t._colsS.heights[n + 1] - x || t._colsS.height) + "px";
      var h = t.$container.querySelector(".dhx_cal_data"), v = h.querySelector(".dhx_cal_month_table");
      return v.nextSibling ? h.insertBefore(y, v.nextSibling) : h.appendChild(y), y;
    }, renderMonthMarker: function(a, o) {
      for (var r = [], s = a; s.valueOf() < o.valueOf(); )
        r.push(this.renderMonthCell(s)), s = t.date.add(s, 1, "day");
      return r;
    }, renderVerticalMarker: function(a, o, r) {
      var s = t.locate_holder_day(a), _ = [], n = null, d = t.config;
      if (t._ignores[s])
        return _;
      if (t._props && t._props[t._mode] && r) {
        var l = t._props[t._mode];
        s = l.order[r];
        var u = l.order[r];
        l.days > 1 ? s = t.locate_holder_day(a) + u : (s = u, l.size && s > l.position + l.size && (s = 0));
      }
      if (!(n = t.locate_holder(s)) || n.querySelector(".dhx_scale_hour"))
        return document.createElement("div");
      var g = Math.max(60 * a.getHours() + a.getMinutes(), 60 * d.first_hour), x = Math.min(60 * o.getHours() + o.getMinutes(), 60 * d.last_hour);
      if (!x && t.date.day_start(new Date(o)).valueOf() > t.date.day_start(new Date(a)).valueOf() && (x = 60 * d.last_hour), x <= g)
        return [];
      var y = this.createElement(), h = t.config.hour_size_px * d.last_hour + 1, v = 36e5;
      return y.style.top = Math.round((60 * g * 1e3 - t.config.first_hour * v) * t.config.hour_size_px / v) % h + "px", y.style.lineHeight = y.style.height = Math.max(Math.round(60 * (x - g) * 1e3 * t.config.hour_size_px / v) % h, 1) + "px", y.style.width = "100%", n.appendChild(y), _.push(y), _[0];
    } };
  }(e), function(t) {
    t.$keyboardNavigation.SchedulerNode = function() {
    }, t.$keyboardNavigation.SchedulerNode.prototype = t._compose(t.$keyboardNavigation.EventHandler, { getDefaultNode: function() {
      var a = new t.$keyboardNavigation.TimeSlot();
      return a.isValid() || (a = a.fallback()), a;
    }, _modes: { month: "month", year: "year", dayColumns: "dayColumns", timeline: "timeline", units: "units", weekAgenda: "weekAgenda", list: "list" }, getMode: function() {
      var a = t.getState().mode;
      return t.matrix && t.matrix[a] ? this._modes.timeline : t._props && t._props[a] ? this._modes.units : a == "month" ? this._modes.month : a == "year" ? this._modes.year : a == "week_agenda" ? this._modes.weekAgenda : a == "map" || a == "agenda" || t._grid && t["grid_" + a] ? this._modes.list : this._modes.dayColumns;
    }, focus: function() {
      t.focus();
    }, blur: function() {
    }, disable: function() {
      t.$container.setAttribute("tabindex", "0");
    }, enable: function() {
      t.$container && t.$container.removeAttribute("tabindex");
    }, isEnabled: function() {
      return t.$container.hasAttribute("tabindex");
    }, _compareEvents: function(a, o) {
      return a.start_date.valueOf() == o.start_date.valueOf() ? a.id > o.id ? 1 : -1 : a.start_date.valueOf() > o.start_date.valueOf() ? 1 : -1;
    }, _pickEvent: function(a, o, r, s) {
      var _ = t.getState();
      a = new Date(Math.max(_.min_date.valueOf(), a.valueOf())), o = new Date(Math.min(_.max_date.valueOf(), o.valueOf()));
      var n = t.getEvents(a, o);
      n.sort(this._compareEvents), s && (n = n.reverse());
      for (var d = !!r, l = 0; l < n.length && d; l++)
        n[l].id == r && (d = !1), n.splice(l, 1), l--;
      for (l = 0; l < n.length; l++)
        if (new t.$keyboardNavigation.Event(n[l].id).getNode())
          return n[l];
      return null;
    }, nextEventHandler: function(a) {
      var o = t.$keyboardNavigation.dispatcher.activeNode, r = a || o && o.eventId, s = null;
      if (r && t.getEvent(r)) {
        var _ = t.getEvent(r);
        s = t.$keyboardNavigation.SchedulerNode.prototype._pickEvent(_.start_date, t.date.add(_.start_date, 1, "year"), _.id, !1);
      }
      if (!s && !a) {
        var n = t.getState();
        s = t.$keyboardNavigation.SchedulerNode.prototype._pickEvent(n.min_date, t.date.add(n.min_date, 1, "year"), null, !1);
      }
      if (s) {
        var d = new t.$keyboardNavigation.Event(s.id);
        d.isValid() ? (o && o.blur(), t.$keyboardNavigation.dispatcher.setActiveNode(d)) : this.nextEventHandler(s.id);
      }
    }, prevEventHandler: function(a) {
      var o = t.$keyboardNavigation.dispatcher.activeNode, r = a || o && o.eventId, s = null;
      if (r && t.getEvent(r)) {
        var _ = t.getEvent(r);
        s = t.$keyboardNavigation.SchedulerNode.prototype._pickEvent(t.date.add(_.end_date, -1, "year"), _.end_date, _.id, !0);
      }
      if (!s && !a) {
        var n = t.getState();
        s = t.$keyboardNavigation.SchedulerNode.prototype._pickEvent(t.date.add(n.max_date, -1, "year"), n.max_date, null, !0);
      }
      if (s) {
        var d = new t.$keyboardNavigation.Event(s.id);
        d.isValid() ? (o && o.blur(), t.$keyboardNavigation.dispatcher.setActiveNode(d)) : this.prevEventHandler(s.id);
      }
    }, keys: { "alt+1, alt+2, alt+3, alt+4, alt+5, alt+6, alt+7, alt+8, alt+9": function(a) {
      const o = t.$keyboardNavigation.HeaderCell.prototype.getNodes(".dhx_cal_navline .dhx_cal_tab"), r = a.code;
      let s = parseInt(r.replace("Digit", ""));
      o[s - 1] && o[s - 1].click();
    }, "ctrl+left,meta+left": function(a) {
      t._click.dhx_cal_prev_button();
    }, "ctrl+right,meta+right": function(a) {
      t._click.dhx_cal_next_button();
    }, "ctrl+up,meta+up": function(a) {
      t.$container.querySelector(".dhx_cal_data").scrollTop -= 20;
    }, "ctrl+down,meta+down": function(a) {
      t.$container.querySelector(".dhx_cal_data").scrollTop += 20;
    }, e: function() {
      this.nextEventHandler();
    }, home: function() {
      t.setCurrentView(/* @__PURE__ */ new Date());
    }, "shift+e": function() {
      this.prevEventHandler();
    }, "ctrl+enter,meta+enter": function() {
      t.addEventNow({ start_date: new Date(t.getState().date) });
    }, "ctrl+c,meta+c": function(a) {
      t._key_nav_copy_paste(a);
    }, "ctrl+v,meta+v": function(a) {
      t._key_nav_copy_paste(a);
    }, "ctrl+x,meta+x": function(a) {
      t._key_nav_copy_paste(a);
    } } }), t.$keyboardNavigation.SchedulerNode.prototype.bindAll(t.$keyboardNavigation.SchedulerNode.prototype.keys);
  }(e), function(t) {
    t.$keyboardNavigation.KeyNavNode = function() {
    }, t.$keyboardNavigation.KeyNavNode.prototype = t._compose(t.$keyboardNavigation.EventHandler, { isValid: function() {
      return !0;
    }, fallback: function() {
      return null;
    }, moveTo: function(a) {
      t.$keyboardNavigation.dispatcher.setActiveNode(a);
    }, compareTo: function(a) {
      if (!a)
        return !1;
      for (var o in this) {
        if (!!this[o] != !!a[o])
          return !1;
        var r = !(!this[o] || !this[o].toString), s = !(!a[o] || !a[o].toString);
        if (s != r)
          return !1;
        if (s && r) {
          if (a[o].toString() != this[o].toString())
            return !1;
        } else if (a[o] != this[o])
          return !1;
      }
      return !0;
    }, getNode: function() {
    }, focus: function() {
      var a = this.getNode();
      a && (a.setAttribute("tabindex", "-1"), a.focus && a.focus());
    }, blur: function() {
      var a = this.getNode();
      a && a.setAttribute("tabindex", "-1");
    } });
  }(e), function(t) {
    t.$keyboardNavigation.HeaderCell = function(a) {
      this.index = a || 0;
    }, t.$keyboardNavigation.HeaderCell.prototype = t._compose(t.$keyboardNavigation.KeyNavNode, { getNode: function(a) {
      a = a || this.index || 0;
      var o = this.getNodes();
      if (o[a])
        return o[a];
    }, getNodes: function(a) {
      a = a || [".dhx_cal_navline .dhx_cal_prev_button", ".dhx_cal_navline .dhx_cal_next_button", ".dhx_cal_navline .dhx_cal_today_button", ".dhx_cal_navline .dhx_cal_tab"].join(", ");
      var o = Array.prototype.slice.call(t.$container.querySelectorAll(a));
      return o.sort(function(r, s) {
        return r.offsetLeft - s.offsetLeft;
      }), o;
    }, _handlers: null, isValid: function() {
      return !!this.getNode(this.index);
    }, fallback: function() {
      var a = this.getNode(0);
      return a || (a = new t.$keyboardNavigation.TimeSlot()), a;
    }, keys: { left: function() {
      var a = this.index - 1;
      a < 0 && (a = this.getNodes().length - 1), this.moveTo(new t.$keyboardNavigation.HeaderCell(a));
    }, right: function() {
      var a = this.index + 1;
      a >= this.getNodes().length && (a = 0), this.moveTo(new t.$keyboardNavigation.HeaderCell(a));
    }, down: function() {
      this.moveTo(new t.$keyboardNavigation.TimeSlot());
    }, enter: function() {
      var a = this.getNode();
      a && a.click();
    } } }), t.$keyboardNavigation.HeaderCell.prototype.bindAll(t.$keyboardNavigation.HeaderCell.prototype.keys);
  }(e), function(t) {
    t.$keyboardNavigation.Event = function(a) {
      if (this.eventId = null, t.getEvent(a)) {
        var o = t.getEvent(a);
        this.start = new Date(o.start_date), this.end = new Date(o.end_date), this.section = this._getSection(o), this.eventId = a;
      }
    }, t.$keyboardNavigation.Event.prototype = t._compose(t.$keyboardNavigation.KeyNavNode, { _getNodes: function() {
      return Array.prototype.slice.call(t.$container.querySelectorAll("[" + t.config.event_attribute + "]"));
    }, _modes: t.$keyboardNavigation.SchedulerNode.prototype._modes, getMode: t.$keyboardNavigation.SchedulerNode.prototype.getMode, _handlers: null, isValid: function() {
      return !(!t.getEvent(this.eventId) || !this.getNode());
    }, fallback: function() {
      var a = this._getNodes()[0], o = null;
      if (a && t._locate_event(a)) {
        var r = t._locate_event(a);
        o = new t.$keyboardNavigation.Event(r);
      } else
        o = new t.$keyboardNavigation.TimeSlot();
      return o;
    }, isScrolledIntoView: function(a) {
      var o = a.getBoundingClientRect(), r = t.$container.querySelector(".dhx_cal_data").getBoundingClientRect();
      return !(o.bottom < r.top || o.top > r.bottom);
    }, getNode: function() {
      var a = "[" + t.config.event_attribute + "='" + this.eventId + "']", o = t.$keyboardNavigation.dispatcher.getInlineEditor(this.eventId);
      if (o)
        return o;
      if (t.isMultisectionEvent && t.isMultisectionEvent(t.getEvent(this.eventId))) {
        for (var r = t.$container.querySelectorAll(a), s = 0; s < r.length; s++)
          if (this.isScrolledIntoView(r[s]))
            return r[s];
        return r[0];
      }
      return t.$container.querySelector(a);
    }, focus: function() {
      var a = t.getEvent(this.eventId), o = t.getState();
      (a.start_date.valueOf() > o.max_date.valueOf() || a.end_date.valueOf() <= o.min_date.valueOf()) && t.setCurrentView(a.start_date);
      var r = this.getNode();
      this.isScrolledIntoView(r) ? t.$keyboardNavigation.dispatcher.keepScrollPosition((function() {
        t.$keyboardNavigation.KeyNavNode.prototype.focus.apply(this);
      }).bind(this)) : t.$keyboardNavigation.KeyNavNode.prototype.focus.apply(this);
    }, blur: function() {
      t.$keyboardNavigation.KeyNavNode.prototype.blur.apply(this);
    }, _getSection: function(a) {
      var o = null, r = t.getState().mode;
      return t.matrix && t.matrix[r] ? o = a[t.matrix[t.getState().mode].y_property] : t._props && t._props[r] && (o = a[t._props[r].map_to]), o;
    }, _moveToSlot: function(a) {
      var o = t.getEvent(this.eventId);
      if (o) {
        var r = this._getSection(o), s = new t.$keyboardNavigation.TimeSlot(o.start_date, null, r);
        this.moveTo(s.nextSlot(s, a));
      } else
        this.moveTo(new t.$keyboardNavigation.TimeSlot());
    }, keys: { left: function() {
      this._moveToSlot("left");
    }, right: function() {
      this._moveToSlot("right");
    }, down: function() {
      this.getMode() == this._modes.list ? t.$keyboardNavigation.SchedulerNode.prototype.nextEventHandler() : this._moveToSlot("down");
    }, space: function() {
      var a = this.getNode();
      a && a.click ? a.click() : this.moveTo(new t.$keyboardNavigation.TimeSlot());
    }, up: function() {
      this.getMode() == this._modes.list ? t.$keyboardNavigation.SchedulerNode.prototype.prevEventHandler() : this._moveToSlot("up");
    }, delete: function() {
      t.getEvent(this.eventId) ? t._click.buttons.delete(this.eventId) : this.moveTo(new t.$keyboardNavigation.TimeSlot());
    }, enter: function() {
      t.getEvent(this.eventId) ? t.showLightbox(this.eventId) : this.moveTo(new t.$keyboardNavigation.TimeSlot());
    } } }), t.$keyboardNavigation.Event.prototype.bindAll(t.$keyboardNavigation.Event.prototype.keys);
  }(e), function(t) {
    t.$keyboardNavigation.TimeSlot = function(a, o, r, s) {
      var _ = t.getState(), n = t.matrix && t.matrix[_.mode];
      a || (a = this.getDefaultDate()), o || (o = n ? t.date.add(a, n.x_step, n.x_unit) : t.date.add(a, t.config.key_nav_step, "minute")), this.section = r || this._getDefaultSection(), this.start_date = new Date(a), this.end_date = new Date(o), this.movingDate = s || null;
    }, t.$keyboardNavigation.TimeSlot.prototype = t._compose(t.$keyboardNavigation.KeyNavNode, { _handlers: null, getDefaultDate: function() {
      var a, o = t.getState(), r = new Date(o.date);
      r.setSeconds(0), r.setMilliseconds(0);
      var s = /* @__PURE__ */ new Date();
      s.setSeconds(0), s.setMilliseconds(0);
      var _ = t.matrix && t.matrix[o.mode], n = !1;
      if (r.valueOf() === s.valueOf() && (n = !0), _)
        n ? (_.x_unit === "day" ? (s.setHours(0), s.setMinutes(0)) : _.x_unit === "hour" && s.setMinutes(0), a = s) : a = t.date[_.name + "_start"](new Date(o.date)), a = this.findVisibleColumn(a);
      else if (a = new Date(t.getState().min_date), n && (a = s), a = this.findVisibleColumn(a), n || a.setHours(t.config.first_hour), !t._table_view) {
        var d = t.$container.querySelector(".dhx_cal_data");
        d.scrollTop && a.setHours(t.config.first_hour + Math.ceil(d.scrollTop / t.config.hour_size_px));
      }
      return a;
    }, clone: function(a) {
      return new t.$keyboardNavigation.TimeSlot(a.start_date, a.end_date, a.section, a.movingDate);
    }, _getMultisectionView: function() {
      var a, o = t.getState();
      return t._props && t._props[o.mode] ? a = t._props[o.mode] : t.matrix && t.matrix[o.mode] && (a = t.matrix[o.mode]), a;
    }, _getDefaultSection: function() {
      var a = null;
      return this._getMultisectionView() && !a && (a = this._getNextSection()), a;
    }, _getNextSection: function(a, o) {
      var r = this._getMultisectionView(), s = r.order[a], _ = s;
      (_ = s !== void 0 ? s + o : r.size && r.position ? r.position : 0) < 0 && (_ = 0);
      var n = r.options || r.y_unit;
      return _ >= n.length && (_ = n.length - 1), n[_] ? n[_].key : null;
    }, isValid: function() {
      var a = t.getState();
      if (this.start_date.valueOf() < a.min_date.valueOf() || this.start_date.valueOf() >= a.max_date.valueOf() || !this.isVisible(this.start_date, this.end_date))
        return !1;
      var o = this._getMultisectionView();
      return !o || o.order[this.section] !== void 0;
    }, fallback: function() {
      var a = new t.$keyboardNavigation.TimeSlot();
      return a.isValid() ? a : new t.$keyboardNavigation.DataArea();
    }, getNodes: function() {
      return Array.prototype.slice.call(t.$container.querySelectorAll(".dhx_focus_slot"));
    }, getNode: function() {
      return this.getNodes()[0];
    }, focus: function() {
      this.section && t.getView() && t.getView().smart_rendering && t.getView().scrollTo && !t.$container.querySelector(`[data-section-id="${this.section}"]`) && t.getView().scrollTo({ section: this.section }), t.$keyboardNavigation.marker.render(this.start_date, this.end_date, this.section), t.$keyboardNavigation.KeyNavNode.prototype.focus.apply(this), t.$keyboardNavigation._pasteDate = this.start_date, t.$keyboardNavigation._pasteSection = this.section;
    }, blur: function() {
      t.$keyboardNavigation.KeyNavNode.prototype.blur.apply(this), t.$keyboardNavigation.marker.clear();
    }, _modes: t.$keyboardNavigation.SchedulerNode.prototype._modes, _getMode: t.$keyboardNavigation.SchedulerNode.prototype.getMode, addMonthDate: function(a, o, r) {
      var s;
      switch (o) {
        case "up":
          s = t.date.add(a, -1, "week");
          break;
        case "down":
          s = t.date.add(a, 1, "week");
          break;
        case "left":
          s = t.date.day_start(t.date.add(a, -1, "day")), s = this.findVisibleColumn(s, -1);
          break;
        case "right":
          s = t.date.day_start(t.date.add(a, 1, "day")), s = this.findVisibleColumn(s, 1);
          break;
        default:
          s = t.date.day_start(new Date(a));
      }
      var _ = t.getState();
      return (a.valueOf() < _.min_date.valueOf() || !r && a.valueOf() >= _.max_date.valueOf()) && (s = new Date(_.min_date)), s;
    }, nextMonthSlot: function(a, o, r) {
      var s, _;
      return (s = this.addMonthDate(a.start_date, o, r)).setHours(t.config.first_hour), (_ = new Date(s)).setHours(t.config.last_hour), { start_date: s, end_date: _ };
    }, _alignTimeSlot: function(a, o, r, s) {
      for (var _ = new Date(o); _.valueOf() < a.valueOf(); )
        _ = t.date.add(_, s, r);
      return _.valueOf() > a.valueOf() && (_ = t.date.add(_, -s, r)), _;
    }, nextTimelineSlot: function(a, o, r) {
      var s = t.getState(), _ = t.matrix[s.mode], n = this._alignTimeSlot(a.start_date, t.date[_.name + "_start"](new Date(a.start_date)), _.x_unit, _.x_step), d = this._alignTimeSlot(a.end_date, t.date[_.name + "_start"](new Date(a.end_date)), _.x_unit, _.x_step);
      d.valueOf() <= n.valueOf() && (d = t.date.add(n, _.x_step, _.x_unit));
      var l = this.clone(a);
      switch (l.start_date = n, l.end_date = d, l.section = a.section || this._getNextSection(), o) {
        case "up":
          l.section = this._getNextSection(a.section, -1);
          break;
        case "down":
          l.section = this._getNextSection(a.section, 1);
          break;
        case "left":
          l.start_date = this.findVisibleColumn(t.date.add(l.start_date, -_.x_step, _.x_unit), -1), l.end_date = t.date.add(l.start_date, _.x_step, _.x_unit);
          break;
        case "right":
          l.start_date = this.findVisibleColumn(t.date.add(l.start_date, _.x_step, _.x_unit), 1), l.end_date = t.date.add(l.start_date, _.x_step, _.x_unit);
      }
      return (l.start_date.valueOf() < s.min_date.valueOf() || l.start_date.valueOf() >= s.max_date.valueOf()) && (r && l.start_date.valueOf() >= s.max_date.valueOf() ? l.start_date = new Date(s.max_date) : (l.start_date = t.date[s.mode + "_start"](t.date.add(s.date, o == "left" ? -1 : 1, s.mode)), l.end_date = t.date.add(l.start_date, _.x_step, _.x_unit))), l;
    }, nextUnitsSlot: function(a, o, r) {
      var s = this.clone(a);
      s.section = a.section || this._getNextSection();
      var _ = a.section || this._getNextSection(), n = t.getState(), d = t._props[n.mode];
      switch (o) {
        case "left":
          _ = this._getNextSection(a.section, -1);
          var l = d.size ? d.size - 1 : d.options.length;
          d.days > 1 && d.order[_] == l - 1 && t.date.add(a.start_date, -1, "day").valueOf() >= n.min_date.valueOf() && (s = this.nextDaySlot(a, o, r));
          break;
        case "right":
          _ = this._getNextSection(a.section, 1), d.days > 1 && !d.order[_] && t.date.add(a.start_date, 1, "day").valueOf() < n.max_date.valueOf() && (s = this.nextDaySlot(a, o, r));
          break;
        default:
          s = this.nextDaySlot(a, o, r), _ = a.section;
      }
      return s.section = _, s;
    }, _moveDate: function(a, o) {
      var r = this.findVisibleColumn(t.date.add(a, o, "day"), o);
      return r.setHours(a.getHours()), r.setMinutes(a.getMinutes()), r;
    }, isBeforeLastHour: function(a, o) {
      var r = a.getMinutes(), s = a.getHours(), _ = t.config.last_hour;
      return s < _ || !o && (_ == 24 || s == _) && !r;
    }, isAfterFirstHour: function(a, o) {
      var r = a.getMinutes(), s = a.getHours(), _ = t.config.first_hour, n = t.config.last_hour;
      return s >= _ || !o && !r && (!s && n == 24 || s == n);
    }, isInVisibleDayTime: function(a, o) {
      return this.isBeforeLastHour(a, o) && this.isAfterFirstHour(a, o);
    }, nextDaySlot: function(a, o, r) {
      var s, _, n = t.config.key_nav_step, d = this._alignTimeSlot(a.start_date, t.date.day_start(new Date(a.start_date)), "minute", n), l = a.start_date;
      switch (o) {
        case "up":
          if (s = t.date.add(d, -n, "minute"), !this.isInVisibleDayTime(s, !0) && (!r || this.isInVisibleDayTime(l, !0))) {
            var u = !0;
            r && t.date.date_part(new Date(s)).valueOf() != t.date.date_part(new Date(l)).valueOf() && (u = !1), u && (s = this.findVisibleColumn(t.date.add(a.start_date, -1, "day"), -1)), s.setHours(t.config.last_hour), s.setMinutes(0), s = t.date.add(s, -n, "minute");
          }
          _ = t.date.add(s, n, "minute");
          break;
        case "down":
          s = t.date.add(d, n, "minute");
          var g = r ? s : t.date.add(s, n, "minute");
          this.isInVisibleDayTime(g, !1) || r && !this.isInVisibleDayTime(l, !1) || (r ? (u = !0, t.date.date_part(new Date(l)).valueOf() == l.valueOf() && (u = !1), u && (s = this.findVisibleColumn(t.date.add(a.start_date, 1, "day"), 1)), s.setHours(t.config.first_hour), s.setMinutes(0), s = t.date.add(s, n, "minute")) : ((s = this.findVisibleColumn(t.date.add(a.start_date, 1, "day"), 1)).setHours(t.config.first_hour), s.setMinutes(0))), _ = t.date.add(s, n, "minute");
          break;
        case "left":
          s = this._moveDate(a.start_date, -1), _ = this._moveDate(a.end_date, -1);
          break;
        case "right":
          s = this._moveDate(a.start_date, 1), _ = this._moveDate(a.end_date, 1);
          break;
        default:
          s = d, _ = t.date.add(s, n, "minute");
      }
      return { start_date: s, end_date: _ };
    }, nextWeekAgendaSlot: function(a, o) {
      var r, s, _ = t.getState();
      switch (o) {
        case "down":
        case "left":
          r = t.date.day_start(t.date.add(a.start_date, -1, "day")), r = this.findVisibleColumn(r, -1);
          break;
        case "up":
        case "right":
          r = t.date.day_start(t.date.add(a.start_date, 1, "day")), r = this.findVisibleColumn(r, 1);
          break;
        default:
          r = t.date.day_start(a.start_date);
      }
      return (a.start_date.valueOf() < _.min_date.valueOf() || a.start_date.valueOf() >= _.max_date.valueOf()) && (r = new Date(_.min_date)), (s = new Date(r)).setHours(t.config.last_hour), { start_date: r, end_date: s };
    }, nextAgendaSlot: function(a, o) {
      return { start_date: a.start_date, end_date: a.end_date };
    }, isDateVisible: function(a) {
      if (!t._ignores_detected)
        return !0;
      var o, r = t.matrix && t.matrix[t.getState().mode];
      return o = r ? t._get_date_index(r, a) : t.locate_holder_day(a), !t._ignores[o];
    }, findVisibleColumn: function(a, o) {
      var r = a;
      o = o || 1;
      for (var s = t.getState(); !this.isDateVisible(r) && (o > 0 && r.valueOf() <= s.max_date.valueOf() || o < 0 && r.valueOf() >= s.min_date.valueOf()); )
        r = this.nextDateColumn(r, o);
      return r;
    }, nextDateColumn: function(a, o) {
      o = o || 1;
      var r = t.matrix && t.matrix[t.getState().mode];
      return r ? t.date.add(a, o * r.x_step, r.x_unit) : t.date.day_start(t.date.add(a, o, "day"));
    }, isVisible: function(a, o) {
      if (!t._ignores_detected)
        return !0;
      for (var r = new Date(a); r.valueOf() < o.valueOf(); ) {
        if (this.isDateVisible(r))
          return !0;
        r = this.nextDateColumn(r);
      }
      return !1;
    }, nextSlot: function(a, o, r, s) {
      var _;
      r = r || this._getMode();
      var n = t.$keyboardNavigation.TimeSlot.prototype.clone(a);
      switch (r) {
        case this._modes.units:
          _ = this.nextUnitsSlot(n, o, s);
          break;
        case this._modes.timeline:
          _ = this.nextTimelineSlot(n, o, s);
          break;
        case this._modes.year:
        case this._modes.month:
          _ = this.nextMonthSlot(n, o, s);
          break;
        case this._modes.weekAgenda:
          _ = this.nextWeekAgendaSlot(n, o, s);
          break;
        case this._modes.list:
          _ = this.nextAgendaSlot(n, o, s);
          break;
        case this._modes.dayColumns:
          _ = this.nextDaySlot(n, o, s);
      }
      return _.start_date.valueOf() >= _.end_date.valueOf() && (_ = this.nextSlot(_, o, r)), t.$keyboardNavigation.TimeSlot.prototype.clone(_);
    }, extendSlot: function(a, o) {
      var r;
      switch (this._getMode()) {
        case this._modes.units:
          r = o == "left" || o == "right" ? this.nextUnitsSlot(a, o) : this.extendUnitsSlot(a, o);
          break;
        case this._modes.timeline:
          r = o == "down" || o == "up" ? this.nextTimelineSlot(a, o) : this.extendTimelineSlot(a, o);
          break;
        case this._modes.year:
        case this._modes.month:
          r = this.extendMonthSlot(a, o);
          break;
        case this._modes.dayColumns:
          r = this.extendDaySlot(a, o);
          break;
        case this._modes.weekAgenda:
          r = this.extendWeekAgendaSlot(a, o);
          break;
        default:
          r = a;
      }
      var s = t.getState();
      return r.start_date.valueOf() < s.min_date.valueOf() && (r.start_date = this.findVisibleColumn(s.min_date), r.start_date.setHours(t.config.first_hour)), r.end_date.valueOf() > s.max_date.valueOf() && (r.end_date = this.findVisibleColumn(s.max_date, -1)), t.$keyboardNavigation.TimeSlot.prototype.clone(r);
    }, extendTimelineSlot: function(a, o) {
      return this.extendGenericSlot({ left: "start_date", right: "end_date" }, a, o, "timeline");
    }, extendWeekAgendaSlot: function(a, o) {
      return this.extendGenericSlot({ left: "start_date", right: "end_date" }, a, o, "weekAgenda");
    }, extendGenericSlot: function(a, o, r, s) {
      var _, n = o.movingDate;
      if (n || (n = a[r]), !n || !a[r])
        return o;
      if (!r)
        return t.$keyboardNavigation.TimeSlot.prototype.clone(o);
      (_ = this.nextSlot({ start_date: o[n], section: o.section }, r, s, !0)).start_date.valueOf() == o.start_date.valueOf() && (_ = this.nextSlot({ start_date: _.start_date, section: _.section }, r, s, !0)), _.movingDate = n;
      var d = this.extendSlotDates(o, _, _.movingDate);
      return d.end_date.valueOf() <= d.start_date.valueOf() && (_.movingDate = _.movingDate == "end_date" ? "start_date" : "end_date"), d = this.extendSlotDates(o, _, _.movingDate), _.start_date = d.start_date, _.end_date = d.end_date, _;
    }, extendSlotDates: function(a, o, r) {
      var s = { start_date: null, end_date: null };
      return r == "start_date" ? (s.start_date = o.start_date, s.end_date = a.end_date) : (s.start_date = a.start_date, s.end_date = o.start_date), s;
    }, extendMonthSlot: function(a, o) {
      return (a = this.extendGenericSlot({ up: "start_date", down: "end_date", left: "start_date", right: "end_date" }, a, o, "month")).start_date.setHours(t.config.first_hour), a.end_date = t.date.add(a.end_date, -1, "day"), a.end_date.setHours(t.config.last_hour), a;
    }, extendUnitsSlot: function(a, o) {
      var r;
      switch (o) {
        case "down":
        case "up":
          r = this.extendDaySlot(a, o);
          break;
        default:
          r = a;
      }
      return r.section = a.section, r;
    }, extendDaySlot: function(a, o) {
      return this.extendGenericSlot({ up: "start_date", down: "end_date", left: "start_date", right: "end_date" }, a, o, "dayColumns");
    }, scrollSlot: function(a) {
      var o = t.getState(), r = this.nextSlot(this, a);
      (r.start_date.valueOf() < o.min_date.valueOf() || r.start_date.valueOf() >= o.max_date.valueOf()) && t.setCurrentView(new Date(r.start_date)), this.moveTo(r);
    }, keys: { left: function() {
      this.scrollSlot("left");
    }, right: function() {
      this.scrollSlot("right");
    }, down: function() {
      this._getMode() == this._modes.list ? t.$keyboardNavigation.SchedulerNode.prototype.nextEventHandler() : this.scrollSlot("down");
    }, up: function() {
      this._getMode() == this._modes.list ? t.$keyboardNavigation.SchedulerNode.prototype.prevEventHandler() : this.scrollSlot("up");
    }, "shift+down": function() {
      this.moveTo(this.extendSlot(this, "down"));
    }, "shift+up": function() {
      this.moveTo(this.extendSlot(this, "up"));
    }, "shift+right": function() {
      this.moveTo(this.extendSlot(this, "right"));
    }, "shift+left": function() {
      this.moveTo(this.extendSlot(this, "left"));
    }, enter: function() {
      var a = { start_date: new Date(this.start_date), end_date: new Date(this.end_date) }, o = t.getState().mode;
      t.matrix && t.matrix[o] ? a[t.matrix[t.getState().mode].y_property] = this.section : t._props && t._props[o] && (a[t._props[o].map_to] = this.section), t.addEventNow(a);
    } } }), t.$keyboardNavigation.TimeSlot.prototype.bindAll(t.$keyboardNavigation.TimeSlot.prototype.keys);
  }(e), function(t) {
    t.$keyboardNavigation.MinicalButton = function(a, o) {
      this.container = a, this.index = o || 0;
    }, t.$keyboardNavigation.MinicalButton.prototype = t._compose(t.$keyboardNavigation.KeyNavNode, { isValid: function() {
      return !!this.container.offsetWidth;
    }, fallback: function() {
      var a = new t.$keyboardNavigation.TimeSlot();
      return a.isValid() ? a : new t.$keyboardNavigation.DataArea();
    }, focus: function() {
      t.$keyboardNavigation.dispatcher.globalNode.disable(), this.container.removeAttribute("tabindex"), t.$keyboardNavigation.KeyNavNode.prototype.focus.apply(this);
    }, blur: function() {
      this.container.setAttribute("tabindex", "0"), t.$keyboardNavigation.KeyNavNode.prototype.blur.apply(this);
    }, getNode: function() {
      return this.index ? this.container.querySelector(".dhx_cal_next_button") : this.container.querySelector(".dhx_cal_prev_button");
    }, keys: { right: function(a) {
      this.moveTo(new t.$keyboardNavigation.MinicalButton(this.container, this.index ? 0 : 1));
    }, left: function(a) {
      this.moveTo(new t.$keyboardNavigation.MinicalButton(this.container, this.index ? 0 : 1));
    }, down: function() {
      var a = new t.$keyboardNavigation.MinicalCell(this.container, 0, 0);
      a && !a.isValid() && (a = a.fallback()), this.moveTo(a);
    }, enter: function(a) {
      this.getNode().click();
    } } }), t.$keyboardNavigation.MinicalButton.prototype.bindAll(t.$keyboardNavigation.MinicalButton.prototype.keys);
  }(e), function(t) {
    t.$keyboardNavigation.MinicalCell = function(a, o, r) {
      this.container = a, this.row = o || 0, this.col = r || 0;
    }, t.$keyboardNavigation.MinicalCell.prototype = t._compose(t.$keyboardNavigation.KeyNavNode, { isValid: function() {
      var a = this._getGrid();
      return !(!a[this.row] || !a[this.row][this.col]);
    }, fallback: function() {
      var a = this.row, o = this.col, r = this._getGrid();
      r[a] || (a = 0);
      var s = !0;
      if (a > r.length / 2 && (s = !1), !r[a]) {
        var _ = new t.$keyboardNavigation.TimeSlot();
        return _.isValid() ? _ : new t.$keyboardNavigation.DataArea();
      }
      if (s) {
        for (var n = o; r[a] && n < r[a].length; n++)
          if (r[a][n] || n != r[a].length - 1 || (a++, o = 0), r[a][n])
            return new t.$keyboardNavigation.MinicalCell(this.container, a, n);
      } else
        for (n = o; r[a] && n < r[a].length; n--)
          if (r[a][n] || n || (o = r[--a].length - 1), r[a][n])
            return new t.$keyboardNavigation.MinicalCell(this.container, a, n);
      return new t.$keyboardNavigation.MinicalButton(this.container, 0);
    }, focus: function() {
      t.$keyboardNavigation.dispatcher.globalNode.disable(), this.container.removeAttribute("tabindex"), t.$keyboardNavigation.KeyNavNode.prototype.focus.apply(this);
    }, blur: function() {
      this.container.setAttribute("tabindex", "0"), t.$keyboardNavigation.KeyNavNode.prototype.blur.apply(this);
    }, _getNode: function(a, o) {
      return this.container.querySelector(".dhx_year_body tr:nth-child(" + (a + 1) + ") td:nth-child(" + (o + 1) + ")");
    }, getNode: function() {
      return this._getNode(this.row, this.col);
    }, _getGrid: function() {
      for (var a = this.container.querySelectorAll(".dhx_year_body tr"), o = [], r = 0; r < a.length; r++) {
        o[r] = [];
        for (var s = a[r].querySelectorAll("td"), _ = 0; _ < s.length; _++) {
          var n = s[_], d = !0, l = t._getClassName(n);
          (l.indexOf("dhx_after") > -1 || l.indexOf("dhx_before") > -1 || l.indexOf("dhx_scale_ignore") > -1) && (d = !1), o[r][_] = d;
        }
      }
      return o;
    }, keys: { right: function(a) {
      var o = this._getGrid(), r = this.row, s = this.col + 1;
      o[r] && o[r][s] || (o[r + 1] ? (r += 1, s = 0) : s = this.col);
      var _ = new t.$keyboardNavigation.MinicalCell(this.container, r, s);
      _.isValid() || (_ = _.fallback()), this.moveTo(_);
    }, left: function(a) {
      var o = this._getGrid(), r = this.row, s = this.col - 1;
      o[r] && o[r][s] || (s = o[r - 1] ? o[r -= 1].length - 1 : this.col);
      var _ = new t.$keyboardNavigation.MinicalCell(this.container, r, s);
      _.isValid() || (_ = _.fallback()), this.moveTo(_);
    }, down: function() {
      var a = this._getGrid(), o = this.row + 1, r = this.col;
      a[o] && a[o][r] || (o = this.row);
      var s = new t.$keyboardNavigation.MinicalCell(this.container, o, r);
      s.isValid() || (s = s.fallback()), this.moveTo(s);
    }, up: function() {
      var a = this._getGrid(), o = this.row - 1, r = this.col;
      if (a[o] && a[o][r]) {
        var s = new t.$keyboardNavigation.MinicalCell(this.container, o, r);
        s.isValid() || (s = s.fallback()), this.moveTo(s);
      } else {
        var _ = 0;
        this.col > a[this.row].length / 2 && (_ = 1), this.moveTo(new t.$keyboardNavigation.MinicalButton(this.container, _));
      }
    }, enter: function(a) {
      this.getNode().querySelector(".dhx_month_head").click();
    } } }), t.$keyboardNavigation.MinicalCell.prototype.bindAll(t.$keyboardNavigation.MinicalCell.prototype.keys);
  }(e), function(t) {
    t.$keyboardNavigation.DataArea = function(a) {
      this.index = a || 0;
    }, t.$keyboardNavigation.DataArea.prototype = t._compose(t.$keyboardNavigation.KeyNavNode, { getNode: function(a) {
      return t.$container.querySelector(".dhx_cal_data");
    }, _handlers: null, isValid: function() {
      return !0;
    }, fallback: function() {
      return this;
    }, keys: { "up,down,right,left": function() {
      this.moveTo(new t.$keyboardNavigation.TimeSlot());
    } } }), t.$keyboardNavigation.DataArea.prototype.bindAll(t.$keyboardNavigation.DataArea.prototype.keys);
  }(e), Xa(e), function(t) {
    t.$keyboardNavigation.dispatcher = { isActive: !1, activeNode: null, globalNode: new t.$keyboardNavigation.SchedulerNode(), keepScrollPosition: function(a) {
      var o, r, s = t.$container.querySelector(".dhx_timeline_scrollable_data");
      s || (s = t.$container.querySelector(".dhx_cal_data")), s && (o = s.scrollTop, r = s.scrollLeft), a(), s && (s.scrollTop = o, s.scrollLeft = r);
    }, enable: function() {
      if (t.$container) {
        this.isActive = !0;
        var a = this;
        this.keepScrollPosition(function() {
          a.globalNode.enable(), a.setActiveNode(a.getActiveNode());
        });
      }
    }, disable: function() {
      this.isActive = !1, this.globalNode.disable();
    }, isEnabled: function() {
      return !!this.isActive;
    }, getDefaultNode: function() {
      return this.globalNode.getDefaultNode();
    }, setDefaultNode: function() {
      this.setActiveNode(this.getDefaultNode());
    }, getActiveNode: function() {
      var a = this.activeNode;
      return a && !a.isValid() && (a = a.fallback()), a;
    }, focusGlobalNode: function() {
      this.blurNode(this.globalNode), this.focusNode(this.globalNode);
    }, setActiveNode: function(a) {
      a && a.isValid() && (this.activeNode && this.activeNode.compareTo(a) || this.isEnabled() && (this.blurNode(this.activeNode), this.activeNode = a, this.focusNode(this.activeNode)));
    }, focusNode: function(a) {
      a && a.focus && (a.focus(), a.getNode && document.activeElement != a.getNode() && this.setActiveNode(new t.$keyboardNavigation.DataArea()));
    }, blurNode: function(a) {
      a && a.blur && a.blur();
    }, getInlineEditor: function(a) {
      var o = t.$container.querySelector(".dhx_cal_editor[" + t.config.event_attribute + "='" + a + "'] textarea");
      return o && o.offsetWidth ? o : null;
    }, keyDownHandler: function(a) {
      if (!a.defaultPrevented) {
        var o = this.getActiveNode();
        if ((!t.$keyboardNavigation.isModal() || o && o.container && t.utils.dom.locateCss({ target: o.container }, "dhx_minical_popup", !1)) && (!t.getState().editor_id || !this.getInlineEditor(t.getState().editor_id)) && this.isEnabled()) {
          a = a || window.event;
          var r = this.globalNode, s = t.$keyboardNavigation.shortcuts.getCommandFromEvent(a);
          o ? o.findHandler(s) ? o.doAction(s, a) : r.findHandler(s) && r.doAction(s, a) : this.setDefaultNode();
        }
      }
    }, _timeout: null, delay: function(a, o) {
      clearTimeout(this._timeout), this._timeout = setTimeout(a, o || 1);
    } };
  }(e), Ka(e), function() {
    Ga(e), function(_) {
      _.$keyboardNavigation._minicalendars = [], _.$keyboardNavigation.isMinical = function(n) {
        for (var d = _.$keyboardNavigation._minicalendars, l = 0; l < d.length; l++)
          if (this.isChildOf(n, d[l]))
            return !0;
        return !1;
      }, _.$keyboardNavigation.isChildOf = function(n, d) {
        for (; n && n !== d; )
          n = n.parentNode;
        return n === d;
      }, _.$keyboardNavigation.patchMinicalendar = function() {
        var n = _.$keyboardNavigation.dispatcher;
        function d(x) {
          var y = x.target;
          n.enable(), n.setActiveNode(new _.$keyboardNavigation.MinicalButton(y, 0));
        }
        function l(x) {
          var y = x.target || x.srcElement, h = _.utils.dom.locateCss(x, "dhx_cal_prev_button", !1), v = _.utils.dom.locateCss(x, "dhx_cal_next_button", !1), c = _.utils.dom.locateCss(x, "dhx_year_body", !1), p = 0, m = 0;
          if (c) {
            for (var b, D, k = y; k && k.tagName.toLowerCase() != "td"; )
              k = k.parentNode;
            if (k && (b = (D = k).parentNode), b && D) {
              for (var S = b.parentNode.querySelectorAll("tr"), f = 0; f < S.length; f++)
                if (S[f] == b) {
                  p = f;
                  break;
                }
              var w = b.querySelectorAll("td");
              for (f = 0; f < w.length; f++)
                if (w[f] == D) {
                  m = f;
                  break;
                }
            }
          }
          var E = x.currentTarget;
          n.delay(function() {
            var M;
            (h || v || c) && (h ? (M = new _.$keyboardNavigation.MinicalButton(E, 0), n.setActiveNode(new _.$keyboardNavigation.MinicalButton(E, 0))) : v ? M = new _.$keyboardNavigation.MinicalButton(E, 1) : c && (M = new _.$keyboardNavigation.MinicalCell(E, p, m)), M && (n.enable(), M.isValid() && (n.activeNode = null, n.setActiveNode(M))));
          });
        }
        if (_.renderCalendar) {
          var u = _.renderCalendar;
          _.renderCalendar = function() {
            var x = u.apply(this, arguments), y = _.$keyboardNavigation._minicalendars;
            _.eventRemove(x, "click", l), _.event(x, "click", l), _.eventRemove(x, "focus", d), _.event(x, "focus", d);
            for (var h = !1, v = 0; v < y.length; v++)
              if (y[v] == x) {
                h = !0;
                break;
              }
            if (h || y.push(x), n.isEnabled()) {
              var c = n.getActiveNode();
              c && c.container == x ? n.focusNode(c) : x.setAttribute("tabindex", "0");
            } else
              x.setAttribute("tabindex", "0");
            return x;
          };
        }
        if (_.destroyCalendar) {
          var g = _.destroyCalendar;
          _.destroyCalendar = function(x, y) {
            x = x || (_._def_count ? _._def_count.firstChild : null);
            var h = g.apply(this, arguments);
            if (!x || !x.parentNode)
              for (var v = _.$keyboardNavigation._minicalendars, c = 0; c < v.length; c++)
                v[c] == x && (_.eventRemove(v[c], "focus", d), v.splice(c, 1), c--);
            return h;
          };
        }
      };
    }(e);
    var t = e.$keyboardNavigation.dispatcher;
    if (e.$keyboardNavigation.attachSchedulerHandlers(), e.renderCalendar)
      e.$keyboardNavigation.patchMinicalendar();
    else
      var a = e.attachEvent("onSchedulerReady", function() {
        e.detachEvent(a), e.$keyboardNavigation.patchMinicalendar();
      });
    function o() {
      if (e.config.key_nav) {
        var _ = document.activeElement;
        return !(!_ || e.utils.dom.locateCss(_, "dhx_cal_quick_info", !1)) && (e.$keyboardNavigation.isChildOf(_, e.$container) || e.$keyboardNavigation.isMinical(_));
      }
    }
    function r(_) {
      _ && !t.isEnabled() ? t.enable() : !_ && t.isEnabled() && t.disable();
    }
    const s = setInterval(function() {
      if (e.$container && e.$keyboardNavigation.isChildOf(e.$container, document.body)) {
        var _ = o();
        _ ? r(_) : !_ && t.isEnabled() && setTimeout(function() {
          e.$destroyed || (e.config.key_nav ? r(o()) : e.$container.removeAttribute("tabindex"));
        }, 100);
      }
    }, 500);
    e.attachEvent("onDestroy", function() {
      clearInterval(s);
    });
  }();
}, layer: function(e) {
  e.attachEvent("onTemplatesReady", function() {
    this.layers.sort(function(t, a) {
      return t.zIndex - a.zIndex;
    }), e._dp_init = function(t) {
      t._methods = ["_set_event_text_style", "", "changeEventId", "deleteEvent"], this.attachEvent("onEventAdded", function(a) {
        !this._loading && this.validId(a) && this.getEvent(a) && this.getEvent(a).layer == t.layer && t.setUpdated(a, !0, "inserted");
      }), this.attachEvent("onBeforeEventDelete", function(a) {
        if (this.getEvent(a) && this.getEvent(a).layer == t.layer) {
          if (!this.validId(a))
            return;
          var o = t.getState(a);
          return o == "inserted" || this._new_event ? (t.setUpdated(a, !1), !0) : o != "deleted" && (o == "true_deleted" || (t.setUpdated(a, !0, "deleted"), !1));
        }
        return !0;
      }), this.attachEvent("onEventChanged", function(a) {
        !this._loading && this.validId(a) && this.getEvent(a) && this.getEvent(a).layer == t.layer && t.setUpdated(a, !0, "updated");
      }), t._getRowData = function(a, o) {
        var r = this.obj.getEvent(a), s = {};
        for (var _ in r)
          _.indexOf("_") !== 0 && (r[_] && r[_].getUTCFullYear ? s[_] = this.obj._helpers.formatDate(r[_]) : s[_] = r[_]);
        return s;
      }, t._clearUpdateFlag = function() {
      }, t.attachEvent("insertCallback", e._update_callback), t.attachEvent("updateCallback", e._update_callback), t.attachEvent("deleteCallback", function(a, o) {
        this.obj.setUserData(o, this.action_param, "true_deleted"), this.obj.deleteEvent(o);
      });
    }, function() {
      var t = function(r) {
        if (r === null || typeof r != "object")
          return r;
        var s = new r.constructor();
        for (var _ in r)
          s[_] = t(r[_]);
        return s;
      };
      e._dataprocessors = [], e._layers_zindex = {};
      for (var a = 0; a < e.layers.length; a++) {
        if (e.config["lightbox_" + e.layers[a].name] = {}, e.config["lightbox_" + e.layers[a].name].sections = t(e.config.lightbox.sections), e._layers_zindex[e.layers[a].name] = e.config.initial_layer_zindex || 5 + 3 * a, e.layers[a].url) {
          var o = e.createDataProcessor({ url: e.layers[a].url });
          o.layer = e.layers[a].name, e._dataprocessors.push(o), e._dataprocessors[a].init(e);
        }
        e.layers[a].isDefault && (e.defaultLayer = e.layers[a].name);
      }
    }(), e.showLayer = function(t) {
      this.toggleLayer(t, !0);
    }, e.hideLayer = function(t) {
      this.toggleLayer(t, !1);
    }, e.toggleLayer = function(t, a) {
      var o = this.getLayer(t);
      o.visible = a !== void 0 ? !!a : !o.visible, this.setCurrentView(this._date, this._mode);
    }, e.getLayer = function(t) {
      var a, o;
      typeof t == "string" && (o = t), typeof t == "object" && (o = t.layer);
      for (var r = 0; r < e.layers.length; r++)
        e.layers[r].name == o && (a = e.layers[r]);
      return a;
    }, e.attachEvent("onBeforeLightbox", function(t) {
      var a = this.getEvent(t);
      return this.config.lightbox.sections = this.config["lightbox_" + a.layer].sections, e.resetLightbox(), !0;
    }), e.attachEvent("onClick", function(t, a) {
      var o = e.getEvent(t);
      return !e.getLayer(o.layer).noMenu;
    }), e.attachEvent("onEventCollision", function(t, a) {
      var o = this.getLayer(t);
      if (!o.checkCollision)
        return !1;
      for (var r = 0, s = 0; s < a.length; s++)
        a[s].layer == o.name && a[s].id != t.id && r++;
      return r >= e.config.collision_limit;
    }), e.addEvent = function(t, a, o, r, s) {
      var _ = t;
      arguments.length != 1 && ((_ = s || {}).start_date = t, _.end_date = a, _.text = o, _.id = r, _.layer = this.defaultLayer), _.id = _.id || e.uid(), _.text = _.text || "", typeof _.start_date == "string" && (_.start_date = this.templates.api_date(_.start_date)), typeof _.end_date == "string" && (_.end_date = this.templates.api_date(_.end_date)), _._timed = this.isOneDayEvent(_);
      var n = !this._events[_.id];
      this._events[_.id] = _, this.event_updated(_), this._loading || this.callEvent(n ? "onEventAdded" : "onEventChanged", [_.id, _]);
    }, this._evs_layer = {};
    for (var i = 0; i < this.layers.length; i++)
      this._evs_layer[this.layers[i].name] = [];
    e.addEventNow = function(t, a, o) {
      var r = {};
      typeof t == "object" && (r = t, t = null);
      var s = 6e4 * (this.config.event_duration || this.config.time_step);
      t || (t = Math.round(e._currentDate().valueOf() / s) * s);
      var _ = new Date(t);
      if (!a) {
        var n = this.config.first_hour;
        n > _.getHours() && (_.setHours(n), t = _.valueOf()), a = t + s;
      }
      r.start_date = r.start_date || _, r.end_date = r.end_date || new Date(a), r.text = r.text || this.locale.labels.new_event, r.id = this._drag_id = this.uid(), r.layer = this.defaultLayer, this._drag_mode = "new-size", this._loading = !0, this.addEvent(r), this.callEvent("onEventCreated", [this._drag_id, o]), this._loading = !1, this._drag_event = {}, this._on_mouse_up(o);
    }, e._t_render_view_data = function(t) {
      if (this.config.multi_day && !this._table_view) {
        for (var a = [], o = [], r = 0; r < t.length; r++)
          t[r]._timed ? a.push(t[r]) : o.push(t[r]);
        this._table_view = !0, this.render_data(o), this._table_view = !1, this.render_data(a);
      } else
        this.render_data(t);
    }, e.render_view_data = function() {
      if (this._not_render)
        this._render_wait = !0;
      else {
        this._render_wait = !1, this.clear_view(), this._evs_layer = {};
        for (var t = 0; t < this.layers.length; t++)
          this._evs_layer[this.layers[t].name] = [];
        var a = this.get_visible_events();
        for (t = 0; t < a.length; t++)
          this._evs_layer[a[t].layer] && this._evs_layer[a[t].layer].push(a[t]);
        if (this._mode == "month") {
          var o = [];
          for (t = 0; t < this.layers.length; t++)
            this.layers[t].visible && (o = o.concat(this._evs_layer[this.layers[t].name]));
          this._t_render_view_data(o);
        } else
          for (t = 0; t < this.layers.length; t++)
            if (this.layers[t].visible) {
              var r = this._evs_layer[this.layers[t].name];
              this._t_render_view_data(r);
            }
      }
    }, e._render_v_bar = function(t, a, o, r, s, _, n, d, l) {
      var u = t.id;
      n.indexOf("<div class=") == -1 && (n = e.templates["event_header_" + t.layer] ? e.templates["event_header_" + t.layer](t.start_date, t.end_date, t) : n), d.indexOf("<div class=") == -1 && (d = e.templates["event_text_" + t.layer] ? e.templates["event_text_" + t.layer](t.start_date, t.end_date, t) : d);
      var g = document.createElement("div"), x = "dhx_cal_event", y = e.templates["event_class_" + t.layer] ? e.templates["event_class_" + t.layer](t.start_date, t.end_date, t) : e.templates.event_class(t.start_date, t.end_date, t);
      y && (x = x + " " + y);
      var h = e._border_box_events(), v = r - 2, c = h ? v : r - 4, p = h ? v : r - 6, m = h ? v : r - 14, b = h ? v - 2 : r - 8, D = h ? s - this.xy.event_header_height : s - 30 + 1, k = '<div event_id="' + u + '" ' + e.config.event_attribute + '="' + u + '" class="' + x + '" style="position:absolute; top:' + o + "px; left:" + a + "px; width:" + c + "px; height:" + s + "px;" + (_ || "") + '">';
      return k += '<div class="dhx_header" style=" width:' + p + 'px;" >&nbsp;</div>', k += '<div class="dhx_title">' + n + "</div>", k += '<div class="dhx_body" style=" width:' + m + "px; height:" + D + 'px;">' + d + "</div>", k += '<div class="dhx_footer" style=" width:' + b + "px;" + (l ? " margin-top:-1px;" : "") + '" ></div></div>', g.innerHTML = k, g.style.zIndex = 100, g.firstChild;
    }, e.render_event_bar = function(t) {
      var a = this._els.dhx_cal_data[0], o = this._colsS[t._sday], r = this._colsS[t._eday];
      r == o && (r = this._colsS[t._eday + 1]);
      var s = this.xy.bar_height, _ = this._colsS.heights[t._sweek] + (this._colsS.height ? this.xy.month_scale_height + 2 : 2) + t._sorder * s, n = document.createElement("div"), d = t._timed ? "dhx_cal_event_clear" : "dhx_cal_event_line", l = e.templates["event_class_" + t.layer] ? e.templates["event_class_" + t.layer](t.start_date, t.end_date, t) : e.templates.event_class(t.start_date, t.end_date, t);
      l && (d = d + " " + l);
      var u = '<div event_id="' + t.id + '" ' + this.config.event_attribute + '="' + t.id + '" class="' + d + '" style="position:absolute; top:' + _ + "px; left:" + o + "px; width:" + (r - o - 15) + "px;" + (t._text_style || "") + '">';
      t._timed && (u += e.templates["event_bar_date_" + t.layer] ? e.templates["event_bar_date_" + t.layer](t.start_date, t.end_date, t) : e.templates.event_bar_date(t.start_date, t.end_date, t)), u += e.templates["event_bar_text_" + t.layer] ? e.templates["event_bar_text_" + t.layer](t.start_date, t.end_date, t) : e.templates.event_bar_text(t.start_date, t.end_date, t) + "</div>)", u += "</div>", n.innerHTML = u, this._rendered.push(n.firstChild), a.appendChild(n.firstChild);
    }, e.render_event = function(t) {
      var a = e.xy.menu_width;
      if (e.getLayer(t.layer).noMenu && (a = 0), !(t._sday < 0)) {
        var o = e.locate_holder(t._sday);
        if (o) {
          var r = 60 * t.start_date.getHours() + t.start_date.getMinutes(), s = 60 * t.end_date.getHours() + t.end_date.getMinutes() || 60 * e.config.last_hour, _ = Math.round((60 * r * 1e3 - 60 * this.config.first_hour * 60 * 1e3) * this.config.hour_size_px / 36e5) % (24 * this.config.hour_size_px) + 1, n = Math.max(e.xy.min_event_height, (s - r) * this.config.hour_size_px / 60) + 1, d = Math.floor((o.clientWidth - a) / t._count), l = t._sorder * d + 1;
          t._inner || (d *= t._count - t._sorder);
          var u = this._render_v_bar(t.id, a + l, _, d, n, t._text_style, e.templates.event_header(t.start_date, t.end_date, t), e.templates.event_text(t.start_date, t.end_date, t));
          if (this._rendered.push(u), o.appendChild(u), l = l + parseInt(o.style.left, 10) + a, _ += this._dy_shift, u.style.zIndex = this._layers_zindex[t.layer], this._edit_id == t.id) {
            u.style.zIndex = parseInt(u.style.zIndex) + 1;
            var g = u.style.zIndex;
            d = Math.max(d - 4, e.xy.editor_width), (u = document.createElement("div")).setAttribute("event_id", t.id), u.setAttribute(this.config.event_attribute, t.id), this.set_xy(u, d, n - 20, l, _ + 14), u.className = "dhx_cal_editor", u.style.zIndex = g;
            var x = document.createElement("div");
            this.set_xy(x, d - 6, n - 26), x.style.cssText += ";margin:2px 2px 2px 2px;overflow:hidden;", x.style.zIndex = g, u.appendChild(x), this._els.dhx_cal_data[0].appendChild(u), this._rendered.push(u), x.innerHTML = "<textarea class='dhx_cal_editor'>" + t.text + "</textarea>", this._editor = x.firstChild, this._editor.addEventListener("keypress", function(p) {
              if (p.shiftKey)
                return !0;
              var m = p.keyCode;
              m == e.keys.edit_save && e.editStop(!0), m == e.keys.edit_cancel && e.editStop(!1);
            }), this._editor.addEventListener("selectstart", function(p) {
              return p.cancelBubble = !0, !0;
            }), x.firstChild.focus(), this._els.dhx_cal_data[0].scrollLeft = 0, x.firstChild.select();
          }
          if (this._select_id == t.id) {
            u.style.zIndex = parseInt(u.style.zIndex) + 1;
            for (var y = this.config["icons_" + (this._edit_id == t.id ? "edit" : "select")], h = "", v = 0; v < y.length; v++)
              h += "<div class='dhx_menu_icon " + y[v] + "' title='" + this.locale.labels[y[v]] + "'></div>";
            var c = this._render_v_bar(t.id, l - a + 1, _, a, 20 * y.length + 26, "", "<div class='dhx_menu_head'></div>", h, !0);
            c.style.left = l - a + 1, c.style.zIndex = u.style.zIndex, this._els.dhx_cal_data[0].appendChild(c), this._rendered.push(c);
          }
        }
      }
    }, e.filter_agenda = function(t, a) {
      var o = e.getLayer(a.layer);
      return o && o.visible;
    };
  });
}, legacy: function(e) {
  (function() {
    I.dhtmlx || (I.dhtmlx = function(n) {
      for (var d in n)
        i[d] = n[d];
      return i;
    });
    let i = I.dhtmlx;
    function t(n, d, l, u) {
      return this.xmlDoc = "", this.async = l === void 0 || l, this.onloadAction = n || null, this.mainObject = d || null, this.waitCall = null, this.rSeed = u || !1, this;
    }
    function a() {
      return I.dhtmlDragAndDrop ? I.dhtmlDragAndDrop : (this.lastLanding = 0, this.dragNode = 0, this.dragStartNode = 0, this.dragStartObject = 0, this.tempDOMU = null, this.tempDOMM = null, this.waitDrag = 0, I.dhtmlDragAndDrop = this, this);
    }
    i.extend_api = function(n, d, l) {
      var u = I[n];
      u && (I[n] = function(g) {
        var x;
        if (g && typeof g == "object" && !g.tagName) {
          for (var y in x = u.apply(this, d._init ? d._init(g) : arguments), i)
            d[y] && this[d[y]](i[y]);
          for (var y in g)
            d[y] ? this[d[y]](g[y]) : y.indexOf("on") === 0 && this.attachEvent(y, g[y]);
        } else
          x = u.apply(this, arguments);
        return d._patch && d._patch(this), x || this;
      }, I[n].prototype = u.prototype, l && function(g, x) {
        for (var y in x)
          typeof x[y] == "function" && (g[y] = x[y]);
      }(I[n].prototype, l));
    }, I.dhtmlxAjax = { get: function(n, d) {
      var l = new t(!0);
      return l.async = arguments.length < 3, l.waitCall = d, l.loadXML(n), l;
    }, post: function(n, d, l) {
      var u = new t(!0);
      return u.async = arguments.length < 4, u.waitCall = l, u.loadXML(n, !0, d), u;
    }, getSync: function(n) {
      return this.get(n, null, !0);
    }, postSync: function(n, d) {
      return this.post(n, d, null, !0);
    } }, I.dtmlXMLLoaderObject = t, t.count = 0, t.prototype.waitLoadFunction = function(n) {
      var d = !0;
      return this.check = function() {
        if (n && n.onloadAction && (!n.xmlDoc.readyState || n.xmlDoc.readyState == 4)) {
          if (!d)
            return;
          d = !1, t.count++, typeof n.onloadAction == "function" && n.onloadAction(n.mainObject, null, null, null, n), n.waitCall && (n.waitCall.call(this, n), n.waitCall = null);
        }
      }, this.check;
    }, t.prototype.getXMLTopNode = function(n, d) {
      var l;
      if (this.xmlDoc.responseXML) {
        if ((u = this.xmlDoc.responseXML.getElementsByTagName(n)).length === 0 && n.indexOf(":") != -1)
          var u = this.xmlDoc.responseXML.getElementsByTagName(n.split(":")[1]);
        l = u[0];
      } else
        l = this.xmlDoc.documentElement;
      return l ? (this._retry = !1, l) : !this._retry && r ? (this._retry = !0, d = this.xmlDoc, this.loadXMLString(this.xmlDoc.responseText.replace(/^[\s]+/, ""), !0), this.getXMLTopNode(n, d)) : (dhtmlxError.throwError("LoadXML", "Incorrect XML", [d || this.xmlDoc, this.mainObject]), document.createElement("div"));
    }, t.prototype.loadXMLString = function(n, d) {
      if (r)
        this.xmlDoc = new ActiveXObject("Microsoft.XMLDOM"), this.xmlDoc.async = this.async, this.xmlDoc.onreadystatechange = function() {
        }, this.xmlDoc.loadXML(n);
      else {
        var l = new DOMParser();
        this.xmlDoc = l.parseFromString(n, "text/xml");
      }
      d || (this.onloadAction && this.onloadAction(this.mainObject, null, null, null, this), this.waitCall && (this.waitCall(), this.waitCall = null));
    }, t.prototype.loadXML = function(n, d, l, u) {
      this.rSeed && (n += (n.indexOf("?") != -1 ? "&" : "?") + "a_dhx_rSeed=" + (/* @__PURE__ */ new Date()).valueOf()), this.filePath = n, !r && I.XMLHttpRequest ? this.xmlDoc = new XMLHttpRequest() : this.xmlDoc = new ActiveXObject("Microsoft.XMLHTTP"), this.async && (this.xmlDoc.onreadystatechange = new this.waitLoadFunction(this)), typeof d == "string" ? this.xmlDoc.open(d, n, this.async) : this.xmlDoc.open(d ? "POST" : "GET", n, this.async), u ? (this.xmlDoc.setRequestHeader("User-Agent", "dhtmlxRPC v0.1 (" + navigator.userAgent + ")"), this.xmlDoc.setRequestHeader("Content-type", "text/xml")) : d && this.xmlDoc.setRequestHeader("Content-type", "application/x-www-form-urlencoded"), this.xmlDoc.setRequestHeader("X-Requested-With", "XMLHttpRequest"), this.xmlDoc.send(l), this.async || new this.waitLoadFunction(this)();
    }, t.prototype.destructor = function() {
      return this._filterXPath = null, this._getAllNamedChilds = null, this._retry = null, this.async = null, this.rSeed = null, this.filePath = null, this.onloadAction = null, this.mainObject = null, this.xmlDoc = null, this.doXPath = null, this.doXPathOpera = null, this.doXSLTransToObject = null, this.doXSLTransToString = null, this.loadXML = null, this.loadXMLString = null, this.doSerialization = null, this.xmlNodeToJSON = null, this.getXMLTopNode = null, this.setXSLParamValue = null, null;
    }, t.prototype.xmlNodeToJSON = function(n) {
      for (var d = {}, l = 0; l < n.attributes.length; l++)
        d[n.attributes[l].name] = n.attributes[l].value;
      for (d._tagvalue = n.firstChild ? n.firstChild.nodeValue : "", l = 0; l < n.childNodes.length; l++) {
        var u = n.childNodes[l].tagName;
        u && (d[u] || (d[u] = []), d[u].push(this.xmlNodeToJSON(n.childNodes[l])));
      }
      return d;
    }, I.dhtmlDragAndDropObject = a, a.prototype.removeDraggableItem = function(n) {
      n.onmousedown = null, n.dragStarter = null, n.dragLanding = null;
    }, a.prototype.addDraggableItem = function(n, d) {
      n.onmousedown = this.preCreateDragCopy, n.dragStarter = d, this.addDragLanding(n, d);
    }, a.prototype.addDragLanding = function(n, d) {
      n.dragLanding = d;
    }, a.prototype.preCreateDragCopy = function(n) {
      if (!n && !I.event || (n || event).button != 2)
        return I.dhtmlDragAndDrop.waitDrag ? (I.dhtmlDragAndDrop.waitDrag = 0, document.body.onmouseup = I.dhtmlDragAndDrop.tempDOMU, document.body.onmousemove = I.dhtmlDragAndDrop.tempDOMM, !1) : (I.dhtmlDragAndDrop.dragNode && I.dhtmlDragAndDrop.stopDrag(n), I.dhtmlDragAndDrop.waitDrag = 1, I.dhtmlDragAndDrop.tempDOMU = document.body.onmouseup, I.dhtmlDragAndDrop.tempDOMM = document.body.onmousemove, I.dhtmlDragAndDrop.dragStartNode = this, I.dhtmlDragAndDrop.dragStartObject = this.dragStarter, document.body.onmouseup = I.dhtmlDragAndDrop.preCreateDragCopy, document.body.onmousemove = I.dhtmlDragAndDrop.callDrag, I.dhtmlDragAndDrop.downtime = (/* @__PURE__ */ new Date()).valueOf(), !(!n || !n.preventDefault || (n.preventDefault(), 1)));
    }, a.prototype.callDrag = function(n) {
      n || (n = I.event);
      var d = I.dhtmlDragAndDrop;
      if (!((/* @__PURE__ */ new Date()).valueOf() - d.downtime < 100)) {
        if (!d.dragNode) {
          if (!d.waitDrag)
            return d.stopDrag(n, !0);
          if (d.dragNode = d.dragStartObject._createDragNode(d.dragStartNode, n), !d.dragNode)
            return d.stopDrag();
          d.dragNode.onselectstart = function() {
            return !1;
          }, d.gldragNode = d.dragNode, document.body.appendChild(d.dragNode), document.body.onmouseup = d.stopDrag, d.waitDrag = 0, d.dragNode.pWindow = I, d.initFrameRoute();
        }
        if (d.dragNode.parentNode != I.document.body && d.gldragNode) {
          var l = d.gldragNode;
          d.gldragNode.old && (l = d.gldragNode.old), l.parentNode.removeChild(l);
          var u = d.dragNode.pWindow;
          if (l.pWindow && l.pWindow.dhtmlDragAndDrop.lastLanding && l.pWindow.dhtmlDragAndDrop.lastLanding.dragLanding._dragOut(l.pWindow.dhtmlDragAndDrop.lastLanding), r) {
            var g = document.createElement("div");
            g.innerHTML = d.dragNode.outerHTML, d.dragNode = g.childNodes[0];
          } else
            d.dragNode = d.dragNode.cloneNode(!0);
          d.dragNode.pWindow = I, d.gldragNode.old = d.dragNode, document.body.appendChild(d.dragNode), u.dhtmlDragAndDrop.dragNode = d.dragNode;
        }
        var x;
        d.dragNode.style.left = n.clientX + 15 + (d.fx ? -1 * d.fx : 0) + (document.body.scrollLeft || document.documentElement.scrollLeft) + "px", d.dragNode.style.top = n.clientY + 3 + (d.fy ? -1 * d.fy : 0) + (document.body.scrollTop || document.documentElement.scrollTop) + "px", x = n.srcElement ? n.srcElement : n.target, d.checkLanding(x, n);
      }
    }, a.prototype.calculateFramePosition = function(n) {
      if (I.name) {
        for (var d = parent.frames[I.name].frameElement.offsetParent, l = 0, u = 0; d; )
          l += d.offsetLeft, u += d.offsetTop, d = d.offsetParent;
        if (parent.dhtmlDragAndDrop) {
          var g = parent.dhtmlDragAndDrop.calculateFramePosition(1);
          l += 1 * g.split("_")[0], u += 1 * g.split("_")[1];
        }
        if (n)
          return l + "_" + u;
        this.fx = l, this.fy = u;
      }
      return "0_0";
    }, a.prototype.checkLanding = function(n, d) {
      n && n.dragLanding ? (this.lastLanding && this.lastLanding.dragLanding._dragOut(this.lastLanding), this.lastLanding = n, this.lastLanding = this.lastLanding.dragLanding._dragIn(this.lastLanding, this.dragStartNode, d.clientX, d.clientY, d), this.lastLanding_scr = r ? d.srcElement : d.target) : n && n.tagName != "BODY" ? this.checkLanding(n.parentNode, d) : (this.lastLanding && this.lastLanding.dragLanding._dragOut(this.lastLanding, d.clientX, d.clientY, d), this.lastLanding = 0, this._onNotFound && this._onNotFound());
    }, a.prototype.stopDrag = function(n, d) {
      var l = I.dhtmlDragAndDrop;
      if (!d) {
        l.stopFrameRoute();
        var u = l.lastLanding;
        l.lastLanding = null, u && u.dragLanding._drag(l.dragStartNode, l.dragStartObject, u, r ? event.srcElement : n.target);
      }
      l.lastLanding = null, l.dragNode && l.dragNode.parentNode == document.body && l.dragNode.parentNode.removeChild(l.dragNode), l.dragNode = 0, l.gldragNode = 0, l.fx = 0, l.fy = 0, l.dragStartNode = 0, l.dragStartObject = 0, document.body.onmouseup = l.tempDOMU, document.body.onmousemove = l.tempDOMM, l.tempDOMU = null, l.tempDOMM = null, l.waitDrag = 0;
    }, a.prototype.stopFrameRoute = function(n) {
      n && I.dhtmlDragAndDrop.stopDrag(1, 1);
      for (var d = 0; d < I.frames.length; d++)
        try {
          I.frames[d] != n && I.frames[d].dhtmlDragAndDrop && I.frames[d].dhtmlDragAndDrop.stopFrameRoute(I);
        } catch {
        }
      try {
        parent.dhtmlDragAndDrop && parent != I && parent != n && parent.dhtmlDragAndDrop.stopFrameRoute(I);
      } catch {
      }
    }, a.prototype.initFrameRoute = function(n, d) {
      n && (I.dhtmlDragAndDrop.preCreateDragCopy(), I.dhtmlDragAndDrop.dragStartNode = n.dhtmlDragAndDrop.dragStartNode, I.dhtmlDragAndDrop.dragStartObject = n.dhtmlDragAndDrop.dragStartObject, I.dhtmlDragAndDrop.dragNode = n.dhtmlDragAndDrop.dragNode, I.dhtmlDragAndDrop.gldragNode = n.dhtmlDragAndDrop.dragNode, I.document.body.onmouseup = I.dhtmlDragAndDrop.stopDrag, I.waitDrag = 0, !r && d && (!o || _ < 1.8) && I.dhtmlDragAndDrop.calculateFramePosition());
      try {
        parent.dhtmlDragAndDrop && parent != I && parent != n && parent.dhtmlDragAndDrop.initFrameRoute(I);
      } catch {
      }
      for (var l = 0; l < I.frames.length; l++)
        try {
          I.frames[l] != n && I.frames[l].dhtmlDragAndDrop && I.frames[l].dhtmlDragAndDrop.initFrameRoute(I, !n || d ? 1 : 0);
        } catch {
        }
    };
    var o = !1, r = !1, s = !1, _ = !1;
    navigator.userAgent.indexOf("Macintosh"), navigator.userAgent.toLowerCase().indexOf("chrome"), navigator.userAgent.indexOf("Safari") != -1 || navigator.userAgent.indexOf("Konqueror") != -1 ? parseFloat(navigator.userAgent.substr(navigator.userAgent.indexOf("Safari") + 7, 5)) > 525 ? (o = !0, _ = 1.9) : s = !0 : navigator.userAgent.indexOf("Opera") != -1 ? parseFloat(navigator.userAgent.substr(navigator.userAgent.indexOf("Opera") + 6, 3)) : navigator.appName.indexOf("Microsoft") != -1 ? (r = !0, navigator.appVersion.indexOf("MSIE 8.0") == -1 && navigator.appVersion.indexOf("MSIE 9.0") == -1 && navigator.appVersion.indexOf("MSIE 10.0") == -1 || document.compatMode == "BackCompat" || (r = 8)) : navigator.appName == "Netscape" && navigator.userAgent.indexOf("Trident") != -1 ? r = 8 : (o = !0, _ = parseFloat(navigator.userAgent.split("rv:")[1])), t.prototype.doXPath = function(n, d, l, u) {
      if (s || !r && !I.XPathResult)
        return this.doXPathOpera(n, d);
      if (r)
        return d || (d = this.xmlDoc.nodeName ? this.xmlDoc : this.xmlDoc.responseXML), d || dhtmlxError.throwError("LoadXML", "Incorrect XML", [d || this.xmlDoc, this.mainObject]), l && d.setProperty("SelectionNamespaces", "xmlns:xsl='" + l + "'"), u == "single" ? d.selectSingleNode(n) : d.selectNodes(n) || new Array(0);
      var g = d;
      d || (d = this.xmlDoc.nodeName ? this.xmlDoc : this.xmlDoc.responseXML), d || dhtmlxError.throwError("LoadXML", "Incorrect XML", [d || this.xmlDoc, this.mainObject]), d.nodeName.indexOf("document") != -1 ? g = d : (g = d, d = d.ownerDocument);
      var x = XPathResult.ANY_TYPE;
      u == "single" && (x = XPathResult.FIRST_ORDERED_NODE_TYPE);
      var y = [], h = d.evaluate(n, g, function(c) {
        return l;
      }, x, null);
      if (x == XPathResult.FIRST_ORDERED_NODE_TYPE)
        return h.singleNodeValue;
      for (var v = h.iterateNext(); v; )
        y[y.length] = v, v = h.iterateNext();
      return y;
    }, I.dhtmlxError = new ut(), t.prototype.doXPathOpera = function(n, d) {
      var l = n.replace(/[\/]+/gi, "/").split("/"), u = null, g = 1;
      if (!l.length)
        return [];
      if (l[0] == ".")
        u = [d];
      else {
        if (l[0] !== "")
          return [];
        u = (this.xmlDoc.responseXML || this.xmlDoc).getElementsByTagName(l[g].replace(/\[[^\]]*\]/g, "")), g++;
      }
      for (; g < l.length; g++)
        u = this._getAllNamedChilds(u, l[g]);
      return l[g - 1].indexOf("[") != -1 && (u = this._filterXPath(u, l[g - 1])), u;
    }, t.prototype._filterXPath = function(n, d) {
      for (var l = [], u = (d = d.replace(/[^\[]*\[\@/g, "").replace(/[\[\]\@]*/g, ""), 0); u < n.length; u++)
        n[u].getAttribute(d) && (l[l.length] = n[u]);
      return l;
    }, t.prototype._getAllNamedChilds = function(n, d) {
      var l = [];
      s && (d = d.toUpperCase());
      for (var u = 0; u < n.length; u++)
        for (var g = 0; g < n[u].childNodes.length; g++)
          s ? n[u].childNodes[g].tagName && n[u].childNodes[g].tagName.toUpperCase() == d && (l[l.length] = n[u].childNodes[g]) : n[u].childNodes[g].tagName == d && (l[l.length] = n[u].childNodes[g]);
      return l;
    }, I.dhtmlxEvent === void 0 && (I.dhtmlxEvent = function(n, d, l) {
      n.addEventListener ? n.addEventListener(d, l, !1) : n.attachEvent && n.attachEvent("on" + d, l);
    }), t.prototype.xslDoc = null, t.prototype.setXSLParamValue = function(n, d, l) {
      l || (l = this.xslDoc), l.responseXML && (l = l.responseXML);
      var u = this.doXPath("/xsl:stylesheet/xsl:variable[@name='" + n + "']", l, "http://www.w3.org/1999/XSL/Transform", "single");
      u && (u.firstChild.nodeValue = d);
    }, t.prototype.doXSLTransToObject = function(n, d) {
      var l;
      if (n || (n = this.xslDoc), n.responseXML && (n = n.responseXML), d || (d = this.xmlDoc), d.responseXML && (d = d.responseXML), r) {
        l = new ActiveXObject("Msxml2.DOMDocument.3.0");
        try {
          d.transformNodeToObject(n, l);
        } catch {
          l = d.transformNode(n);
        }
      } else
        this.XSLProcessor || (this.XSLProcessor = new XSLTProcessor(), this.XSLProcessor.importStylesheet(n)), l = this.XSLProcessor.transformToDocument(d);
      return l;
    }, t.prototype.doXSLTransToString = function(n, d) {
      var l = this.doXSLTransToObject(n, d);
      return typeof l == "string" ? l : this.doSerialization(l);
    }, t.prototype.doSerialization = function(n) {
      return n || (n = this.xmlDoc), n.responseXML && (n = n.responseXML), r ? n.xml : new XMLSerializer().serializeToString(n);
    }, I.dhtmlxEventable = function(n) {
      n.attachEvent = function(d, l, u) {
        return this[d = "ev_" + d.toLowerCase()] || (this[d] = new this.eventCatcher(u || this)), d + ":" + this[d].addEvent(l);
      }, n.callEvent = function(d, l) {
        return !this[d = "ev_" + d.toLowerCase()] || this[d].apply(this, l);
      }, n.checkEvent = function(d) {
        return !!this["ev_" + d.toLowerCase()];
      }, n.eventCatcher = function(d) {
        var l = [], u = function() {
          for (var g = !0, x = 0; x < l.length; x++)
            if (l[x]) {
              var y = l[x].apply(d, arguments);
              g = g && y;
            }
          return g;
        };
        return u.addEvent = function(g) {
          if (typeof g != "function")
            throw new Error(`Invalid argument addEvent(${g})`);
          return !!g && l.push(g) - 1;
        }, u.removeEvent = function(g) {
          l[g] = null;
        }, u;
      }, n.detachEvent = function(d) {
        if (d) {
          var l = d.split(":");
          this[l[0]].removeEvent(l[1]);
        }
      }, n.detachAllEvents = function() {
        for (var d in this)
          d.indexOf("ev_") === 0 && (this.detachEvent(d), this[d] = null);
      }, n = null;
    };
  })();
}, limit: function(e) {
  e.config.limit_start = null, e.config.limit_end = null, e.config.limit_view = !1, e.config.check_limits = !0, e._temp_limit_scope = function() {
    var i = null;
    e.attachEvent("onBeforeViewChange", function(t, a, o, r) {
      function s(_, n) {
        var d = e.config.limit_start, l = e.config.limit_end, u = e.date.add(_, 1, n);
        return _.valueOf() > l.valueOf() || u <= d.valueOf();
      }
      return !e.config.limit_view || !s(r = r || a, o = o || t) || a.valueOf() == r.valueOf() || (setTimeout(function() {
        if (e.$destroyed)
          return !0;
        var _ = s(a, o) ? e.config.limit_start : a;
        e.setCurrentView(s(_, o) ? null : _, o);
      }, 1), !1);
    }), e.attachEvent("onMouseDown", function(t) {
      return t != "dhx_time_block";
    }), e.attachEvent("onBeforeDrag", function(t) {
      return !t || e.checkLimitViolation(e.getEvent(t));
    }), e.attachEvent("onClick", function(t, a) {
      return e.checkLimitViolation(e.getEvent(t));
    }), e.attachEvent("onBeforeLightbox", function(t) {
      var a = e.getEvent(t);
      return i = [a.start_date, a.end_date], e.checkLimitViolation(a);
    }), e.attachEvent("onEventSave", function(t, a, o) {
      if (!a.start_date || !a.end_date) {
        var r = e.getEvent(t);
        a.start_date = new Date(r.start_date), a.end_date = new Date(r.end_date);
      }
      if (a.rec_type) {
        var s = e._lame_clone(a);
        return e._roll_back_dates(s), e.checkLimitViolation(s);
      }
      return e.checkLimitViolation(a);
    }), e.attachEvent("onEventAdded", function(t) {
      if (!t)
        return !0;
      var a = e.getEvent(t);
      return !e.checkLimitViolation(a) && e.config.limit_start && e.config.limit_end && (a.start_date < e.config.limit_start && (a.start_date = new Date(e.config.limit_start)), a.start_date.valueOf() >= e.config.limit_end.valueOf() && (a.start_date = this.date.add(e.config.limit_end, -1, "day")), a.end_date < e.config.limit_start && (a.end_date = new Date(e.config.limit_start)), a.end_date.valueOf() >= e.config.limit_end.valueOf() && (a.end_date = this.date.add(e.config.limit_end, -1, "day")), a.start_date.valueOf() >= a.end_date.valueOf() && (a.end_date = this.date.add(a.start_date, this.config.event_duration || this.config.time_step, "minute")), a._timed = this.isOneDayEvent(a)), !0;
    }), e.attachEvent("onEventChanged", function(t) {
      if (!t)
        return !0;
      var a = e.getEvent(t);
      if (!e.checkLimitViolation(a)) {
        if (!i)
          return !1;
        a.start_date = i[0], a.end_date = i[1], a._timed = this.isOneDayEvent(a);
      }
      return !0;
    }), e.attachEvent("onBeforeEventChanged", function(t, a, o) {
      return e.checkLimitViolation(t);
    }), e.attachEvent("onBeforeEventCreated", function(t) {
      var a = e.getActionData(t).date, o = { _timed: !0, start_date: a, end_date: e.date.add(a, e.config.time_step, "minute") };
      return e.checkLimitViolation(o);
    }), e.attachEvent("onViewChange", function() {
      e._mark_now();
    }), e.attachEvent("onAfterSchedulerResize", function() {
      return window.setTimeout(function() {
        if (e.$destroyed)
          return !0;
        e._mark_now();
      }, 1), !0;
    }), e.attachEvent("onTemplatesReady", function() {
      e._mark_now_timer = window.setInterval(function() {
        e._is_initialized() && e._mark_now();
      }, 6e4);
    }), e.attachEvent("onDestroy", function() {
      clearInterval(e._mark_now_timer);
    });
  }, e._temp_limit_scope();
}, map_view: function(e) {
  let i = null, t = [];
  const a = { googleMap: new Za(e), openStreetMaps: new Qa(e), mapbox: new en(e) };
  function o(s) {
    i = s.ext.mapView.createAdapter(), t.push(e.attachEvent("onEventSave", function(_, n, d) {
      let l = e.getEvent(_);
      return l && l.event_location != n.event_location && (e._eventLocationChanged = !0), !0;
    }), e.attachEvent("onEventChanged", (_, n) => {
      const { start_date: d, end_date: l } = n, { min_date: u, max_date: g } = e.getState();
      return d.valueOf() < g.valueOf() && l.valueOf() > u.valueOf() && i && (e.config.map_settings.resolve_event_location && n.event_location && !e._latLngUpdate ? r(n, i) : i.updateEventMarker(n)), e._latLngUpdate = !1, !0;
    }), e.attachEvent("onEventIdChange", function(_, n) {
      let d = e.getEvent(n);
      i == null || i.removeEventMarker(_), i == null || i.addEventMarker(d);
    }), e.attachEvent("onEventAdded", (_, n) => {
      const { start_date: d, end_date: l } = n, { min_date: u, max_date: g } = e.getState();
      d.valueOf() < g.valueOf() && l.valueOf() > u.valueOf() && i && (e.config.map_settings.resolve_event_location && n.event_location && e._eventLocationChanged ? (r(n, i), e._eventLocationChanged = !1) : (i.addEventMarker(n), i.onEventClick(n)));
    }), e.attachEvent("onClick", function(_, n) {
      const d = e.getEvent(_);
      return i && d && i.onEventClick(d), !1;
    }), e.attachEvent("onBeforeEventDelete", (_, n) => (i && i.removeEventMarker(_), !0)));
  }
  async function r(s, _) {
    let n = await _.resolveAddress(s.event_location);
    return s.lat = n.lat, s.lng = n.lng, _.removeEventMarker(String(s.id)), _.addEventMarker(s), s;
  }
  e.ext || (e.ext = {}), e.ext.mapView = { createAdapter: function() {
    return a[e.config.map_view_provider];
  }, createMarker: function(s) {
    return new google.maps.Marker(s);
  }, currentAdapter: null, adapters: a }, e._latLngUpdate = !1, e._eventLocationChanged = !1, e.config.map_view_provider = "googleMap", e.config.map_settings = { initial_position: { lat: 48.724, lng: 8.215 }, error_position: { lat: 15, lng: 15 }, initial_zoom: 1, zoom_after_resolve: 15, info_window_max_width: 300, resolve_user_location: !0, resolve_event_location: !0, view_provider: "googleMap" }, e.config.map_initial_position && (e.config.map_settings.initial_position = { lat: e.config.map_initial_position.lat(), lng: e.config.map_initial_position.lng() }), e.config.map_error_position && (e.config.map_settings.error_position = { lat: e.config.map_error_position.lat(), lng: e.config.map_error_position.lng() }), e.xy.map_date_width = 188, e.xy.map_icon_width = 25, e.xy.map_description_width = 400, e.date.add_map = function(s, _, n) {
    return new Date(s.valueOf());
  }, e.templates.map_date = function(s, _, n) {
    return "";
  }, e.templates.map_time = function(s, _, n) {
    return e.config.rtl && !n._timed ? e.templates.day_date(_) + " &ndash; " + e.templates.day_date(s) : n._timed ? this.day_date(n.start_date, n.end_date, n) + " " + this.event_date(s) : e.templates.day_date(s) + " &ndash; " + e.templates.day_date(_);
  }, e.templates.map_text = function(s, _, n) {
    return n.text;
  }, e.templates.map_info_content = function(s) {
    return `<div><b>Event's text:</b> ${s.text}
				<div><b>Location:</b> ${s.event_location}</div>
				<div><b>Starts:</b> ${e.templates.tooltip_date_format(s.start_date)}</div>
				<div><b>Ends:</b> ${e.templates.tooltip_date_format(s.end_date)}</div>
			</div>`;
  }, e.date.map_start = function(s) {
    return s;
  }, e.dblclick_dhx_map_area = function(s) {
    let _ = s.target.closest(`[${e.config.event_attribute}]`);
    if (_) {
      let n = _.getAttribute(`${e.config.event_attribute}`);
      e.showLightbox(n);
    }
    this.config.readonly || !this.config.dblclick_create || _ || this.addEventNow({ start_date: e.config.map_start, end_date: e.date.add(e.config.map_start, e.config.time_step, "minute") });
  }, e.attachEvent("onSchedulerReady", function() {
    e.config.map_initial_zoom !== void 0 && (e.config.map_settings.initial_zoom = e.config.map_initial_zoom), e.config.map_zoom_after_resolve !== void 0 && (e.config.map_settings.zoom_after_resolve = e.config.map_zoom_after_resolve), e.config.map_infowindow_max_width !== void 0 && (e.config.map_settings.info_window_max_width = e.config.map_infowindow_max_width), e.config.map_resolve_user_location !== void 0 && (e.config.map_settings.resolve_user_location = e.config.map_resolve_user_location), e.config.map_view_provider !== void 0 && (e.config.map_settings.view_provider = e.config.map_view_provider), e.config.map_type !== void 0 && (e.config.map_settings.type = e.config.map_type), e.config.map_resolve_event_location !== void 0 && (e.config.map_settings.resolve_event_location = e.config.map_resolve_event_location), e.ext.mapView.currentAdapter = e.config.map_view_provider;
    let s = document.createElement("div");
    s.className = "mapContainer", s.id = "mapContainer", s.style.display = "none", s.style.zIndex = "1", e._obj.appendChild(s);
    const _ = e.render_data;
    function n() {
      let l = e.get_visible_events();
      l.sort(function(y, h) {
        return y.start_date.valueOf() == h.start_date.valueOf() ? y.id > h.id ? 1 : -1 : y.start_date > h.start_date ? 1 : -1;
      });
      let u = "<div " + e._waiAria.mapAttrString() + " class='dhx_map_area'>";
      for (let y = 0; y < l.length; y++) {
        let h = l[y], v = h.id == e._selected_event_id ? "dhx_map_line highlight" : "dhx_map_line", c = h.color ? "--dhx-scheduler-event-background:" + h.color + ";" : "", p = h.textColor ? "--dhx-scheduler-event-color:" + h.textColor + ";" : "", m = e._waiAria.mapRowAttrString(h), b = e._waiAria.mapDetailsBtnString();
        u += "<div " + m + " class='" + v + "' event_id='" + h.id + "' " + e.config.event_attribute + "='" + h.id + "' style='" + c + p + (h._text_style || "") + " width: " + (e.xy.map_date_width + e.xy.map_description_width + 2) + "px;'><div class='dhx_map_event_time' style='width: " + e.xy.map_date_width + "px;' >" + e.templates.map_time(h.start_date, h.end_date, h) + "</div>", u += `<div ${b} class='dhx_event_icon icon_details'><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M15.4444 16.4H4.55556V7.6H15.4444V16.4ZM13.1111 2V3.6H6.88889V2H5.33333V3.6H4.55556C3.69222 3.6 3 4.312 3 5.2V16.4C3 16.8243 3.16389 17.2313 3.45561 17.5314C3.74733 17.8314 4.143 18 4.55556 18H15.4444C15.857 18 16.2527 17.8314 16.5444 17.5314C16.8361 17.2313 17 16.8243 17 16.4V5.2C17 4.312 16.3 3.6 15.4444 3.6H14.6667V2H13.1111ZM13.8889 10.8H10V14.8H13.8889V10.8Z" fill="#A1A4A6"/>
			</svg></div>`, u += "<div class='line_description' style='width:" + (e.xy.map_description_width - e.xy.map_icon_width) + "px;'>" + e.templates.map_text(h.start_date, h.end_date, h) + "</div></div>";
      }
      u += "<div class='dhx_v_border' style=" + (e.config.rtl ? "'right: " : "'left: ") + (e.xy.map_date_width - 1) + "px;'></div><div class='dhx_v_border_description'></div></div>", e._els.dhx_cal_data[0].scrollTop = 0, e._els.dhx_cal_data[0].innerHTML = u;
      let g = e._els.dhx_cal_data[0].firstChild.childNodes, x = e._getNavDateElement();
      x && (x.innerHTML = e.templates[e._mode + "_date"](e._min_date, e._max_date, e._mode)), e._reset_rendered_events();
      for (let y = 0; y < g.length - 2; y++)
        e._rendered[y] = g[y];
    }
    e.render_data = function(l, u) {
      if (this._mode != "map")
        return _.apply(this, arguments);
      {
        n();
        let g = e.get_visible_events();
        i && (i.clearEventMarkers(), g.forEach((x) => i == null ? void 0 : i.addEventMarker(x)));
      }
    }, e.map_view = function(l) {
      e._els.dhx_cal_data[0].style.width = e.xy.map_date_width + e.xy.map_description_width + 1 + "px", e._min_date = e.config.map_start || e._currentDate(), e._max_date = e.config.map_end || e.date.add(e._currentDate(), 1, "year"), e._table_view = !0, function(y) {
        if (y) {
          const h = e.locale.labels;
          e._els.dhx_cal_header[0].innerHTML = "<div class='dhx_map_head' style='width: " + (e.xy.map_date_width + e.xy.map_description_width + 2) + "px;' ><div class='headline_date' style='width: " + e.xy.map_date_width + "px;'>" + h.date + "</div><div class='headline_description' style='width: " + e.xy.map_description_width + "px;'>" + h.description + "</div></div>", e._table_view = !0, e.set_sizes();
        }
      }(l);
      let u = document.getElementById("mapContainer");
      var g, x;
      (function(y) {
        let h = document.getElementById(y);
        if (h) {
          const v = e.$container.querySelector(".dhx_cal_navline").offsetHeight;
          let c = e.$container.querySelector(".dhx_cal_data").offsetHeight + e.$container.querySelector(".dhx_cal_header").offsetHeight;
          c < 0 && (c = 0);
          let p = e._x - e.xy.map_date_width - e.xy.map_description_width - 1;
          p < 0 && (p = 0), h.style.height = c + "px", h.style.width = p + "px", h.style.position = "absolute", h.style.top = v + "px", e.config.rtl ? h.style.marginRight = e.xy.map_date_width + e.xy.map_description_width + 1 + "px" : h.style.marginLeft = e.xy.map_date_width + e.xy.map_description_width + 1 + "px", h.style.marginTop = e.xy.nav_height + 2 + "px";
        }
      })("mapContainer"), l && u ? (s.style.display = "block", n(), e.config.map_view_provider == e.ext.mapView.currentAdapter ? (i == null || i.destroy(u), o(e), i == null || i.initialize(u, e.config.map_settings)) : (i == null || i.destroy(u), o(e), i == null || i.initialize(u, e.config.map_settings), e.ext.mapView.currentAdapter = e.config.map_view_provider), i && (g = e.config.map_settings, x = i, g.resolve_user_location ? navigator.geolocation && navigator.geolocation.getCurrentPosition(function(y) {
        x.setView(y.coords.latitude, y.coords.longitude, g.zoom_after_resolve || g.initial_zoom);
      }) : x.setView(g.initial_position.lat, g.initial_position.lng, g.initial_zoom))) : (s.style.display = "none", e._els.dhx_cal_data[0].style.width = "100%", i && u && (i.destroy(u), i = null, e.ext.mapView.currentAdapter = e.config.map_view_provider), t.forEach((y) => e.detachEvent(y)), t = []);
    }, e.attachEvent("onLocationError", function(l) {
      return alert("Location can't be found"), google.maps.LatLng(51.47784, -1492e-6);
    });
    let d = async function(l) {
      if (i) {
        const u = await i.resolveAddress(l.event_location);
        u.lat && u.lng ? (l.lat = +u.lat, l.lng = +u.lng) : (e.callEvent("onLocationError", [l.id]), l.lng = e.config.map_settings.error_position.lng, l.lat = e.config.map_settings.error_position.lat), e._latLngUpdate = !0, e.callEvent("onEventChanged", [l.id, l]);
      }
    };
    e._event_resolve_delay = 1500, e.attachEvent("onEventLoading", function(l) {
      return l.lat && l.lng && (l.lat = +l.lat, l.lng = +l.lng), e.config.map_settings.resolve_event_location && l.event_location && !l.lat && !l.lng && (e._event_resolve_delay += 1500, function(u, g, x, y) {
        setTimeout(function() {
          if (e.$destroyed)
            return !0;
          let h = u.apply(g, x);
          return u = g = x = null, h;
        }, y || 1);
      }(d, this, [l], e._event_resolve_delay)), !0;
    });
  });
}, minical: function(e) {
  const i = e._createDomEventScope();
  e.config.minicalendar = { mark_events: !0 }, e._synced_minicalendars = [], e.renderCalendar = function(t, a, o) {
    var r = null, s = t.date || e._currentDate();
    if (typeof s == "string" && (s = this.templates.api_date(s)), a)
      r = this._render_calendar(a.parentNode, s, t, a), e.unmarkCalendar(r);
    else {
      var _ = t.container, n = t.position;
      if (typeof _ == "string" && (_ = document.getElementById(_)), typeof n == "string" && (n = document.getElementById(n)), n && n.left === void 0 && n.right === void 0) {
        var d = e.$domHelpers.getOffset(n);
        n = { top: d.top + n.offsetHeight, left: d.left };
      }
      _ || (_ = e._get_def_cont(n)), (r = this._render_calendar(_, s, t)).$_eventAttached || (r.$_eventAttached = !0, i.attach(r, "click", (function(p) {
        var m = p.target || p.srcElement, b = e.$domHelpers;
        if (b.closest(m, ".dhx_month_head") && !b.closest(m, ".dhx_after") && !b.closest(m, ".dhx_before")) {
          var D = b.closest(m, "[data-cell-date]").getAttribute("data-cell-date"), k = e.templates.parse_date(D);
          e.unmarkCalendar(this), e.markCalendar(this, k, "dhx_calendar_click"), this._last_date = k, this.conf.events && this.conf.events.onDateClick && this.conf.events.onDateClick.call(this, k, p), this.conf.handler && this.conf.handler.call(e, k, this);
        }
      }).bind(r)), i.attach(r, "mouseover", (function(p) {
        const m = p.target;
        if (m.classList.contains("dhx_cal_month_cell")) {
          var b = m.getAttribute("data-cell-date"), D = e.templates.parse_date(b);
          this.conf.events && this.conf.events.onDateMouseOver && this.conf.events.onDateMouseOver.call(this, D, p);
        }
      }).bind(r)));
    }
    if (e.config.minicalendar.mark_events)
      for (var l = e.date.month_start(s), u = e.date.add(l, 1, "month"), g = this.getEvents(l, u), x = this["filter_" + this._mode], y = {}, h = 0; h < g.length; h++) {
        var v = g[h];
        if (!x || x(v.id, v)) {
          var c = v.start_date;
          for (c.valueOf() < l.valueOf() && (c = l), c = e.date.date_part(new Date(c.valueOf())); c < v.end_date && (y[+c] || (y[+c] = !0, this.markCalendar(r, c, "dhx_year_event")), !((c = this.date.add(c, 1, "day")).valueOf() >= u.valueOf())); )
            ;
        }
      }
    return this._markCalendarCurrentDate(r), r.conf = t, t.sync && !o && this._synced_minicalendars.push(r), r.conf._on_xle_handler || (r.conf._on_xle_handler = e.attachEvent("onXLE", function() {
      e.updateCalendar(r, r.conf.date);
    })), this.config.wai_aria_attributes && this.config.wai_aria_application_role && r.setAttribute("role", "application"), r;
  }, e._get_def_cont = function(t) {
    return this._def_count || (this._def_count = document.createElement("div"), this._def_count.className = "dhx_minical_popup", e.event(this._def_count, "click", function(a) {
      a.cancelBubble = !0;
    }), document.body.appendChild(this._def_count)), t.left && (this._def_count.style.left = t.left + "px"), t.right && (this._def_count.style.right = t.right + "px"), t.top && (this._def_count.style.top = t.top + "px"), t.bottom && (this._def_count.style.bottom = t.bottom + "px"), this._def_count._created = /* @__PURE__ */ new Date(), this._def_count;
  }, e._locateCalendar = function(t, a) {
    if (typeof a == "string" && (a = e.templates.api_date(a)), +a > +t._max_date || +a < +t._min_date)
      return null;
    for (var o = t.querySelector(".dhx_year_body").childNodes[0], r = 0, s = new Date(t._min_date); +this.date.add(s, 1, "week") <= +a; )
      s = this.date.add(s, 1, "week"), r++;
    var _ = e.config.start_on_monday, n = (a.getDay() || (_ ? 7 : 0)) - (_ ? 1 : 0);
    const d = o.querySelector(`.dhx_cal_month_row:nth-child(${r + 1}) .dhx_cal_month_cell:nth-child(${n + 1})`);
    return d ? d.firstChild : null;
  }, e.markCalendar = function(t, a, o) {
    var r = this._locateCalendar(t, a);
    r && (r.className += " " + o);
  }, e.unmarkCalendar = function(t, a, o) {
    if (o = o || "dhx_calendar_click", a = a || t._last_date) {
      var r = this._locateCalendar(t, a);
      r && (r.className = (r.className || "").replace(RegExp(o, "g")));
    }
  }, e._week_template = function(t) {
    for (var a = t || 250, o = 0, r = document.createElement("div"), s = this.date.week_start(e._currentDate()), _ = 0; _ < 7; _++)
      this._cols[_] = Math.floor(a / (7 - _)), this._render_x_header(_, o, s, r), s = this.date.add(s, 1, "day"), a -= this._cols[_], o += this._cols[_];
    return r.lastChild.className += " dhx_scale_bar_last", r;
  }, e.updateCalendar = function(t, a) {
    if (t.conf.date && t.conf.events && t.conf.events.onBeforeMonthChange && t.conf.events.onBeforeMonthChange.call(t, t.conf.date, a, t) === !1)
      return;
    const o = t.conf.date;
    t.conf.date = a, this.renderCalendar(t.conf, t, !0), t.conf.events && t.conf.events.onMonthChange && t.conf.events.onMonthChange.call(t, o, a);
  }, e._mini_cal_arrows = ["&nbsp;", "&nbsp;"], e._render_calendar = function(t, a, o, r) {
    var s = e.templates, _ = this._cols;
    this._cols = [];
    var n = this._mode;
    this._mode = "calendar";
    var d = this._colsS;
    this._colsS = { height: 0 };
    var l = new Date(this._min_date), u = new Date(this._max_date), g = new Date(e._date), x = s.month_day, y = this._ignores_detected;
    this._ignores_detected = 0, s.month_day = s.calendar_date, a = this.date.month_start(a);
    var h, v = this._week_template(t.offsetWidth - 1 - this.config.minicalendar.padding);
    r ? h = r : ((h = document.createElement("div")).className = "dhx_cal_container dhx_mini_calendar", this.config.rtl && (h.className += " dhx_cal_container_rtl")), h.setAttribute("date", this._helpers.formatDate(a)), h.innerHTML = "<div class='dhx_year_month'></div><div class='dhx_year_grid" + (e.config.rtl ? " dhx_grid_rtl'>" : "'>") + "<div class='dhx_year_week'>" + (v ? v.innerHTML : "") + "</div><div class='dhx_year_body'></div></div>";
    var c = h.querySelector(".dhx_year_month"), p = h.querySelector(".dhx_year_week"), m = h.querySelector(".dhx_year_body");
    if (c.innerHTML = this.templates.calendar_month(a), o.navigation)
      for (var b = function(O, z) {
        var P = e.date.add(O._date, z, "month");
        e.updateCalendar(O, P), e._date.getMonth() == O._date.getMonth() && e._date.getFullYear() == O._date.getFullYear() && e._markCalendarCurrentDate(O);
      }, D = ["dhx_cal_prev_button", "dhx_cal_next_button"], k = ["left:1px;top:4px;position:absolute;", "left:auto; right:1px;top:4px;position:absolute;"], S = [-1, 1], f = function(O) {
        return function() {
          if (o.sync)
            for (var z = e._synced_minicalendars, P = 0; P < z.length; P++)
              b(z[P], O);
          else
            e.config.rtl && (O = -O), b(h, O);
        };
      }, w = [e.locale.labels.prev, e.locale.labels.next], E = 0; E < 2; E++) {
        var M = document.createElement("div");
        M.className = D[E], e._waiAria.headerButtonsAttributes(M, w[E]), M.style.cssText = k[E], M.innerHTML = this._mini_cal_arrows[E], c.appendChild(M), i.attach(M, "click", f(S[E]));
      }
    h._date = new Date(a), h.week_start = (a.getDay() - (this.config.start_on_monday ? 1 : 0) + 7) % 7;
    var N = h._min_date = this.date.week_start(a);
    h._max_date = this.date.add(h._min_date, 6, "week"), this._reset_month_scale(m, a, N, 6), r || t.appendChild(h), p.style.height = p.childNodes[0].offsetHeight - 1 + "px";
    var T = e.uid();
    e._waiAria.minicalHeader(c, T), e._waiAria.minicalGrid(h.querySelector(".dhx_year_grid"), T), e._waiAria.minicalRow(p);
    for (var C = p.querySelectorAll(".dhx_scale_bar"), A = 0; A < C.length; A++)
      e._waiAria.minicalHeadCell(C[A]);
    var H = m.querySelectorAll(".dhx_cal_month_cell"), $ = new Date(N);
    for (A = 0; A < H.length; A++)
      e._waiAria.minicalDayCell(H[A], new Date($)), $ = e.date.add($, 1, "day");
    return e._waiAria.minicalHeader(c, T), this._cols = _, this._mode = n, this._colsS = d, this._min_date = l, this._max_date = u, e._date = g, s.month_day = x, this._ignores_detected = y, h;
  }, e.destroyCalendar = function(t, a) {
    !t && this._def_count && this._def_count.firstChild && (a || (/* @__PURE__ */ new Date()).valueOf() - this._def_count._created.valueOf() > 500) && (t = this._def_count.firstChild), t && (i.detachAll(), t.innerHTML = "", t.parentNode && t.parentNode.removeChild(t), this._def_count && (this._def_count.style.top = "-1000px"), t.conf && t.conf._on_xle_handler && e.detachEvent(t.conf._on_xle_handler));
  }, e.isCalendarVisible = function() {
    return !!(this._def_count && parseInt(this._def_count.style.top, 10) > 0) && this._def_count;
  }, e.attachEvent("onTemplatesReady", function() {
    e.event(document.body, "click", function() {
      e.destroyCalendar();
    });
  }, { once: !0 }), e.form_blocks.calendar_time = { render: function(t) {
    var a = "<span class='dhx_minical_input_wrapper'><input class='dhx_readonly dhx_minical_input' type='text' readonly='true'></span>", o = e.config, r = this.date.date_part(e._currentDate()), s = 1440, _ = 0;
    o.limit_time_select && (_ = 60 * o.first_hour, s = 60 * o.last_hour + 1), r.setHours(_ / 60), t._time_values = [], a += " <select class='dhx_lightbox_time_select'>";
    for (var n = _; n < s; n += 1 * this.config.time_step)
      a += "<option value='" + n + "'>" + this.templates.time_picker(r) + "</option>", t._time_values.push(n), r = this.date.add(r, this.config.time_step, "minute");
    return "<div class='dhx_section_time dhx_lightbox_minical'>" + (a += "</select>") + "<span class='dhx_lightbox_minical_spacer'> &nbsp;&ndash;&nbsp; </span>" + a + "</div>";
  }, set_value: function(t, a, o, r) {
    var s, _, n = t.getElementsByTagName("input"), d = t.getElementsByTagName("select"), l = function(c, p, m) {
      e.event(c, "click", function() {
        e.destroyCalendar(null, !0), e.renderCalendar({ position: c, date: new Date(this._date), navigation: !0, handler: function(b) {
          c.value = e.templates.calendar_time(b), c._date = new Date(b), e.destroyCalendar(), e.config.event_duration && e.config.auto_end_date && m === 0 && y();
        } });
      });
    };
    if (e.config.full_day) {
      if (!t._full_day) {
        var u = "<label class='dhx_fullday'><input type='checkbox' name='full_day' value='true'> " + e.locale.labels.full_day + "&nbsp;</label></input>";
        e.config.wide_form || (u = t.previousSibling.innerHTML + u), t.previousSibling.innerHTML = u, t._full_day = !0;
      }
      var g = t.previousSibling.getElementsByTagName("input")[0], x = e.date.time_part(o.start_date) === 0 && e.date.time_part(o.end_date) === 0;
      g.checked = x, d[0].disabled = g.checked, d[1].disabled = g.checked, g.$_eventAttached || (g.$_eventAttached = !0, e.event(g, "click", function() {
        if (g.checked === !0) {
          var c = {};
          e.form_blocks.calendar_time.get_value(t, c), s = e.date.date_part(c.start_date), (+(_ = e.date.date_part(c.end_date)) == +s || +_ >= +s && (o.end_date.getHours() !== 0 || o.end_date.getMinutes() !== 0)) && (_ = e.date.add(_, 1, "day"));
        } else
          s = null, _ = null;
        var p = s || o.start_date, m = _ || o.end_date;
        h(n[0], p), h(n[1], m), d[0].value = 60 * p.getHours() + p.getMinutes(), d[1].value = 60 * m.getHours() + m.getMinutes(), d[0].disabled = g.checked, d[1].disabled = g.checked;
      }));
    }
    if (e.config.event_duration && e.config.auto_end_date) {
      var y = function() {
        e.config.auto_end_date && e.config.event_duration && (s = e.date.add(n[0]._date, d[0].value, "minute"), _ = new Date(s.getTime() + 60 * e.config.event_duration * 1e3), n[1].value = e.templates.calendar_time(_), n[1]._date = e.date.date_part(new Date(_)), d[1].value = 60 * _.getHours() + _.getMinutes());
      };
      d[0].$_eventAttached || d[0].addEventListener("change", y);
    }
    function h(c, p, m) {
      l(c, p, m), c.value = e.templates.calendar_time(p), c._date = e.date.date_part(new Date(p));
    }
    function v(c) {
      for (var p = r._time_values, m = 60 * c.getHours() + c.getMinutes(), b = m, D = !1, k = 0; k < p.length; k++) {
        var S = p[k];
        if (S === m) {
          D = !0;
          break;
        }
        S < m && (b = S);
      }
      return D || b ? D ? m : b : -1;
    }
    h(n[0], o.start_date, 0), h(n[1], o.end_date, 1), l = function() {
    }, d[0].value = v(o.start_date), d[1].value = v(o.end_date);
  }, get_value: function(t, a) {
    var o = t.getElementsByTagName("input"), r = t.getElementsByTagName("select");
    return a.start_date = e.date.add(o[0]._date, r[0].value, "minute"), a.end_date = e.date.add(o[1]._date, r[1].value, "minute"), a.end_date <= a.start_date && (a.end_date = e.date.add(a.start_date, e.config.time_step, "minute")), { start_date: new Date(a.start_date), end_date: new Date(a.end_date) };
  }, focus: function(t) {
  } }, e.linkCalendar = function(t, a) {
    var o = function() {
      var r = e._date, s = new Date(r.valueOf());
      return a && (s = a(s)), s.setDate(1), e.updateCalendar(t, s), !0;
    };
    e.attachEvent("onViewChange", o), e.attachEvent("onXLE", o), e.attachEvent("onEventAdded", o), e.attachEvent("onEventChanged", o), e.attachEvent("onEventDeleted", o), o();
  }, e._markCalendarCurrentDate = function(t) {
    var a = e.getState(), o = a.min_date, r = a.max_date, s = a.mode, _ = e.date.month_start(new Date(t._date)), n = e.date.add(_, 1, "month");
    if (!({ month: !0, year: !0, agenda: !0, grid: !0 }[s] || o.valueOf() <= _.valueOf() && r.valueOf() >= n.valueOf()))
      for (var d = o; d.valueOf() < r.valueOf(); )
        _.valueOf() <= d.valueOf() && n > d && e.markCalendar(t, d, "dhx_calendar_click"), d = e.date.add(d, 1, "day");
  }, e.attachEvent("onEventCancel", function() {
    e.destroyCalendar(null, !0);
  }), e.attachEvent("onDestroy", function() {
    e.destroyCalendar();
  });
}, monthheight: function(e) {
  e.attachEvent("onTemplatesReady", function() {
    e.xy.scroll_width = 0;
    var i = e.render_view_data;
    e.render_view_data = function() {
      var a = this._els.dhx_cal_data[0];
      a.firstChild._h_fix = !0, i.apply(e, arguments);
      var o = parseInt(a.style.height);
      a.style.height = "1px", a.style.height = a.scrollHeight + "px", this._obj.style.height = this._obj.clientHeight + a.scrollHeight - o + "px";
    };
    var t = e._reset_month_scale;
    e._reset_month_scale = function(a, o, r, s) {
      var _ = { clientHeight: 100 };
      t.apply(e, [_, o, r, s]), a.innerHTML = _.innerHTML;
    };
  });
}, multisection: function(e) {
  e.config.multisection = !0, e.config.multisection_shift_all = !0, e.config.section_delimiter = ",", e.attachEvent("onSchedulerReady", function() {
    $t(e);
    var i = e._update_unit_section;
    e._update_unit_section = function(_) {
      return e._update_sections(_, i);
    };
    var t = e._update_timeline_section;
    e._update_timeline_section = function(_) {
      return e._update_sections(_, t);
    }, e.isMultisectionEvent = function(_) {
      return !(!_ || !this._get_multisection_view()) && this._get_event_sections(_).length > 1;
    }, e._get_event_sections = function(_) {
      var n = _[this._get_section_property()] || "";
      return this._parse_event_sections(n);
    }, e._parse_event_sections = function(_) {
      return _ instanceof Array ? _ : _.toString().split(e.config.section_delimiter);
    }, e._clear_copied_events(), e._split_events = function(_) {
      var n = [], d = this._get_multisection_view();
      if (d)
        for (var l = 0; l < _.length; l++)
          e._split_one_event(_[l], d, n);
      else
        n = _;
      return n;
    }, e._split_one_event = function(_, n, d) {
      const l = this._get_event_sections(_), u = this._get_section_property();
      if (l.length > 1)
        for (var g = 0; g < l.length; g++) {
          if (n.order[l[g]] === void 0)
            continue;
          const x = e._copy_event(_);
          x[u] = l[g], d.push(x);
        }
      else
        d.push(_);
    }, e._get_multisection_view = function() {
      return !!this.config.multisection && e._get_section_view();
    };
    var a = e.get_visible_events;
    e.get_visible_events = function(_) {
      this._clear_copied_events();
      var n = a.apply(this, arguments);
      if (this._get_multisection_view()) {
        n = this._split_events(n);
        for (var d = 0; d < n.length; d++)
          this.is_visible_events(n[d]) || (n.splice(d, 1), d--);
        this._register_copies_array(n);
      }
      return n;
    }, e._rendered_events = {};
    var o = e.render_view_data;
    e.render_view_data = function(_, n) {
      return this._get_multisection_view() && _ && (_ = this._split_events(_), this._restore_render_flags(_)), o.apply(this, [_, n]);
    }, e._update_sections = function(_, n) {
      var d = _.view, l = _.event, u = _.pos;
      if (e.isMultisectionEvent(l)) {
        if (e._drag_event._orig_section || (e._drag_event._orig_section = u.section), e._drag_event._orig_section != u.section) {
          var g = d.order[u.section] - d.order[e._drag_event._orig_section];
          if (g) {
            var x = this._get_event_sections(l), y = [], h = !0;
            if (e.config.multisection_shift_all)
              for (var v = 0; v < x.length; v++) {
                if ((c = e._shift_sections(d, x[v], g)) === null) {
                  y = x, h = !1;
                  break;
                }
                y[v] = c;
              }
            else
              for (v = 0; v < x.length; v++) {
                if (x[v] == u.section) {
                  y = x, h = !1;
                  break;
                }
                if (x[v] == e._drag_event._orig_section) {
                  var c;
                  if ((c = e._shift_sections(d, x[v], g)) === null) {
                    y = x, h = !1;
                    break;
                  }
                  y[v] = c;
                } else
                  y[v] = x[v];
              }
            h && (e._drag_event._orig_section = u.section), l[e._get_section_property()] = y.join(e.config.section_delimiter);
          }
        }
      } else
        n.apply(e, [_]);
    }, e._shift_sections = function(_, n, d) {
      for (var l = null, u = _.y_unit || _.options, g = 0; g < u.length; g++)
        if (u[g].key == n) {
          l = g;
          break;
        }
      var x = u[l + d];
      return x ? x.key : null;
    };
    var r = e._get_blocked_zones;
    e._get_blocked_zones = function(_, n, d, l, u) {
      if (n && this.config.multisection) {
        n = this._parse_event_sections(n);
        for (var g = [], x = 0; x < n.length; x++)
          g = g.concat(r.apply(this, [_, n[x], d, l, u]));
        return g;
      }
      return r.apply(this, arguments);
    };
    var s = e._check_sections_collision;
    e._check_sections_collision = function(_, n) {
      if (this.config.multisection && this._get_section_view()) {
        _ = this._split_events([_]), n = this._split_events([n]);
        for (var d = !1, l = 0, u = _.length; l < u && !d; l++)
          for (var g = 0, x = n.length; g < x; g++)
            if (s.apply(this, [_[l], n[g]])) {
              d = !0;
              break;
            }
        return d;
      }
      return s.apply(this, arguments);
    };
  });
}, multiselect: function(e) {
  e.form_blocks.multiselect = { render: function(i) {
    var t = "dhx_multi_select_control dhx_multi_select_" + i.name;
    i.vertical && (t += " dhx_multi_select_control_vertical");
    for (var a = "<div class='" + t + "' style='overflow: auto; height: " + i.height + "px; position: relative;' >", o = 0; o < i.options.length; o++)
      a += "<label><input type='checkbox' value='" + i.options[o].key + "'/>" + i.options[o].label + "</label>";
    return a += "</div>";
  }, set_value: function(i, t, a, o) {
    for (var r = i.getElementsByTagName("input"), s = 0; s < r.length; s++)
      r[s].checked = !1;
    function _(g) {
      for (var x = i.getElementsByTagName("input"), y = 0; y < x.length; y++)
        x[y].checked = !!g[x[y].value];
    }
    var n = {};
    if (a[o.map_to]) {
      var d = (a[o.map_to] + "").split(o.delimiter || e.config.section_delimiter || ",");
      for (s = 0; s < d.length; s++)
        n[d[s]] = !0;
      _(n);
    } else {
      if (e._new_event || !o.script_url)
        return;
      var l = document.createElement("div");
      l.className = "dhx_loading", l.style.cssText = "position: absolute; top: 40%; left: 40%;", i.appendChild(l);
      var u = [o.script_url, o.script_url.indexOf("?") == -1 ? "?" : "&", "dhx_crosslink_" + o.map_to + "=" + a.id + "&uid=" + e.uid()].join("");
      e.ajax.get(u, function(g) {
        var x = function(y) {
          try {
            for (var h = JSON.parse(y.xmlDoc.responseText), v = {}, c = 0; c < h.length; c++) {
              var p = h[c];
              v[p.value || p.key || p.id] = !0;
            }
            return v;
          } catch {
            return null;
          }
        }(g);
        x || (x = function(y, h) {
          for (var v = e.ajax.xpath("//data/item", y.xmlDoc), c = {}, p = 0; p < v.length; p++)
            c[v[p].getAttribute(h.map_to)] = !0;
          return c;
        }(g, o)), _(x), i.removeChild(l);
      });
    }
  }, get_value: function(i, t, a) {
    for (var o = [], r = i.getElementsByTagName("input"), s = 0; s < r.length; s++)
      r[s].checked && o.push(r[s].value);
    return o.join(a.delimiter || e.config.section_delimiter || ",");
  }, focus: function(i) {
  } };
}, multisource: function(e) {
  var i = e._load;
  e._load = function(t, a) {
    if (typeof (t = t || this._load_url) == "object")
      for (var o = function(s) {
        var _ = function() {
        };
        return _.prototype = s, _;
      }(this._loaded), r = 0; r < t.length; r++)
        this._loaded = new o(), i.call(this, t[r], a);
    else
      i.apply(this, arguments);
  };
}, mvc: function(e) {
  var i, t = { use_id: !1 };
  function a(s) {
    var _ = {};
    for (var n in s)
      n.indexOf("_") !== 0 && (_[n] = s[n]);
    return t.use_id || delete _.id, _;
  }
  function o(s) {
    s._not_render = !1, s._render_wait && s.render_view_data(), s._loading = !1, s.callEvent("onXLE", []);
  }
  function r(s) {
    return t.use_id ? s.id : s.cid;
  }
  e.backbone = function(s, _) {
    _ && (t = _), s.bind("change", function(l, u) {
      var g = r(l), x = e._events[g] = l.toJSON();
      x.id = g, e._init_event(x), clearTimeout(i), i = setTimeout(function() {
        if (e.$destroyed)
          return !0;
        e.updateView();
      }, 1);
    }), s.bind("remove", function(l, u) {
      var g = r(l);
      e._events[g] && e.deleteEvent(g);
    });
    var n = [];
    function d() {
      if (e.$destroyed)
        return !0;
      n.length && (e.parse(n, "json"), n = []);
    }
    s.bind("add", function(l, u) {
      var g = r(l);
      if (!e._events[g]) {
        var x = l.toJSON();
        x.id = g, e._init_event(x), n.push(x), n.length == 1 && setTimeout(d, 1);
      }
    }), s.bind("request", function(l) {
      var u;
      l instanceof Backbone.Collection && ((u = e)._loading = !0, u._not_render = !0, u.callEvent("onXLS", []));
    }), s.bind("sync", function(l) {
      l instanceof Backbone.Collection && o(e);
    }), s.bind("error", function(l) {
      l instanceof Backbone.Collection && o(e);
    }), e.attachEvent("onEventCreated", function(l) {
      var u = new s.model(e.getEvent(l));
      return e._events[l] = u.toJSON(), e._events[l].id = l, !0;
    }), e.attachEvent("onEventAdded", function(l) {
      if (!s.get(l)) {
        var u = a(e.getEvent(l)), g = new s.model(u), x = r(g);
        x != l && this.changeEventId(l, x), s.add(g), s.trigger("scheduler:add", g);
      }
      return !0;
    }), e.attachEvent("onEventChanged", function(l) {
      var u = s.get(l), g = a(e.getEvent(l));
      return u.set(g), s.trigger("scheduler:change", u), !0;
    }), e.attachEvent("onEventDeleted", function(l) {
      var u = s.get(l);
      return u && (s.trigger("scheduler:remove", u), s.remove(l)), !0;
    });
  };
}, outerdrag: function(e) {
  e.attachEvent("onTemplatesReady", function() {
    var i, t = new dhtmlDragAndDropObject(), a = t.stopDrag;
    function o(r, s, _, n) {
      if (!e.checkEvent("onBeforeExternalDragIn") || e.callEvent("onBeforeExternalDragIn", [r, s, _, n, i])) {
        var d = e.attachEvent("onEventCreated", function(y) {
          e.callEvent("onExternalDragIn", [y, r, i]) || (this._drag_mode = this._drag_id = null, this.deleteEvent(y));
        }), l = e.getActionData(i), u = { start_date: new Date(l.date) };
        if (e.matrix && e.matrix[e._mode]) {
          var g = e.matrix[e._mode];
          u[g.y_property] = l.section;
          var x = e._locate_cell_timeline(i);
          u.start_date = g._trace_x[x.x], u.end_date = e.date.add(u.start_date, g.x_step, g.x_unit);
        }
        e._props && e._props[e._mode] && (u[e._props[e._mode].map_to] = l.section), e.addEventNow(u), e.detachEvent(d);
      }
    }
    t.stopDrag = function(r) {
      return i = r, a.apply(this, arguments);
    }, t.addDragLanding(e._els.dhx_cal_data[0], { _drag: function(r, s, _, n) {
      o(r, s, _, n);
    }, _dragIn: function(r, s) {
      return r;
    }, _dragOut: function(r) {
      return this;
    } }), dhtmlx.DragControl && dhtmlx.DragControl.addDrop(e._els.dhx_cal_data[0], { onDrop: function(r, s, _, n) {
      var d = dhtmlx.DragControl.getMaster(r);
      i = n, o(r, d, s, n.target || n.srcElement);
    }, onDragIn: function(r, s, _) {
      return s;
    } }, !0);
  });
}, pdf: function(e) {
  var i, t, a = new RegExp("<[^>]*>", "g"), o = new RegExp("<br[^>]*>", "g");
  function r(k) {
    return k.replace(o, `
`).replace(a, "");
  }
  function s(k, S) {
    k = parseFloat(k), S = parseFloat(S), isNaN(S) || (k -= S);
    var f = n(k);
    return k = k - f.width + f.cols * i, isNaN(k) ? "auto" : 100 * k / i;
  }
  function _(k, S, f) {
    k = parseFloat(k), S = parseFloat(S), !isNaN(S) && f && (k -= S);
    var w = n(k);
    return k = k - w.width + w.cols * i, isNaN(k) ? "auto" : 100 * k / (i - (isNaN(S) ? 0 : S));
  }
  function n(k) {
    for (var S = 0, f = e._els.dhx_cal_header[0].childNodes, w = f[1] ? f[1].childNodes : f[0].childNodes, E = 0; E < w.length; E++) {
      var M = w[E].style ? w[E] : w[E].parentNode, N = parseFloat(M.style.width);
      if (!(k > N))
        break;
      k -= N + 1, S += N + 1;
    }
    return { width: S, cols: E };
  }
  function d(k) {
    return k = parseFloat(k), isNaN(k) ? "auto" : 100 * k / t;
  }
  function l(k, S) {
    return (window.getComputedStyle ? window.getComputedStyle(k, null)[S] : k.currentStyle ? k.currentStyle[S] : null) || "";
  }
  function u(k, S) {
    for (var f = parseInt(k.style.left, 10), w = 0; w < e._cols.length; w++)
      if ((f -= e._cols[w]) < 0)
        return w;
    return S;
  }
  function g(k, S) {
    for (var f = parseInt(k.style.top, 10), w = 0; w < e._colsS.heights.length; w++)
      if (e._colsS.heights[w] > f)
        return w;
    return S;
  }
  function x(k) {
    return k ? "<" + k + ">" : "";
  }
  function y(k) {
    return k ? "</" + k + ">" : "";
  }
  function h(k, S, f, w) {
    var E = "<" + k + " profile='" + S + "'";
    return f && (E += " header='" + f + "'"), w && (E += " footer='" + w + "'"), E += ">";
  }
  function v() {
    var k = "", S = e._mode;
    if (e.matrix && e.matrix[e._mode] && (S = e.matrix[e._mode].render == "cell" ? "matrix" : "timeline"), k += "<scale mode='" + S + "' today='" + e._els.dhx_cal_date[0].innerHTML + "'>", e._mode == "week_agenda")
      for (var f = e._els.dhx_cal_data[0].getElementsByTagName("DIV"), w = 0; w < f.length; w++)
        f[w].className == "dhx_wa_scale_bar" && (k += "<column>" + r(f[w].innerHTML) + "</column>");
    else if (e._mode == "agenda" || e._mode == "map")
      k += "<column>" + r((f = e._els.dhx_cal_header[0].childNodes[0].childNodes)[0].innerHTML) + "</column><column>" + r(f[1].innerHTML) + "</column>";
    else if (e._mode == "year")
      for (f = e._els.dhx_cal_data[0].childNodes, w = 0; w < f.length; w++)
        k += "<month label='" + r(f[w].querySelector(".dhx_year_month").innerHTML) + "'>", k += p(f[w].querySelector(".dhx_year_week").childNodes), k += c(f[w].querySelector(".dhx_year_body")), k += "</month>";
    else {
      k += "<x>", k += p(f = e._els.dhx_cal_header[0].childNodes), k += "</x>";
      var E = e._els.dhx_cal_data[0];
      if (e.matrix && e.matrix[e._mode]) {
        for (k += "<y>", w = 0; w < E.firstChild.rows.length; w++)
          k += "<row><![CDATA[" + r(E.firstChild.rows[w].cells[0].innerHTML) + "]]></row>";
        k += "</y>", t = E.firstChild.rows[0].cells[0].offsetHeight;
      } else if (E.firstChild.tagName == "TABLE")
        k += c(E);
      else {
        for (E = E.childNodes[E.childNodes.length - 1]; E.className.indexOf("dhx_scale_holder") == -1; )
          E = E.previousSibling;
        for (E = E.childNodes, k += "<y>", w = 0; w < E.length; w++)
          k += `
<row><![CDATA[` + r(E[w].innerHTML) + "]]></row>";
        k += "</y>", t = E[0].offsetHeight;
      }
    }
    return k += "</scale>";
  }
  function c(k) {
    for (var S = "", f = k.querySelectorAll("tr"), w = 0; w < f.length; w++) {
      for (var E = [], M = f[w].querySelectorAll("td"), N = 0; N < M.length; N++)
        E.push(M[N].querySelector(".dhx_month_head").innerHTML);
      S += `
<row height='` + M[0].offsetHeight + "'><![CDATA[" + r(E.join("|")) + "]]></row>", t = M[0].offsetHeight;
    }
    return S;
  }
  function p(k) {
    var S, f = "";
    e.matrix && e.matrix[e._mode] && (e.matrix[e._mode].second_scale && (S = k[1].childNodes), k = k[0].childNodes);
    for (var w = 0; w < k.length; w++)
      f += `
<column><![CDATA[` + r(k[w].innerHTML) + "]]></column>";
    if (i = k[0].offsetWidth, S) {
      var E = 0, M = k[0].offsetWidth, N = 1;
      for (w = 0; w < S.length; w++)
        f += `
<column second_scale='` + N + "'><![CDATA[" + r(S[w].innerHTML) + "]]></column>", (E += S[w].offsetWidth) >= M && (M += k[N] ? k[N].offsetWidth : 0, N++), i = S[0].offsetWidth;
    }
    return f;
  }
  function m(k) {
    var S = "", f = e._rendered, w = e.matrix && e.matrix[e._mode];
    if (e._mode == "agenda" || e._mode == "map")
      for (var E = 0; E < f.length; E++)
        S += "<event><head><![CDATA[" + r(f[E].childNodes[0].innerHTML) + "]]></head><body><![CDATA[" + r(f[E].childNodes[2].innerHTML) + "]]></body></event>";
    else if (e._mode == "week_agenda")
      for (E = 0; E < f.length; E++)
        S += "<event day='" + f[E].parentNode.getAttribute("day") + "'><body>" + r(f[E].innerHTML) + "</body></event>";
    else if (e._mode == "year")
      for (f = e.get_visible_events(), E = 0; E < f.length; E++) {
        var M = f[E].start_date;
        for (M.valueOf() < e._min_date.valueOf() && (M = e._min_date); M < f[E].end_date; ) {
          var N = M.getMonth() + 12 * (M.getFullYear() - e._min_date.getFullYear()) - e.week_starts._month, T = e.week_starts[N] + M.getDate() - 1, C = k ? l(e._get_year_cell(M), "color") : "", A = k ? l(e._get_year_cell(M), "backgroundColor") : "";
          if (S += "<event day='" + T % 7 + "' week='" + Math.floor(T / 7) + "' month='" + N + "' backgroundColor='" + A + "' color='" + C + "'></event>", (M = e.date.add(M, 1, "day")).valueOf() >= e._max_date.valueOf())
            break;
        }
      }
    else if (w && w.render == "cell")
      for (f = e._els.dhx_cal_data[0].getElementsByTagName("TD"), E = 0; E < f.length; E++)
        C = k ? l(f[E], "color") : "", S += `
<event><body backgroundColor='` + (A = k ? l(f[E], "backgroundColor") : "") + "' color='" + C + "'><![CDATA[" + r(f[E].innerHTML) + "]]></body></event>";
    else
      for (E = 0; E < f.length; E++) {
        var H, $;
        if (e.matrix && e.matrix[e._mode])
          H = s(f[E].style.left), $ = s(f[E].offsetWidth) - 1;
        else {
          var O = e.config.use_select_menu_space ? 0 : 26;
          H = _(f[E].style.left, O, !0), $ = _(f[E].style.width, O) - 1;
        }
        if (!isNaN(1 * $)) {
          var z = d(f[E].style.top), P = d(f[E].style.height), q = f[E].className.split(" ")[0].replace("dhx_cal_", "");
          if (q !== "dhx_tooltip_line") {
            var V = e.getEvent(f[E].getAttribute(e.config.event_attribute));
            if (V) {
              T = V._sday;
              var F = V._sweek, B = V._length || 0;
              if (e._mode == "month")
                P = parseInt(f[E].offsetHeight, 10), z = parseInt(f[E].style.top, 10) - e.xy.month_head_height, T = u(f[E], T), F = g(f[E], F);
              else if (e.matrix && e.matrix[e._mode]) {
                T = 0, F = f[E].parentNode.parentNode.parentNode.rowIndex;
                var U = t;
                t = f[E].parentNode.offsetHeight, z = d(f[E].style.top), z -= 0.2 * z, t = U;
              } else {
                if (f[E].parentNode == e._els.dhx_cal_data[0])
                  continue;
                var W = e._els.dhx_cal_data[0].childNodes[0], re = parseFloat(W.className.indexOf("dhx_scale_holder") != -1 ? W.style.left : 0);
                H += s(f[E].parentNode.style.left, re);
              }
              S += `
<event week='` + F + "' day='" + T + "' type='" + q + "' x='" + H + "' y='" + z + "' width='" + $ + "' height='" + P + "' len='" + B + "'>", q == "event" ? (S += "<header><![CDATA[" + r(f[E].childNodes[1].innerHTML) + "]]></header>", C = k ? l(f[E].childNodes[2], "color") : "", S += "<body backgroundColor='" + (A = k ? l(f[E].childNodes[2], "backgroundColor") : "") + "' color='" + C + "'><![CDATA[" + r(f[E].childNodes[2].innerHTML) + "]]></body>") : (C = k ? l(f[E], "color") : "", S += "<body backgroundColor='" + (A = k ? l(f[E], "backgroundColor") : "") + "' color='" + C + "'><![CDATA[" + r(f[E].innerHTML) + "]]></body>"), S += "</event>";
            }
          }
        }
      }
    return S;
  }
  function b(k, S, f, w, E, M) {
    var N = !1;
    w == "fullcolor" && (N = !0, w = "color"), w = w || "color";
    var T = "";
    if (k) {
      var C = e._date, A = e._mode;
      S = e.date[f + "_start"](S), S = e.date["get_" + f + "_end"] ? e.date["get_" + f + "_end"](S) : e.date.add(S, 1, f), T = h("pages", w, E, M);
      for (var H = new Date(k); +H < +S; H = this.date.add(H, 1, f))
        this.setCurrentView(H, f), T += x("page") + v().replace("–", "-") + m(N) + y("page");
      T += y("pages"), this.setCurrentView(C, A);
    } else
      T = h("data", w, E, M) + v().replace("–", "-") + m(N) + y("data");
    return T;
  }
  function D(k, S, f, w, E, M, N) {
    (function(T, C) {
      var A = e.uid(), H = document.createElement("div");
      H.style.display = "none", document.body.appendChild(H), H.innerHTML = '<form id="' + A + '" method="post" target="_blank" action="' + C + '" accept-charset="utf-8" enctype="application/x-www-form-urlencoded"><input type="hidden" name="mycoolxmlbody"/> </form>', document.getElementById(A).firstChild.value = encodeURIComponent(T), document.getElementById(A).submit(), H.parentNode.removeChild(H);
    })(typeof E == "object" ? function(T) {
      for (var C = "<data>", A = 0; A < T.length; A++)
        C += T[A].source.getPDFData(T[A].start, T[A].end, T[A].view, T[A].mode, T[A].header, T[A].footer);
      return C += "</data>", C;
    }(E) : b.apply(this, [k, S, f, E, M, N]), w);
  }
  e.getPDFData = b, e.toPDF = function(k, S, f, w) {
    return D.apply(this, [null, null, null, k, S, f, w]);
  }, e.toPDFRange = function(k, S, f, w, E, M, N) {
    return typeof k == "string" && (k = e.templates.api_date(k), S = e.templates.api_date(S)), D.apply(this, arguments);
  };
}, quick_info: function(e) {
  e.config.icons_select = ["icon_form", "icon_delete"], e.config.details_on_create = !0, e.config.show_quick_info = !0, e.xy.menu_width = 0;
  let i = null;
  function t(o) {
    const r = o.getBoundingClientRect(), s = e.$container.getBoundingClientRect().bottom - r.bottom;
    s < 0 && (o.style.top = `${parseFloat(o.style.top) + s}px`);
  }
  function a(o) {
    let r = 0, s = 0, _ = o;
    for (; _ && _ != e._obj; )
      r += _.offsetLeft, s += _.offsetTop - _.scrollTop, _ = _.offsetParent;
    return _ ? { left: r, top: s, dx: r + o.offsetWidth / 2 > e._x / 2 ? 1 : 0, dy: s + o.offsetHeight / 2 > e._y / 2 ? 1 : 0, width: o.offsetWidth, height: o.offsetHeight } : 0;
  }
  e.attachEvent("onSchedulerReady", function() {
    const o = e.$container;
    o._$quickInfoHandler || (o._$quickInfoHandler = !0, e.event(o, "mousedown", function(r) {
      const s = r.target.closest(`[${e.config.event_attribute}]`);
      s && (i = { id: s.getAttribute(e.config.event_attribute), position: a(s) });
    }), e.attachEvent("onDestroy", () => {
      delete o._$quickInfoHandler;
    }));
  }), e.attachEvent("onClick", function(o) {
    if (e.config.show_quick_info)
      return e.showQuickInfo(o), !0;
  }), function() {
    for (var o = ["onEmptyClick", "onViewChange", "onLightbox", "onBeforeEventDelete", "onBeforeDrag"], r = function() {
      return e.hideQuickInfo(!0), !0;
    }, s = 0; s < o.length; s++)
      e.attachEvent(o[s], r);
  }(), e.templates.quick_info_title = function(o, r, s) {
    return s.text.substr(0, 50);
  }, e.templates.quick_info_content = function(o, r, s) {
    return s.details || "";
  }, e.templates.quick_info_date = function(o, r, s) {
    return e.isOneDayEvent(s) && e.config.rtl ? e.templates.day_date(o, r, s) + " " + e.templates.event_header(r, o, s) : e.isOneDayEvent(s) ? e.templates.day_date(o, r, s) + " " + e.templates.event_header(o, r, s) : e.config.rtl ? e.templates.week_date(r, o, s) : e.templates.week_date(o, r, s);
  }, e.showQuickInfo = function(o) {
    if (o == this._quick_info_box_id || (this.hideQuickInfo(!0), this.callEvent("onBeforeQuickInfo", [o]) === !1))
      return;
    let r;
    r = i && i.id == o ? i.position : this._get_event_counter_part(o), r && (this._quick_info_box = this._init_quick_info(r), this._fill_quick_data(o), this._show_quick_info(r), this.callEvent("onQuickInfo", [o]));
  }, function() {
    function o(r) {
      r = r || "";
      var s, _ = parseFloat(r), n = r.match(/m?s/);
      switch (n && (n = n[0]), n) {
        case "s":
          s = 1e3 * _;
          break;
        case "ms":
          s = _;
          break;
        default:
          s = 0;
      }
      return s;
    }
    e.hideQuickInfo = function(r) {
      var s = this._quick_info_box, _ = this._quick_info_box_id;
      if (this._quick_info_box_id = 0, s && s.parentNode) {
        var n = s.offsetWidth;
        if (e.config.quick_info_detached)
          return this.callEvent("onAfterQuickInfo", [_]), s.parentNode.removeChild(s);
        if (s.style.right == "auto" ? s.style.left = -n + "px" : s.style.right = -n + "px", r)
          s.parentNode.removeChild(s);
        else {
          var d;
          window.getComputedStyle ? d = window.getComputedStyle(s, null) : s.currentStyle && (d = s.currentStyle);
          var l = o(d["transition-delay"]) + o(d["transition-duration"]);
          setTimeout(function() {
            s.parentNode && s.parentNode.removeChild(s);
          }, l);
        }
        this.callEvent("onAfterQuickInfo", [_]);
      }
    };
  }(), e.event(window, "keydown", function(o) {
    o.keyCode == 27 && e.hideQuickInfo();
  }), e._show_quick_info = function(o) {
    var r = e._quick_info_box;
    e._obj.appendChild(r);
    var s = r.offsetWidth, _ = r.offsetHeight;
    if (e.config.quick_info_detached) {
      var n = o.left - o.dx * (s - o.width);
      e.getView() && e.getView()._x_scroll && (e.config.rtl ? n += e.getView()._x_scroll : n -= e.getView()._x_scroll), n + s > window.innerWidth && (n = window.innerWidth - s), n = Math.max(0, n), r.style.left = n + "px", r.style.top = o.top - (o.dy ? _ : -o.height) + "px";
    } else {
      const d = e.$container.querySelector(".dhx_cal_data").offsetTop;
      r.style.top = d + 20 + "px", o.dx == 1 ? (r.style.right = "auto", r.style.left = -s + "px", setTimeout(function() {
        r.style.left = "-10px";
      }, 1)) : (r.style.left = "auto", r.style.right = -s + "px", setTimeout(function() {
        r.style.right = "-10px";
      }, 1)), r.className = r.className.replace(" dhx_qi_left", "").replace(" dhx_qi_right", "") + " dhx_qi_" + (o.dx == 1 ? "left" : "right");
    }
    r.ontransitionend = () => {
      t(r), r.ontransitionend = null;
    }, setTimeout(() => {
      t(r);
    }, 1);
  }, e.attachEvent("onTemplatesReady", function() {
    if (e.hideQuickInfo(), this._quick_info_box) {
      var o = this._quick_info_box;
      o.parentNode && o.parentNode.removeChild(o), this._quick_info_box = null;
    }
  }), e._quick_info_onscroll_handler = function(o) {
    e.hideQuickInfo();
  }, e._init_quick_info = function() {
    let o = this._quick_info_box = document.createElement("div");
    this._waiAria.quickInfoAttr(o), o.className = "dhx_cal_quick_info", e.$testmode && (o.className += " dhx_no_animate"), e.config.rtl && (o.className += " dhx_quick_info_rtl");
    let r = `
	<div class="dhx_cal_qi_tcontrols">
		<a class="dhx_cal_qi_close_btn scheduler_icon close"></a>
	</div>
	<div class="dhx_cal_qi_title" ${this._waiAria.quickInfoHeaderAttrString()}>
			
			<div class="dhx_cal_qi_tcontent"></div>
			<div class="dhx_cal_qi_tdate"></div>
		</div>
		<div class="dhx_cal_qi_content"></div>`;
    r += '<div class="dhx_cal_qi_controls">';
    let s = e.config.icons_select;
    for (let _ = 0; _ < s.length; _++)
      r += `<div ${this._waiAria.quickInfoButtonAttrString(this.locale.labels[s[_]])} class="dhx_qi_big_icon ${s[_]}" title="${e.locale.labels[s[_]]}">
			<div class='dhx_menu_icon ${s[_]}'></div><div>${e.locale.labels[s[_]]}</div></div>`;
    return r += "</div>", o.innerHTML = r, e.event(o, "click", function(_) {
      e._qi_button_click(_.target || _.srcElement);
    }), e.config.quick_info_detached && (e._detachDomEvent(e._els.dhx_cal_data[0], "scroll", e._quick_info_onscroll_handler), e.event(e._els.dhx_cal_data[0], "scroll", e._quick_info_onscroll_handler)), this._quick_info_box;
  }, e._qi_button_click = function(o) {
    var r = e._quick_info_box;
    if (o && o != r)
      if (o.closest(".dhx_cal_qi_close_btn"))
        e.hideQuickInfo();
      else {
        var s = e._getClassName(o);
        if (s.indexOf("_icon") != -1) {
          var _ = e._quick_info_box_id;
          e._click.buttons[s.split(" ")[1].replace("icon_", "")](_);
        } else
          e._qi_button_click(o.parentNode);
      }
  }, e._get_event_counter_part = function(o) {
    return a(e.getRenderedEvent(o));
  }, e._fill_quick_data = function(o) {
    var r = e.getEvent(o), s = e._quick_info_box;
    e._quick_info_box_id = o;
    var _ = { content: e.templates.quick_info_title(r.start_date, r.end_date, r), date: e.templates.quick_info_date(r.start_date, r.end_date, r) };
    s.querySelector(".dhx_cal_qi_tcontent").innerHTML = `<span>${_.content}</span>`, s.querySelector(".dhx_cal_qi_tdate").innerHTML = _.date, e._waiAria.quickInfoHeader(s, [_.content, _.date].join(" "));
    var n = s.querySelector(".dhx_cal_qi_content");
    const d = e.templates.quick_info_content(r.start_date, r.end_date, r);
    d ? (n.classList.remove("dhx_hidden"), n.innerHTML = d) : n.classList.add("dhx_hidden");
  };
}, readonly: function(e) {
  e.attachEvent("onTemplatesReady", function() {
    var i;
    e.form_blocks.recurring && (i = e.form_blocks.recurring.set_value);
    var t = e.config.buttons_left.slice(), a = e.config.buttons_right.slice();
    function o(_, n, d, l) {
      for (var u = n.getElementsByTagName(_), g = d.getElementsByTagName(_), x = g.length - 1; x >= 0; x--)
        if (d = g[x], l) {
          var y = document.createElement("span");
          y.className = "dhx_text_disabled", y.innerHTML = l(u[x]), d.parentNode.insertBefore(y, d), d.parentNode.removeChild(d);
        } else
          d.disabled = !0, n.checked && (d.checked = !0);
    }
    e.attachEvent("onBeforeLightbox", function(_) {
      if (this.config.readonly_form || this.getEvent(_).readonly ? this.config.readonly_active = !0 : (this.config.readonly_active = !1, e.config.buttons_left = t.slice(), e.config.buttons_right = a.slice(), e.form_blocks.recurring && (e.form_blocks.recurring.set_value = i)), this.config.readonly_active)
        for (var n = ["dhx_delete_btn", "dhx_save_btn"], d = [e.config.buttons_left, e.config.buttons_right], l = 0; l < n.length; l++)
          for (var u = n[l], g = 0; g < d.length; g++) {
            for (var x = d[g], y = -1, h = 0; h < x.length; h++)
              if (x[h] == u) {
                y = h;
                break;
              }
            y != -1 && x.splice(y, 1);
          }
      return this.resetLightbox(), !0;
    });
    var r = e._fill_lightbox;
    e._fill_lightbox = function() {
      var _ = this.getLightbox();
      this.config.readonly_active && (_.style.visibility = "hidden", _.style.display = "block");
      var n = r.apply(this, arguments);
      if (this.config.readonly_active && (_.style.visibility = "", _.style.display = "none"), this.config.readonly_active) {
        var d = this.getLightbox(), l = this._lightbox_r = d.cloneNode(!0);
        l.id = e.uid(), l.className += " dhx_cal_light_readonly", o("textarea", d, l, function(u) {
          return u.value;
        }), o("input", d, l, !1), o("select", d, l, function(u) {
          return u.options.length ? u.options[Math.max(u.selectedIndex || 0, 0)].text : "";
        }), d.parentNode.insertBefore(l, d), this.showCover(l), e._lightbox && e._lightbox.parentNode.removeChild(e._lightbox), this._lightbox = l, e.config.drag_lightbox && e.event(l.firstChild, "mousedown", e._ready_to_dnd), e._init_lightbox_events(), this.setLightboxSize();
      }
      return n;
    };
    var s = e.hide_lightbox;
    e.hide_lightbox = function() {
      return this._lightbox_r && (this._lightbox_r.parentNode.removeChild(this._lightbox_r), this._lightbox_r = this._lightbox = null), s.apply(this, arguments);
    };
  });
}, recurring: function(e) {
  function i(f, w) {
    return f === "occurrence" ? w.occurrence || e.locale.labels.button_edit_occurrence : f === "following" ? w.following || e.locale.labels.button_edit_occurrence_and_following : f === "series" ? w.series || e.locale.labels.button_edit_series : f;
  }
  function t(f) {
    return new Date(f.getFullYear(), f.getMonth(), f.getDate(), f.getHours(), f.getMinutes(), f.getSeconds(), 0);
  }
  function a(f) {
    return !!f.rrule && !f.recurring_event_id;
  }
  function o(f) {
    return new Date(Date.UTC(f.getFullYear(), f.getMonth(), f.getDate(), f.getHours(), f.getMinutes(), f.getSeconds()));
  }
  function r(f) {
    return new Date(f.getUTCFullYear(), f.getUTCMonth(), f.getUTCDate(), f.getUTCHours(), f.getUTCMinutes(), f.getUTCSeconds());
  }
  function s(f) {
    let w;
    f.rrule.includes(";UNTIL=") && (f.rrule = f.rrule.split(";UNTIL=")[0]), f.rrule.includes(";COUNT=") ? (w = qe(`RRULE:${f.rrule};UNTIL=${h(r(f._shorten_end_date))}`, { dtstart: f.start_date }), delete w.origOptions.count) : w = qe(`RRULE:${f.rrule};UNTIL=${h(r(f._end_date || f.end_date))}`, { dtstart: f.start_date }), f.rrule = new R(w.origOptions).toString().replace("RRULE:", "").split(`
`)[1];
  }
  function _(f, w) {
    w || (w = e.getEvent(f));
    let E, M = w.rrule.split(";"), N = [];
    for (let T = 0; T < M.length; T++) {
      let C = M[T].split("="), A = C[0], H = C[1];
      if (A !== "BYDAY" || w.rrule.includes("WEEKLY") && H.length > 3) {
        if (A === "UNTIL" && qe(w.rrule).options.until.valueOf() < w.start_date.valueOf() && (w._end_date = w.end_date), A === "INTERVAL" && (E = Number(H)), A === "COUNT" && w._shorten_end_date) {
          const $ = e.date.date_part(new Date(w._start_date)), O = e.date.date_part(new Date(w._shorten_end_date));
          H -= Math.floor((O - $) / (864e5 * E)) + 1;
        }
        N.push(A), N.push("="), N.push(H), N.push(";");
      }
    }
    N.pop(), w.rrule = N.join("");
  }
  function n(f, w) {
    f._end_date = f.end_date, e._isExceptionFirstOccurrence(w) ? (f.start_date = w.start_date, f.end_date = new Date(w.start_date.valueOf() + 1e3 * f.duration), f._start_date = w.original_start, f._modified = !0) : (f.end_date = new Date(w.start_date.valueOf() + 1e3 * f.duration), f.start_date = w.start_date, f._firstOccurrence = !0), f._thisAndFollowing = w.id;
  }
  function d(f, w, E, M) {
    const N = E._modified ? M.id : f;
    e._events[N] = { ...M, ...w, end_date: M._end_date, _start_date: M.start_date, _thisAndFollowing: null, _end_date: null }, E._modified && delete e._events[f], e.callEvent("onEventChanged", [e._events[N].id, e._events[N]]);
  }
  function l(f) {
    for (const w in e._events)
      e._events[w].id == f.id && delete e._events[w];
  }
  function u(f, w) {
    for (let E in e._events) {
      let M = e._events[E];
      (M.recurring_event_id == f || e._is_virtual_event(M.id) && M.id.split("#")[0] == f) && M.start_date.valueOf() >= w.start_date.valueOf() && (M.text = w.text, e.updateEvent(M.id));
    }
  }
  function g(f, w) {
    let E = f, M = new Date(w.original_start).valueOf();
    f = String(E).split("#") || w._pid_time || M;
    let N = e.uid(), T = f[1] ? f[1] : w._pid_time || M, C = e._copy_event(w);
    C.id = N, C.recurring_event_id = w.recurring_event_id || f[0], C.original_start = new Date(Number(T)), C.deleted = !0, e.addEvent(C);
  }
  function x() {
    for (const f in e._events)
      f === "$dnd_recurring_placeholder" && delete e._events[f];
    e.render();
  }
  function y() {
    const f = {};
    for (const w in e._events) {
      const E = e._events[w];
      E.recurring_event_id && E.original_start && (f[E.recurring_event_id] || (f[E.recurring_event_id] = {}), f[E.recurring_event_id][E.original_start.valueOf()] = E);
    }
    return f;
  }
  e.ext.recurring = { confirm: function(f) {
  }, confirmDefault: function(f) {
    const w = f.labels || {}, E = Array.isArray(f.options) ? f.options : [];
    if (E.length === 0)
      return Promise.resolve(null);
    if (E.length === 1)
      return Promise.resolve(E[0]);
    const M = E.map((N, T) => ({ value: N, label: i(N, w), checked: T === 0 }));
    return new Promise((N) => {
      e.modalbox({ text: `<div class="dhx_edit_recurrence_options">
			${M.map((T) => `<label class="dhx_styled_radio">
				<input type="radio" value="${T.value}" name="option" ${T.checked ? "checked" : ""}>
				${T.label}
				</label>`).join("")}
			</div>`, type: "recurring_mode", title: w.title || e.locale.labels.confirm_recurring, width: "auto", position: "middle", buttons: [{ label: w.ok || e.locale.labels.message_ok, value: "ok", css: "rec_ok" }, { label: w.cancel || e.locale.labels.message_cancel, value: "cancel" }], callback: function(T, C) {
        if (T === "cancel")
          return void N(null);
        const A = C.target.closest(".scheduler_modal_box"), H = A && A.querySelector("input[type='radio']:checked"), $ = H ? H.value : null;
        N($ || null);
      } });
    });
  }, _getDecision: async function(f) {
    const w = e.ext.recurring.confirm;
    let E;
    return E = typeof w == "function" ? await w(f) : void 0, E === void 0 && (E = await e.ext.recurring.confirmDefault(f)), E === null ? null : f.options && f.options.length > 0 && f.options.indexOf(E) === -1 ? (console.warning(`[recurring extension] - the custom confirm handler returned a value ("${E}") which is not in the allowed options list. The allowed options are: [${f.options.join(", ")}]. The operation will be cancelled.`), null) : E;
  } }, e.ext.recurring.confirm = e.ext.recurring.confirmDefault, e._isFollowing = function(f) {
    let w = e.getEvent(f);
    return !(!w || !w._thisAndFollowing);
  }, e._isFirstOccurrence = function(f) {
    if (e._is_virtual_event(f.id)) {
      let w = f.id.split("#")[0];
      return e.getEvent(w).start_date.valueOf() === f.start_date.valueOf();
    }
  }, e._isExceptionFirstOccurrence = function(f) {
    if (e._is_modified_occurrence(f)) {
      let w = f.recurring_event_id, E = e.getEvent(w);
      return !(!f.original_start || !f.original_start.valueOf() || f.original_start.valueOf() !== E.start_date.valueOf());
    }
  }, e._rec_temp = [], e._rec_markers_pull = {}, e._rec_markers = {}, e._add_rec_marker = function(f, w) {
    f._pid_time = w, this._rec_markers[f.id] = f, this._rec_markers_pull[f.event_pid] || (this._rec_markers_pull[f.event_pid] = {}), this._rec_markers_pull[f.event_pid][w] = f;
  }, e._get_rec_marker = function(f, w) {
    let E = this._rec_markers_pull[w];
    return E ? E[f] : null;
  }, e._get_rec_markers = function(f) {
    return this._rec_markers_pull[f] || [];
  }, function() {
    let f = e.addEvent;
    e.addEvent = function(w, E, M, N, T) {
      const C = f.apply(this, arguments);
      if (C && e.getEvent(C)) {
        const A = e.getEvent(C);
        A.start_date && (A.start_date = t(A.start_date)), A.end_date && (A.end_date = t(A.end_date));
      }
      return C;
    };
  }(), e.attachEvent("onEventLoading", function(f) {
    return f.original_start && !f.original_start.getFullYear && (f.original_start = e.templates.parse_date(f.original_start)), !0;
  }), e.attachEvent("onEventIdChange", function(f, w) {
    if (this._ignore_call)
      return;
    this._ignore_call = !0, e._rec_markers[f] && (e._rec_markers[w] = e._rec_markers[f], delete e._rec_markers[f]), e._rec_markers_pull[f] && (e._rec_markers_pull[w] = e._rec_markers_pull[f], delete e._rec_markers_pull[f]);
    for (let M = 0; M < this._rec_temp.length; M++) {
      let N = this._rec_temp[M];
      this._is_virtual_event(N.id) && N.id.split("#")[0] == f && (N.recurring_event_id = w, this.changeEventId(N.id, w + "#" + N.id.split("#")[1]));
    }
    for (let M in this._rec_markers) {
      let N = this._rec_markers[M];
      N.recurring_event_id == f && (N.recurring_event_id = w, N._pid_changed = !0);
    }
    let E = e._rec_markers[w];
    E && E._pid_changed && (delete E._pid_changed, setTimeout(function() {
      if (e.$destroyed)
        return !0;
      e.callEvent("onEventChanged", [w, e.getEvent(w)]);
    }, 1)), delete this._ignore_call;
  }), e.attachEvent("onConfirmedBeforeEventDelete", function(f) {
    const w = this.getEvent(f);
    if (this._is_virtual_event(f) || this._is_modified_occurrence(w) && !function(E) {
      return !!E.deleted;
    }(w))
      g(f, w);
    else {
      a(w) && this._lightbox_id && this._roll_back_dates(w);
      const E = this._get_rec_markers(f);
      for (let M in E)
        E.hasOwnProperty(M) && (f = E[M].id, this.getEvent(f) && this.deleteEvent(f, !0));
    }
    return !0;
  }), e.attachEvent("onEventDeleted", function(f, w) {
    !this._is_virtual_event(f) && this._is_modified_occurrence(w) && (e._events[f] || (w.deleted = !0, this.setEvent(f, w), e.render()));
  }), e.attachEvent("onBeforeEventChanged", function(f, w, E, M) {
    return !(!E && f && (e._is_virtual_event(f.id) || e._is_modified_occurrence(f)) && (M.start_date.getDate() !== f.start_date.getDate() ? f._beforeEventChangedFlag = "edit" : f._beforeEventChangedFlag = "ask", !e.config.collision_limit || e.checkCollision(f))) || (e._events.$dnd_recurring_placeholder = e._lame_clone(f), e._showRequiredModalBox(f.id, f._beforeEventChangedFlag), !1);
  }), e.attachEvent("onEventChanged", function(f, w) {
    if (this._loading)
      return !0;
    let E = this.getEvent(f);
    if (this._is_virtual_event(f))
      (function(M) {
        let N = M.id.split("#"), T = e.uid();
        e._not_render = !0;
        let C = e._copy_event(M);
        C.id = T, C.recurring_event_id = N[0];
        let A = N[1];
        C.original_start = new Date(Number(A)), e._add_rec_marker(C, A), e.addEvent(C), e._not_render = !1;
      })(E);
    else {
      E.start_date && (E.start_date = t(E.start_date)), E.end_date && (E.end_date = t(E.end_date)), a(E) && this._lightbox_id && (E._removeFollowing || this._isFollowing(f) ? E._removeFollowing = null : this._roll_back_dates(E));
      const M = this._get_rec_markers(f);
      for (let T in M)
        M.hasOwnProperty(T) && (delete this._rec_markers[M[T].id], this.deleteEvent(M[T].id, !0));
      delete this._rec_markers_pull[f];
      let N = !1;
      for (let T = 0; T < this._rendered.length; T++)
        this._rendered[T].getAttribute(this.config.event_attribute) == f && (N = !0);
      N || (this._select_id = null);
    }
    return x(), !0;
  }), e.attachEvent("onEventAdded", function(f) {
    if (!this._loading) {
      const w = this.getEvent(f);
      a(w) && this._roll_back_dates(w);
    }
    return !0;
  }), e.attachEvent("onRecurringEventSave", function(f, w, E) {
    let M = this.getEvent(f), N = e._lame_clone(M), T = e._lame_clone(w);
    if (M && a(M) && a(T)) {
      if (!E && this._isFollowing(f)) {
        if (M._removeFollowing) {
          if (e.getEvent(M._thisAndFollowing) && (M._firstOccurrence || M._modified))
            return e.hideLightbox(), e.deleteEvent(M.id), !1;
          if (M.end_date = new Date(M.start_date.valueOf() - 1e3), M._end_date = M._shorten_end_date, M.start_date = M._start_date, M._shorten = !0, s(M), e.callEvent("onEventChanged", [M.id, M]), e.getEvent(M._thisAndFollowing))
            for (const C in e._events) {
              let A = e._events[C];
              A.recurring_event_id === f && A.start_date.valueOf() > N.start_date.valueOf() && g(A.id, A);
            }
          return e.hideLightbox(), !1;
        }
        {
          let C = e.getEvent(M._thisAndFollowing);
          if (C && M._firstOccurrence)
            for (const A in e._events)
              e._events[A].id == M.id && d(A, w, M, N);
          else if (C && M._modified)
            for (const A in e._events) {
              let H = e._events[A];
              H.recurring_event_id == f && H.id == N._thisAndFollowing && d(A, w, M, N);
            }
          else {
            e._is_modified_occurrence(C) && l(C), M.end_date = M._shorten_end_date, M._end_date = M._shorten_end_date, M.start_date = M._start_date, M._shorten = !0, s(M), e.callEvent("onEventChanged", [M.id, M]);
            let A = { ...T };
            A._end_date = N._end_date, A._start_date = null, A.id = e.uid(), e.addEvent(A.start_date, A.end_date, A.text, A.id, A);
          }
          return E || u(f, w), e.hideLightbox(), !1;
        }
      }
    } else
      e._roll_back_dates(M);
    return E || u(f, w), N._ocr && N._beforeEventChangedFlag ? (M.start_date = N.start_date, M.end_date = N.end_date, M._start_date = N._start_date, M._end_date = N._end_date, e.updateEvent(M.id), !0) : (this._select_id = null, x(), !0);
  }), e.attachEvent("onEventCreated", function(f) {
    const w = this.getEvent(f);
    return a(w) || function(E) {
      E.rrule = "", E.original_start = null, E.recurring_event_id = null, E.duration = null, E.deleted = null;
    }(w), !0;
  }), e.attachEvent("onEventCancel", function(f) {
    const w = this.getEvent(f);
    a(w) && (this._roll_back_dates(w), this.render_view_data()), x();
  }), e.attachEvent("onLightbox", function(f) {
    const w = e.getEvent(f);
    if (e._is_virtual_event(w.id)) {
      const E = e.formSection("recurring");
      if (E && E.node) {
        const M = E.node.querySelector("select");
        M && (M.disabled = !0);
      }
    }
  }), e._roll_back_dates = function(f) {
    f.start_date && (f.start_date = t(f.start_date)), f.end_date && (f.end_date = t(f.end_date)), f._end_date && (f._shorten || (f.duration = Math.round((f.end_date.valueOf() - f.start_date.valueOf()) / 1e3)), f.end_date = f._end_date), f._start_date && (f.start_date.setMonth(0), f.start_date.setDate(f._start_date.getDate()), f.start_date.setMonth(f._start_date.getMonth()), f.start_date.setFullYear(f._start_date.getFullYear()), this._isFollowing(f.id) && (f.start_date.setHours(f._start_date.getHours()), f.start_date.setMinutes(f._start_date.getMinutes()), f.start_date.setSeconds(f._start_date.getSeconds()))), f._thisAndFollowing = null, f._shorten_end_date && (f._shorten_end_date = null), f._removeFollowing && (f._removeFollowing = null), f._firstOccurrence && (f._firstOccurrence = null), f._modified && (f._modified = null);
  }, e._is_virtual_event = function(f) {
    return f.toString().indexOf("#") != -1;
  }, e._is_modified_occurrence = function(f) {
    return f.recurring_event_id && f.recurring_event_id != "0";
  }, e.showLightbox_rec = e.showLightbox, e.showLightbox = function(f) {
    const w = this.locale;
    let E = e.config.lightbox_recurring, M = this.getEvent(f), N = M.recurring_event_id, T = this._is_virtual_event(f);
    T && (N = f.split("#")[0]);
    const C = function(A, H) {
      const $ = e.getEvent(A), O = e.getEvent(N), z = e.getView();
      if (z && $[z.y_property] && (O[z.y_property] = $[z.y_property]), z && $[z.property] && (O[z.property] = $[z.property]), H === "Occurrence")
        return e.showLightbox_rec(A);
      if (H === "Following") {
        if (e._isExceptionFirstOccurrence($) || e._isFirstOccurrence($))
          return n(O, $), e.showLightbox_rec(N);
        {
          O._end_date = O.end_date;
          const P = $.original_start || $.start_date;
          return O._shorten_end_date = new Date(P.valueOf() - 1e3), O.end_date = new Date($.start_date.valueOf() + 1e3 * O.duration), O._start_date = O.start_date, O.start_date = $.start_date, O._thisAndFollowing = $.id, M._beforeEventChangedFlag && (O._beforeEventChangedFlag = M._beforeEventChangedFlag, O._shorten_end_date = new Date(P.valueOf() - 1e3)), e.showLightbox_rec(N);
        }
      }
      if (H === "AllEvents") {
        if (e._isExceptionFirstOccurrence($) || e._isFirstOccurrence($))
          return n(O, $), e.showLightbox_rec(N);
        const P = new Date(O.start_date);
        return O._end_date = O.end_date, O._start_date = P, O.start_date.setHours($.start_date.getHours()), O.start_date.setMinutes($.start_date.getMinutes()), O.start_date.setSeconds($.start_date.getSeconds()), O.end_date = new Date(O.start_date.valueOf() + 1e3 * O.duration), O._thisAndFollowing = null, e.showLightbox_rec(N);
      }
    };
    if ((N || 1 * N == 0) && a(M))
      return C(f, "AllEvents");
    if (!N || N === "0" || !w.labels.confirm_recurring || E == "instance" || E == "series" && !T)
      return this.showLightbox_rec(f);
    E === "ask" && async function(A, H) {
      const $ = e.locale, O = e.getEvent(A), z = e.getEvent(H), P = { origin: "lightbox", occurrence: O, series: z, labels: { title: $.labels.confirm_recurring, ok: $.labels.message_ok, cancel: $.labels.message_cancel, occurrence: $.labels.button_edit_occurrence, following: $.labels.button_edit_occurrence_and_following, series: $.labels.button_edit_series }, options: ["occurrence", "following", "series"] }, q = await e.ext.recurring._getDecision(P);
      if (q !== null) {
        if (q === "occurrence")
          return C(A, "Occurrence");
        if (q === "following")
          return C(A, "Following");
        q === "series" && C(A, "AllEvents");
      }
    }(f, N);
  }, e._showRequiredModalBox = function(f, w) {
    let E;
    const M = e.locale;
    let N = e.getEvent(f), T = N.recurring_event_id;
    e._is_virtual_event(N.id) && (T = N.id.split("#")[0]);
    let C = e.getEvent(T);
    const A = e.getView();
    let H, $, O = e._lame_clone(C);
    A && N[A.y_property] && (O[A.y_property] = N[A.y_property]), A && N[A.property] && (O[A.property] = N[A.property]), N && N._beforeEventChangedFlag && (H = N.start_date, $ = N.end_date), E = w === "ask" ? ["occurrence", "following", "series"] : ["occurrence", "following"];
    const z = { origin: "dnd", occurrence: N, series: C, labels: { title: M.labels.confirm_recurring, ok: M.labels.message_ok, cancel: M.labels.message_cancel, occurrence: M.labels.button_edit_occurrence, following: M.labels.button_edit_occurrence_and_following, series: M.labels.button_edit_series }, options: E };
    Promise.resolve(e.ext.recurring._getDecision(z)).then((P) => {
      if (P)
        switch (P) {
          case "occurrence":
            (function(q) {
              let V = { ...C, ...e.getEvent("$dnd_recurring_placeholder") };
              if ($ && H && (V.start_date = H, V.end_date = $, V._beforeEventChangedFlag = q._beforeEventChangedFlag, V._ocr = !0), !e.config.collision_limit || e.checkCollision(V))
                for (const F in e._events) {
                  let B = e._events[F];
                  F !== "$dnd_recurring_placeholder" && B.id == V.id && (e._events[F] = { ...V }, e.callEvent("onEventChanged", [e._events[F].id, e._events[F]]));
                }
            })(N);
            break;
          case "following":
            (function(q) {
              let V = e._lame_clone(q);
              if ($ && H && (q._start_date = q.start_date, q.start_date = H, q.end_date = $), e._isFirstOccurrence(V) || e._isExceptionFirstOccurrence(V)) {
                if (e._isExceptionFirstOccurrence(V) && l(V), O._start_date = C.start_date, O.start_date = q.start_date, O.duration = (+q.end_date - +q.start_date) / 1e3, O._beforeEventChangedFlag = q._beforeEventChangedFlag, O.rrule && _(O.id, O), !e.config.collision_limit || e.checkCollision(O))
                  for (const F in e._events)
                    e._events[F].id == O.id && (e._events[F] = { ...O }, e.callEvent("onEventChanged", [e._events[F].id, e._events[F]]));
              } else {
                O._end_date = C.end_date;
                const F = q.original_start || e.date.date_part(new Date(q._start_date));
                O._shorten_end_date = new Date(F.valueOf() - 1e3), O.end_date = q.end_date, O._start_date = C.start_date, O.start_date = q.start_date, O._thisAndFollowing = q.id, O.rrule && _(O.id, O);
                let B = O.end_date;
                if (O.end_date = O._end_date, !e.config.collision_limit || e.checkCollision(O)) {
                  O.end_date = B;
                  for (const U in e._events)
                    e._events[U].id == O.id && (e._events[U] = { ...O }, e.callEvent("onRecurringEventSave", [e._events[U].id, e._events[U], e._new_event]), e.callEvent("onEventChanged", [e._events[U].id, e._events[U]]));
                }
              }
            })(N);
            break;
          case "series":
            (function(q) {
              let V = e._lame_clone(q);
              if (e._isExceptionFirstOccurrence(V) && l(V), $ && H && (O.start_date.setHours(H.getHours()), O.start_date.setMinutes(H.getMinutes()), O.start_date.setSeconds(H.getSeconds()), O.duration = (+$ - +H) / 1e3), O._beforeEventChangedFlag = q._beforeEventChangedFlag, O._thisAndFollowing = null, !e.config.collision_limit || e.checkCollision(O))
                for (const F in e._events)
                  e._events[F].id == O.id && (e._events[F] = { ...O }, e.callEvent("onEventChanged", [e._events[F].id, e._events[F]]));
            })(N);
            break;
          default:
            return void x();
        }
      else
        x();
    });
  }, e.get_visible_events_rec = e.get_visible_events, e.get_visible_events = function(f) {
    for (let N = 0; N < this._rec_temp.length; N++)
      delete this._events[this._rec_temp[N].id];
    this._rec_temp = [];
    const w = y();
    let E = this.get_visible_events_rec(f), M = [];
    for (let N = 0; N < E.length; N++)
      E[N].deleted || E[N].recurring_event_id || (a(E[N]) ? this.repeat_date(E[N], M, void 0, void 0, void 0, void 0, w) : M.push(E[N]));
    return function(N) {
      const T = {};
      return N.forEach((C) => {
        const A = T[C.id];
        (!A || A._beforeEventChangedFlag || C._beforeEventChangedFlag) && (T[C.id] = C);
      }), Object.values(T);
    }(M);
  }, function() {
    let f = e.isOneDayEvent;
    e.isOneDayEvent = function(E) {
      return !!a(E) || f.call(this, E);
    };
    const w = e.updateEvent;
    e.updateEvent = function(E) {
      const M = e.getEvent(E);
      M && a(M) && !this._is_virtual_event(E) ? e.update_view() : w.call(this, E);
    };
  }();
  const h = e.date.date_to_str("%Y%m%dT%H%i%s");
  function v(f) {
    const w = f.getDay(), E = f.getDate();
    return { dayOfWeek: w, dayNumber: Math.ceil(E / 7) };
  }
  e.repeat_date = function(f, w, E, M, N, T, C) {
    if (!f.rrule)
      return;
    let A = C ? C[f.id] : y()[f.id];
    A || (A = {}), M = o(M || new Date(e._min_date.valueOf() - 6048e5)), N = o(N || new Date(e._max_date.valueOf() - 1e3));
    const H = o(f.start_date);
    let $;
    $ = qe(T ? `RRULE:${f.rrule};UNTIL=${h(f.end_date)};COUNT=${T}` : `RRULE:${f.rrule};UNTIL=${h(f.end_date)}`, { dtstart: H });
    const O = $.between(M, N, !0).map((q) => {
      const V = r(q);
      return V.setHours(f.start_date.getHours()), V.setMinutes(f.start_date.getMinutes()), V.setSeconds(f.start_date.getSeconds()), V;
    });
    let z = 0;
    const P = f.duration;
    for (let q = 0; q < O.length && !(T && z >= T); q++) {
      const V = O[q];
      let F = A[V.valueOf()];
      if (F) {
        if (F.deleted || F.end_date.valueOf() < e._min_date.valueOf() || !e.filter_event(F.id, F))
          continue;
        z++, w.push(F);
      } else {
        const B = e._copy_event(f);
        if (B.text = f.text, B.start_date = V, B.id = f.id + "#" + Math.ceil(V.valueOf()), B.end_date = new Date(V.valueOf() + 1e3 * P), B.end_date.valueOf() <= e._min_date.valueOf() || (B.end_date = e._fix_daylight_saving_date(B.start_date, B.end_date, f, V, B.end_date), B._timed = e.isOneDayEvent(B), !B._timed && !e._table_view && !e.config.multi_day))
          continue;
        w.push(B), E || (e._events[B.id] = B, e._rec_temp.push(B)), z++;
      }
    }
    if (A && O.length == 0)
      for (let q in A) {
        let V = A[q];
        if (V) {
          if (V.deleted || V.end_date.valueOf() < e._min_date.valueOf() || !e.filter_event(V.id, V))
            continue;
          M && N && V.start_date < N && V.end_date > M && w.push(V);
        }
      }
  }, e._fix_daylight_saving_date = function(f, w, E, M, N) {
    let T = f.getTimezoneOffset() - w.getTimezoneOffset();
    return T ? T > 0 ? new Date(M.valueOf() + 1e3 * E.duration - 60 * T * 1e3) : new Date(w.valueOf() - 60 * T * 1e3) : new Date(N.valueOf());
  }, e.getRecDates = function(f, w) {
    let E = typeof f == "object" ? f : e.getEvent(f), M = [];
    if (w = w || 100, !a(E))
      return [{ start_date: E.start_date, end_date: E.end_date }];
    if (E.deleted)
      return [];
    e.repeat_date(E, M, !0, E.start_date, E.end_date, w);
    let N = [];
    for (let T = 0; T < M.length; T++)
      M[T].deleted || N.push({ start_date: M[T].start_date, end_date: M[T].end_date });
    return N;
  }, e.getEvents = function(f, w) {
    let E = [];
    const M = y();
    for (let N in this._events) {
      let T = this._events[N];
      if (!T.recurring_event_id)
        if (f && w && T.start_date < w && T.end_date > f)
          if (a(T)) {
            let C = [];
            this.repeat_date(T, C, !0, f, w, void 0, M), C.forEach(function(A) {
              A.start_date < w && A.end_date > f && E.push(A);
            });
          } else
            this._is_virtual_event(T.id) || E.push(T);
        else
          f || w || this._is_virtual_event(T.id) || E.push(T);
    }
    return E;
  }, e._copy_dummy = function(f) {
    const w = new Date(this.start_date), E = new Date(this.end_date);
    this.start_date = w, this.end_date = E, this.duration = this.rrule = null;
  }, e.config.include_end_by = !1, e.config.lightbox_recurring = "ask", e.config.recurring_workdays = [R.MO.weekday, R.TU.weekday, R.WE.weekday, R.TH.weekday, R.FR.weekday], e.config.repeat_date = "%m.%d.%Y", e.config.lightbox.sections = [{ name: "description", map_to: "text", type: "textarea", focus: !0 }, { name: "recurring", type: "recurring", map_to: "rrule" }, { name: "time", height: 72, type: "time", map_to: "auto" }], e.attachEvent("onClearAll", function() {
    e._rec_markers = {}, e._rec_markers_pull = {}, e._rec_temp = [];
  });
  const c = { 0: "SU", 1: "MO", 2: "TU", 3: "WE", 4: "TH", 5: "FR", 6: "SA" }, p = { 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 0 };
  function m(f, w) {
    const E = f.querySelector("[name='repeat_interval_value']");
    E && (E.value = (w ? w.interval : 1) || 1);
  }
  function b(f) {
    switch (f) {
      case 1:
      case 31:
        return `${f}st`;
      case 2:
        return `${f}nd`;
      case 3:
        return `${f}rd`;
      default:
        return `${f}th`;
    }
  }
  e.templates.repeat_monthly_date = function(f, w) {
    return `Every ${b(f.getDate())}`;
  }, e.templates.repeat_monthly_weekday = function(f, w) {
    const E = v(f);
    return `Every ${b(E.dayNumber)} ${e.locale.date.day_full[E.dayOfWeek]}`;
  }, e.templates.repeat_yearly_month_date = function(f, w) {
    const E = f.getDate(), M = e.locale.date.month_full[f.getMonth()];
    return `Every ${b(E)} day of ${M}`;
  }, e.templates.repeat_yearly_month_weekday = function(f, w) {
    const E = v(f), M = e.locale.date.month_full[f.getMonth()];
    return `Every ${b(E.dayNumber)} ${e.locale.date.day_full[E.dayOfWeek]} of ${M}`;
  };
  const D = { MONTHLY: function(f) {
    return { rrule: { freq: R.MONTHLY, interval: 1, bymonthday: f.start.getDate() }, until: new Date(9999, 1, 1) };
  }, WEEKLY: function(f) {
    let w = f.start.getDay() - 1;
    return w == -1 && (w = 6), { rrule: { freq: R.WEEKLY, interval: 1, byweekday: [w] }, until: new Date(9999, 1, 1) };
  }, DAILY: function(f) {
    return { rrule: { freq: R.DAILY, interval: 1 }, until: new Date(9999, 1, 1) };
  }, YEARLY: function(f) {
    return { rrule: { freq: R.YEARLY, bymonth: f.start.getMonth() + 1, interval: 1, bymonthday: f.start.getDate() }, until: new Date(9999, 1, 1) };
  }, WORKDAYS: function(f) {
    return { rrule: { freq: R.WEEKLY, interval: 1, byweekday: e.config.recurring_workdays }, until: new Date(9999, 1, 1) };
  }, CUSTOM: function(f, w) {
    const E = {}, M = w.querySelector('[name="repeat_interval_unit"]').value, N = Math.max(1, w.querySelector('[name="repeat_interval_value"]').value), T = w.querySelector('[name="dhx_custom_month_option"]') ? w.querySelector('[name="dhx_custom_month_option"]').value : null, C = w.querySelector('[name="dhx_custom_year_option"]') ? w.querySelector('[name="dhx_custom_year_option"]').value : null;
    let A, H;
    switch (E.interval = N, M) {
      case "DAILY":
        E.freq = R.DAILY;
        break;
      case "WEEKLY":
        E.freq = R.WEEKLY, A = [], w.querySelectorAll('.dhx_form_repeat_custom_week [name="week_day"]').forEach((P) => {
          P.checked && A.push(P.value);
        }), E.byweekday = A.map((P) => {
          switch (P) {
            case "MO":
              return R.MO.weekday;
            case "TU":
              return R.TU.weekday;
            case "WE":
              return R.WE.weekday;
            case "TH":
              return R.TH.weekday;
            case "FR":
              return R.FR.weekday;
            case "SA":
              return R.SA.weekday;
            case "SU":
              return R.SU.weekday;
          }
        });
        break;
      case "MONTHLY":
        E.freq = R.MONTHLY, T === "month_date" ? E.bymonthday = f.start.getDate() : (H = f.start.getDay() - 1, H == -1 && (H = 6), E.byweekday = [H], E.bysetpos = v(f.start).dayNumber);
        break;
      case "YEARLY":
        E.freq = R.YEARLY, E.bymonth = f.start.getMonth() + 1, C == "month_date" ? E.bymonthday = f.start.getDate() : (H = f.start.getDay() - 1, H == -1 && (H = 6), E.byweekday = [H], E.bysetpos = v(f.start).dayNumber);
    }
    const $ = e.date.str_to_date("%Y-%m-%d");
    let O = new Date(9999, 1, 1);
    const z = w.querySelector('[name="dhx_custom_repeat_ends"]');
    return z && z.value === "ON" ? (O = $(w.querySelector('[name="dhx_form_repeat_ends_ondate"]').value), E.until = new Date(O)) : z && z.value === "AFTER" && (E.count = Math.max(1, w.querySelector('[name="dhx_form_repeat_ends_after"]').value)), { rrule: E, until: O };
  }, NEVER: function() {
  } };
  function k(f, w, E) {
    (function(M, N) {
      m(M, N);
    })(f, w), function(M, N, T) {
      if (m(M, N), M.querySelectorAll(".dhx_form_repeat_custom_week input").forEach((C) => C.checked = !1), N && N.byweekday)
        N.byweekday.forEach((C) => {
          const A = p[C.weekday], H = c[A], $ = M.querySelector(`.dhx_form_repeat_custom_week input[value="${H}"]`);
          $ && ($.checked = !0);
        });
      else {
        const C = c[T.start_date.getDay()], A = M.querySelector(`.dhx_form_repeat_custom_week input[value="${C}"]`);
        A && (A.checked = !0);
      }
    }(f, w, E), function(M, N, T) {
      m(M, N);
      const C = M.querySelector('.dhx_form_repeat_custom_month [value="month_date"]'), A = M.querySelector('.dhx_form_repeat_custom_month [value="month_nth_weekday"]');
      if (C && A) {
        C.innerText = e.templates.repeat_monthly_date(T.start_date, T), A.innerText = e.templates.repeat_monthly_weekday(T.start_date, T);
        const H = M.querySelector('[name="dhx_custom_month_option"]');
        H && (H.value = !N || !N.bysetpos || N.byweekday && N.byweekday.length ? "month_nth_weekday" : "month_date");
      }
    }(f, w, E), function(M, N, T) {
      const C = M.querySelector('.dhx_form_repeat_custom_year [value="month_date"]'), A = M.querySelector('.dhx_form_repeat_custom_year [value="month_nth_weekday"]');
      C && A && (C.innerText = e.templates.repeat_yearly_month_date(T.start_date, T), A.innerText = e.templates.repeat_yearly_month_weekday(T.start_date, T), N && (!N.bysetpos || N.byweekday && N.byweekday.length) ? M.querySelector('[name="dhx_custom_year_option"]').value = "month_nth_weekday" : M.querySelector('[name="dhx_custom_year_option"]').value = "month_date");
    }(f, w, E), function(M, N, T) {
      const C = M.querySelector('.dhx_form_repeat_ends_extra [name="dhx_form_repeat_ends_after"]'), A = M.querySelector('.dhx_form_repeat_ends_extra [name="dhx_form_repeat_ends_ondate"]'), H = M.querySelector("[name='dhx_custom_repeat_ends']");
      if (C && A && H) {
        C.value = 1;
        let $ = e.date.date_to_str("%Y-%m-%d");
        e.config.repeat_date_of_end || (e.config.repeat_date_of_end = $(e.date.add(e._currentDate(), 30, "day"))), A.value = e.config.repeat_date_of_end, N && N.count ? (H.value = "AFTER", C.value = N.count) : T._end_date && T._end_date.getFullYear() !== 9999 ? (H.value = "ON", A.value = $(T._end_date)) : H.value = "NEVER", H.dispatchEvent(new Event("change"));
      }
    }(f, w, E);
  }
  function S(f) {
    for (let w = 0; w < e.config.lightbox.sections.length; w++) {
      let E = e.config.lightbox.sections[w];
      if (E.type === f)
        return e.formSection(E.name);
    }
    return null;
  }
  e.form_blocks.recurring = { _get_node: function(f) {
    if (typeof f == "string") {
      let w = e._lightbox.querySelector(`#${f}`);
      w || (w = document.getElementById(f)), f = w;
    }
    return f.style.display == "none" && (f.style.display = ""), f;
  }, _outer_html: function(f) {
    return f.outerHTML || function(w) {
      let E, M = document.createElement("div");
      return M.appendChild(w.cloneNode(!0)), E = M.innerHTML, M = null, E;
    }(f);
  }, render: function(f) {
    if (f.form) {
      let E = e.form_blocks.recurring, M = E._get_node(f.form), N = E._outer_html(M);
      return M.style.display = "none", N;
    }
    let w = e.locale.labels;
    return `<div class="dhx_form_rrule">
		<div class="dhx_form_repeat_pattern">
			<select>
				<option value="NEVER">${w.repeat_never}</option>
				<option value="DAILY">${w.repeat_daily}</option>
				<option value="WEEKLY">${w.repeat_weekly}</option>
				<option value="MONTHLY">${w.repeat_monthly}</option>
				<option value="YEARLY">${w.repeat_yearly}</option>
				<option value="WORKDAYS">${w.repeat_workdays}</option>
				<option value="CUSTOM">${w.repeat_custom}</option>
			</select>
		</div>
		<div class="dhx_form_repeat_custom dhx_hidden">
			<div class="dhx_form_repeat_custom_interval">
				<input name="repeat_interval_value" type="number" min="1">
				<select name="repeat_interval_unit">
					<option value="DAILY">${w.repeat_freq_day}</option>
					<option value="WEEKLY">${w.repeat_freq_week}</option>
					<option value="MONTHLY">${w.repeat_freq_month}</option>
					<option value="YEARLY">${w.repeat_freq_year}</option>
				</select>
			</div>

			<div class="dhx_form_repeat_custom_additional">
				<div class="dhx_form_repeat_custom_week dhx_hidden">
					<label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="MO" />${w.day_for_recurring[1]}</label>
					<label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="TU" />${w.day_for_recurring[2]}</label>
					<label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="WE" />${w.day_for_recurring[3]}</label>
					<label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="TH" />${w.day_for_recurring[4]}</label>
					<label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="FR" />${w.day_for_recurring[5]}</label>
					<label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="SA" />${w.day_for_recurring[6]}</label>
					<label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="SU" />${w.day_for_recurring[0]}</label>
				</div>

				<div class="dhx_form_repeat_custom_month dhx_hidden">
					<select name="dhx_custom_month_option">
						<option value="month_date"></option>
						<option value="month_nth_weekday"></option>
					</select>
				</div>

				<div class="dhx_form_repeat_custom_year dhx_hidden">
					<select name="dhx_custom_year_option">
						<option value="month_date"></option>
						<option value="month_nth_weekday"></option>
					</select>
				</div>
			</div>

			<div class="dhx_form_repeat_ends">
				<div>${w.repeat_ends}</div>
				<div class="dhx_form_repeat_ends_options">
					<select name="dhx_custom_repeat_ends">
						<option value="NEVER">${w.repeat_never}</option>
						<option value="AFTER">${w.repeat_radio_end2}</option>
						<option value="ON">${w.repeat_on_date}</option>
					</select>
					<div class="dhx_form_repeat_ends_extra">
						<div class="dhx_form_repeat_ends_after dhx_hidden">
							<label><input type="number" min="1" name="dhx_form_repeat_ends_after">${w.repeat_text_occurrences_count}</label>
						</div>
						<div class="dhx_form_repeat_ends_on dhx_hidden">
							<input type="date" name="dhx_form_repeat_ends_ondate">
						</div>
					</div>
				</div>
			</div>

		</div>
	</div>`;
  }, _init_set_value: function(f, w, E) {
    function M(H) {
      H && H.classList.add("dhx_hidden");
    }
    function N(H) {
      H && H.classList.remove("dhx_hidden");
    }
    e.form_blocks.recurring._ds = { start: E.start_date, end: E.end_date };
    const T = f.querySelector(".dhx_form_repeat_pattern select");
    T && T.addEventListener("change", function() {
      (function(H) {
        const $ = f.querySelector(".dhx_form_repeat_custom");
        H === "CUSTOM" ? N($) : M($);
      })(this.value);
    });
    const C = f.querySelector(".dhx_form_repeat_custom_interval [name='repeat_interval_unit']");
    C && C.addEventListener("change", function() {
      (function(H) {
        const $ = { weekly: f.querySelector(".dhx_form_repeat_custom_week"), monthly: f.querySelector(".dhx_form_repeat_custom_month"), yearly: f.querySelector(".dhx_form_repeat_custom_year") };
        switch (H) {
          case "DAILY":
            M($.weekly), M($.monthly), M($.yearly);
            break;
          case "WEEKLY":
            N($.weekly), M($.monthly), M($.yearly);
            break;
          case "MONTHLY":
            M($.weekly), N($.monthly), M($.yearly);
            break;
          case "YEARLY":
            M($.weekly), M($.monthly), N($.yearly);
        }
      })(this.value);
    });
    const A = f.querySelector(".dhx_form_repeat_ends [name='dhx_custom_repeat_ends']");
    A && A.addEventListener("change", function() {
      (function(H) {
        const $ = { after: f.querySelector(".dhx_form_repeat_ends_extra .dhx_form_repeat_ends_after"), on: f.querySelector(".dhx_form_repeat_ends_extra .dhx_form_repeat_ends_on") };
        switch (H) {
          case "NEVER":
            M($.after), M($.on);
            break;
          case "AFTER":
            N($.after), M($.on);
            break;
          case "ON":
            M($.after), N($.on);
        }
      })(this.value);
    }), e._lightbox._rec_init_done = !0;
  }, button_click: function() {
  }, set_value: function(f, w, E) {
    let M = e.form_blocks.recurring;
    e._lightbox._rec_init_done || M._init_set_value(f, w, E), f.open = !E.rrule, f.blocked = this._is_modified_occurrence(E);
    let N = M._ds;
    if (N.start = E.start_date, N.end = E._end_date, E.rrule) {
      const C = qe(E.rrule);
      k(f, C.origOptions, E);
      const A = function(H, $) {
        const O = H.options, z = O.until || $;
        return O.count || z && z.getFullYear() !== 9999 ? "CUSTOM" : O.freq !== R.DAILY || O.interval !== 1 || O.byweekday ? O.freq !== R.WEEKLY || O.interval !== 1 || O.byweekday ? O.freq !== R.MONTHLY || O.interval !== 1 || O.bysetpos ? O.freq !== R.YEARLY || O.interval !== 1 || O.bysetpos ? O.freq === R.DAILY && O.byweekday && O.byweekday.length === e.config.recurring_workdays.length && O.byweekday.includes(R.MO) && O.byweekday.includes(R.TU) && O.byweekday.includes(R.WE) && O.byweekday.includes(R.TH) && O.byweekday.includes(R.FR) ? "WORKDAYS" : "CUSTOM" : "YEARLY" : "MONTHLY" : "WEEKLY" : "DAILY";
      }(C, E._end_date);
      if (f.querySelector(".dhx_form_repeat_pattern select").value = A, A === "CUSTOM") {
        let H;
        switch (C.origOptions.freq) {
          case R.DAILY:
            H = "DAILY";
            break;
          case R.WEEKLY:
            H = "WEEKLY";
            break;
          case R.MONTHLY:
            H = "MONTHLY";
            break;
          case R.YEARLY:
            H = "YEARLY";
        }
        H && (f.querySelector('[name="repeat_interval_unit"]').value = H, f.querySelector('[name="repeat_interval_unit"]').dispatchEvent(new Event("change")));
      }
    } else {
      k(f, null, E);
      const C = f.querySelector(".dhx_form_repeat_pattern select");
      C && (C.value = "NEVER");
    }
    const T = f.querySelector(".dhx_form_repeat_pattern select");
    T && T.dispatchEvent(new Event("change"));
  }, get_value: function(f, w) {
    const E = f.querySelector(".dhx_form_repeat_pattern select");
    if (f.blocked || E && E.value === "NEVER")
      w.rrule = w.rrule = "", w._end_date = w.end_date;
    else {
      let M = e.form_blocks.recurring._ds, N = {};
      (function() {
        let A = e.formSection("time");
        if (A || (A = S("time")), A || (A = S("calendar_time")), !A)
          throw new Error(["Can't calculate the recurring rule, the Recurring form block can't find the Time control. Make sure you have the time control in 'scheduler.config.lightbox.sections' config.", "You can use either the default time control https://docs.dhtmlx.com/scheduler/time.html, or the datepicker https://docs.dhtmlx.com/scheduler/minicalendar.html, or a custom control. ", 'In the latter case, make sure the control is named "time":', "", "scheduler.config.lightbox.sections = [", '{name:"time", height:72, type:"YOU CONTROL", map_to:"auto" }];'].join(`
`));
        return A;
      })().getValue(N), M.start = N.start_date;
      const T = E ? E.value : "CUSTOM", C = D[T](M, f);
      w.rrule = new R(C.rrule).toString().replace("RRULE:", ""), M.end = C.until, w.duration = Math.floor((N.end_date - N.start_date) / 1e3), M._start ? (w.start_date = new Date(M.start), w._start_date = new Date(M.start), M._start = !1) : w._start_date = null, w._end_date = M.end;
    }
    return w.rrule;
  }, focus: function(f) {
  } };
}, recurring_legacy: function(e) {
  function i() {
    var r = e.formSection("recurring");
    if (r || (r = t("recurring")), !r)
      throw new Error(["Can't locate the Recurring form section.", "Make sure that you have the recurring control on the lightbox configuration https://docs.dhtmlx.com/scheduler/recurring_events.html#recurringlightbox ", 'and that the recurring control has name "recurring":', "", "scheduler.config.lightbox.sections = [", '	{name:"recurring", ... }', "];"].join(`
`));
    return r;
  }
  function t(r) {
    for (var s = 0; s < e.config.lightbox.sections.length; s++) {
      var _ = e.config.lightbox.sections[s];
      if (_.type === r)
        return e.formSection(_.name);
    }
    return null;
  }
  function a(r) {
    return new Date(r.getFullYear(), r.getMonth(), r.getDate(), r.getHours(), r.getMinutes(), r.getSeconds(), 0);
  }
  var o;
  e.config.occurrence_timestamp_in_utc = !1, e.config.recurring_workdays = [1, 2, 3, 4, 5], e.form_blocks.recurring = { _get_node: function(r) {
    if (typeof r == "string") {
      let s = e._lightbox.querySelector(`#${r}`);
      s || (s = document.getElementById(r)), r = s;
    }
    return r.style.display == "none" && (r.style.display = ""), r;
  }, _outer_html: function(r) {
    return r.outerHTML || (s = r, (n = document.createElement("div")).appendChild(s.cloneNode(!0)), _ = n.innerHTML, n = null, _);
    var s, _, n;
  }, render: function(r) {
    if (r.form) {
      var s = e.form_blocks.recurring, _ = s._get_node(r.form), n = s._outer_html(_);
      return _.style.display = "none", n;
    }
    var d = e.locale.labels;
    return '<div class="dhx_form_repeat"> <form> <div class="dhx_repeat_left"> <div><label><input class="dhx_repeat_radio" type="radio" name="repeat" value="day" />' + d.repeat_radio_day + '</label></div> <div><label><input class="dhx_repeat_radio" type="radio" name="repeat" value="week"/>' + d.repeat_radio_week + '</label></div> <div><label><input class="dhx_repeat_radio" type="radio" name="repeat" value="month" checked />' + d.repeat_radio_month + '</label></div> <div><label><input class="dhx_repeat_radio" type="radio" name="repeat" value="year" />' + d.repeat_radio_year + '</label></div> </div> <div class="dhx_repeat_divider"></div> <div class="dhx_repeat_center"> <div style="display:none;" id="dhx_repeat_day"> <div><label><input class="dhx_repeat_radio" type="radio" name="day_type" value="d"/>' + d.repeat_radio_day_type + '</label><label><input class="dhx_repeat_text" type="text" name="day_count" value="1" />' + d.repeat_text_day_count + '</label></div> <div><label><input class="dhx_repeat_radio" type="radio" name="day_type" checked value="w"/>' + d.repeat_radio_day_type2 + '</label></div> </div> <div style="display:none;" id="dhx_repeat_week"><div><label>' + d.repeat_week + '<input class="dhx_repeat_text" type="text" name="week_count" value="1" /></label><span>' + d.repeat_text_week_count + '</span></div>  <table class="dhx_repeat_days"> <tr> <td><div><label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="1" />' + d.day_for_recurring[1] + '</label></div> <div><label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="4" />' + d.day_for_recurring[4] + '</label></div></td> <td><div><label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="2" />' + d.day_for_recurring[2] + '</label></div> <div><label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="5" />' + d.day_for_recurring[5] + '</label></div></td> <td><div><label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="3" />' + d.day_for_recurring[3] + '</label></div> <div><label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="6" />' + d.day_for_recurring[6] + '</label></div></td> <td><div><label><input class="dhx_repeat_checkbox" type="checkbox" name="week_day" value="0" />' + d.day_for_recurring[0] + '</label></div> </td> </tr> </table> </div> <div id="dhx_repeat_month"> <div><label class = "dhx_repeat_month_label"><input class="dhx_repeat_radio" type="radio" name="month_type" value="d"/>' + d.repeat_radio_month_type + '</label><label><input class="dhx_repeat_text" type="text" name="month_day" value="1" />' + d.repeat_text_month_day + '</label><label><input class="dhx_repeat_text" type="text" name="month_count" value="1" />' + d.repeat_text_month_count + '</label></div> <div><label class = "dhx_repeat_month_label"><input class="dhx_repeat_radio" type="radio" name="month_type" checked value="w"/>' + d.repeat_radio_month_start + '</label><input class="dhx_repeat_text" type="text" name="month_week2" value="1" /><label><select name="month_day2">	<option value="1" selected >' + e.locale.date.day_full[1] + '<option value="2">' + e.locale.date.day_full[2] + '<option value="3">' + e.locale.date.day_full[3] + '<option value="4">' + e.locale.date.day_full[4] + '<option value="5">' + e.locale.date.day_full[5] + '<option value="6">' + e.locale.date.day_full[6] + '<option value="0">' + e.locale.date.day_full[0] + "</select>" + d.repeat_text_month_count2_before + '</label><label><input class="dhx_repeat_text" type="text" name="month_count2" value="1" />' + d.repeat_text_month_count2_after + '</label></div> </div> <div style="display:none;" id="dhx_repeat_year"> <div><label class = "dhx_repeat_year_label"><input class="dhx_repeat_radio" type="radio" name="year_type" value="d"/>' + d.repeat_radio_day_type + '</label><label><input class="dhx_repeat_text" type="text" name="year_day" value="1" />' + d.repeat_text_year_day + '</label><label><select name="year_month"><option value="0" selected >' + d.month_for_recurring[0] + '<option value="1">' + d.month_for_recurring[1] + '<option value="2">' + d.month_for_recurring[2] + '<option value="3">' + d.month_for_recurring[3] + '<option value="4">' + d.month_for_recurring[4] + '<option value="5">' + d.month_for_recurring[5] + '<option value="6">' + d.month_for_recurring[6] + '<option value="7">' + d.month_for_recurring[7] + '<option value="8">' + d.month_for_recurring[8] + '<option value="9">' + d.month_for_recurring[9] + '<option value="10">' + d.month_for_recurring[10] + '<option value="11">' + d.month_for_recurring[11] + "</select>" + d.select_year_month + '</label></div> <div><label class = "dhx_repeat_year_label"><input class="dhx_repeat_radio" type="radio" name="year_type" checked value="w"/>' + d.repeat_year_label + '</label><input class="dhx_repeat_text" type="text" name="year_week2" value="1" /><select name="year_day2"><option value="1" selected >' + e.locale.date.day_full[1] + '<option value="2">' + e.locale.date.day_full[2] + '<option value="3">' + e.locale.date.day_full[3] + '<option value="4">' + e.locale.date.day_full[4] + '<option value="5">' + e.locale.date.day_full[5] + '<option value="6">' + e.locale.date.day_full[6] + '<option value="7">' + e.locale.date.day_full[0] + "</select>" + d.select_year_day2 + '<select name="year_month2"><option value="0" selected >' + d.month_for_recurring[0] + '<option value="1">' + d.month_for_recurring[1] + '<option value="2">' + d.month_for_recurring[2] + '<option value="3">' + d.month_for_recurring[3] + '<option value="4">' + d.month_for_recurring[4] + '<option value="5">' + d.month_for_recurring[5] + '<option value="6">' + d.month_for_recurring[6] + '<option value="7">' + d.month_for_recurring[7] + '<option value="8">' + d.month_for_recurring[8] + '<option value="9">' + d.month_for_recurring[9] + '<option value="10">' + d.month_for_recurring[10] + '<option value="11">' + d.month_for_recurring[11] + '</select></div> </div> </div> <div class="dhx_repeat_divider"></div> <div class="dhx_repeat_right"> <div><label><input class="dhx_repeat_radio" type="radio" name="end" checked/>' + d.repeat_radio_end + '</label></div> <div><label><input class="dhx_repeat_radio" type="radio" name="end" />' + d.repeat_radio_end2 + '</label><input class="dhx_repeat_text" type="text" name="occurences_count" value="1" />' + d.repeat_text_occurrences_count + '</div> <div><label><input class="dhx_repeat_radio" type="radio" name="end" />' + d.repeat_radio_end3 + '</label><input class="dhx_repeat_date" type="text" name="date_of_end" value="' + e.config.repeat_date_of_end + '" /></div> </div> </form> </div> </div>';
  }, _ds: {}, _get_form_node: function(r, s, _) {
    var n = r[s];
    if (!n)
      return null;
    if (n.nodeName)
      return n;
    if (n.length) {
      for (var d = 0; d < n.length; d++)
        if (n[d].value == _)
          return n[d];
    }
  }, _get_node_value: function(r, s, _) {
    var n = r[s];
    if (!n)
      return "";
    if (n.length) {
      if (_) {
        for (var d = [], l = 0; l < n.length; l++)
          n[l].checked && d.push(n[l].value);
        return d;
      }
      for (l = 0; l < n.length; l++)
        if (n[l].checked)
          return n[l].value;
    }
    return n.value ? _ ? [n.value] : n.value : void 0;
  }, _get_node_numeric_value: function(r, s) {
    return 1 * e.form_blocks.recurring._get_node_value(r, s) || 0;
  }, _set_node_value: function(r, s, _) {
    var n = r[s];
    if (n) {
      if (n.name == s)
        n.value = _;
      else if (n.length)
        for (var d = typeof _ == "object", l = 0; l < n.length; l++)
          (d || n[l].value == _) && (n[l].checked = d ? !!_[n[l].value] : !!_);
    }
  }, _init_set_value: function(r, s, _) {
    var n = e.form_blocks.recurring, d = n._get_node_value, l = n._set_node_value;
    e.form_blocks.recurring._ds = { start: _.start_date, end: _._end_date };
    var u = e.date.str_to_date(e.config.repeat_date, !1, !0), g = e.date.date_to_str(e.config.repeat_date), x = r.getElementsByTagName("FORM")[0], y = {};
    function h(f) {
      for (var w = 0; w < f.length; w++) {
        var E = f[w];
        if (E.name)
          if (y[E.name])
            if (y[E.name].nodeType) {
              var M = y[E.name];
              y[E.name] = [M, E];
            } else
              y[E.name].push(E);
          else
            y[E.name] = E;
      }
    }
    if (h(x.getElementsByTagName("INPUT")), h(x.getElementsByTagName("SELECT")), !e.config.repeat_date_of_end) {
      var v = e.date.date_to_str(e.config.repeat_date);
      e.config.repeat_date_of_end = v(e.date.add(e._currentDate(), 30, "day"));
    }
    l(y, "date_of_end", e.config.repeat_date_of_end);
    var c = function(f) {
      return e._lightbox.querySelector(`#${f}`) || { style: {} };
    };
    function p() {
      c("dhx_repeat_day").style.display = "none", c("dhx_repeat_week").style.display = "none", c("dhx_repeat_month").style.display = "none", c("dhx_repeat_year").style.display = "none", c("dhx_repeat_" + this.value).style.display = "", e.setLightboxSize();
    }
    function m(f, w) {
      var E = f.end;
      if (E.length)
        if (E[0].value && E[0].value != "on")
          for (var M = 0; M < E.length; M++)
            E[M].value == w && (E[M].checked = !0);
        else {
          var N = 0;
          switch (w) {
            case "no":
              N = 0;
              break;
            case "date_of_end":
              N = 2;
              break;
            default:
              N = 1;
          }
          E[N].checked = !0;
        }
      else
        E.value = w;
    }
    e.form_blocks.recurring._get_repeat_code = function(f) {
      var w = [d(y, "repeat")];
      for (b[w[0]](w, f); w.length < 5; )
        w.push("");
      var E = "", M = function(N) {
        var T = N.end;
        if (T.length) {
          for (var C = 0; C < T.length; C++)
            if (T[C].checked)
              return T[C].value && T[C].value != "on" ? T[C].value : C ? C == 2 ? "date_of_end" : "occurences_count" : "no";
        } else if (T.value)
          return T.value;
        return "no";
      }(y);
      return M == "no" ? (f.end = new Date(9999, 1, 1), E = "no") : M == "date_of_end" ? f.end = function(N) {
        var T = u(N);
        return e.config.include_end_by && (T = e.date.add(T, 1, "day")), T;
      }(d(y, "date_of_end")) : (e.transpose_type(w.join("_")), E = Math.max(1, d(y, "occurences_count")), f.end = e.date["add_" + w.join("_")](new Date(f.start), E + 0, { start_date: f.start }) || f.start), w.join("_") + "#" + E;
    };
    var b = { month: function(f, w) {
      var E = e.form_blocks.recurring._get_node_value, M = e.form_blocks.recurring._get_node_numeric_value;
      E(y, "month_type") == "d" ? (f.push(Math.max(1, M(y, "month_count"))), w.start.setDate(E(y, "month_day"))) : (f.push(Math.max(1, M(y, "month_count2"))), f.push(E(y, "month_day2")), f.push(Math.max(1, M(y, "month_week2"))), e.config.repeat_precise || w.start.setDate(1)), w._start = !0;
    }, week: function(f, w) {
      var E = e.form_blocks.recurring._get_node_value, M = e.form_blocks.recurring._get_node_numeric_value;
      f.push(Math.max(1, M(y, "week_count"))), f.push(""), f.push("");
      for (var N = [], T = E(y, "week_day", !0), C = w.start.getDay(), A = !1, H = 0; H < T.length; H++)
        N.push(T[H]), A = A || T[H] == C;
      N.length || (N.push(C), A = !0), N.sort(), e.config.repeat_precise ? A || (e.transpose_day_week(w.start, N, 1, 7), w._start = !0) : (w.start = e.date.week_start(w.start), w._start = !0), f.push(N.join(","));
    }, day: function(f) {
      var w = e.form_blocks.recurring._get_node_value, E = e.form_blocks.recurring._get_node_numeric_value;
      w(y, "day_type") == "d" ? f.push(Math.max(1, E(y, "day_count"))) : (f.push("week"), f.push(1), f.push(""), f.push(""), f.push(e.config.recurring_workdays.join(",")), f.splice(0, 1));
    }, year: function(f, w) {
      var E = e.form_blocks.recurring._get_node_value;
      E(y, "year_type") == "d" ? (f.push("1"), w.start.setMonth(0), w.start.setDate(E(y, "year_day")), w.start.setMonth(E(y, "year_month"))) : (f.push("1"), f.push(E(y, "year_day2")), f.push(E(y, "year_week2")), w.start.setDate(1), w.start.setMonth(E(y, "year_month2"))), w._start = !0;
    } }, D = { week: function(f, w) {
      var E = e.form_blocks.recurring._set_node_value;
      E(y, "week_count", f[1]);
      for (var M = f[4].split(","), N = {}, T = 0; T < M.length; T++)
        N[M[T]] = !0;
      E(y, "week_day", N);
    }, month: function(f, w) {
      var E = e.form_blocks.recurring._set_node_value;
      f[2] === "" ? (E(y, "month_type", "d"), E(y, "month_count", f[1]), E(y, "month_day", w.start.getDate())) : (E(y, "month_type", "w"), E(y, "month_count2", f[1]), E(y, "month_week2", f[3]), E(y, "month_day2", f[2]));
    }, day: function(f, w) {
      var E = e.form_blocks.recurring._set_node_value;
      E(y, "day_type", "d"), E(y, "day_count", f[1]);
    }, year: function(f, w) {
      var E = e.form_blocks.recurring._set_node_value;
      f[2] === "" ? (E(y, "year_type", "d"), E(y, "year_day", w.start.getDate()), E(y, "year_month", w.start.getMonth())) : (E(y, "year_type", "w"), E(y, "year_week2", f[3]), E(y, "year_day2", f[2]), E(y, "year_month2", w.start.getMonth()));
    } };
    e.form_blocks.recurring._set_repeat_code = function(f, w) {
      var E = e.form_blocks.recurring._set_node_value, M = f.split("#");
      switch (f = M[0].split("_"), D[f[0]](f, w), M[1]) {
        case "no":
          m(y, "no");
          break;
        case "":
          m(y, "date_of_end");
          var N = w.end;
          e.config.include_end_by && (N = e.date.add(N, -1, "day")), E(y, "date_of_end", g(N));
          break;
        default:
          m(y, "occurences_count"), E(y, "occurences_count", M[1]);
      }
      E(y, "repeat", f[0]);
      var T = e.form_blocks.recurring._get_form_node(y, "repeat", f[0]);
      T.nodeName == "SELECT" ? (T.dispatchEvent(new Event("change")), T.dispatchEvent(new MouseEvent("click"))) : T.dispatchEvent(new MouseEvent("click"));
    };
    for (var k = 0; k < x.elements.length; k++) {
      var S = x.elements[k];
      S.name === "repeat" && (S.nodeName != "SELECT" || S.$_eventAttached ? S.$_eventAttached || (S.$_eventAttached = !0, S.addEventListener("click", p)) : (S.$_eventAttached = !0, S.addEventListener("change", p)));
    }
    e._lightbox._rec_init_done = !0;
  }, set_value: function(r, s, _) {
    var n = e.form_blocks.recurring;
    e._lightbox._rec_init_done || n._init_set_value(r, s, _), r.open = !_.rec_type, r.blocked = this._is_modified_occurence(_);
    var d = n._ds;
    d.start = _.start_date, d.end = _._end_date, n._toggle_block(), s && n._set_repeat_code(s, d);
  }, get_value: function(r, s) {
    if (r.open) {
      var _ = e.form_blocks.recurring._ds, n = {};
      (function() {
        var d = e.formSection("time");
        if (d || (d = t("time")), d || (d = t("calendar_time")), !d)
          throw new Error(["Can't calculate the recurring rule, the Recurring form block can't find the Time control. Make sure you have the time control in 'scheduler.config.lightbox.sections' config.", "You can use either the default time control https://docs.dhtmlx.com/scheduler/time.html, or the datepicker https://docs.dhtmlx.com/scheduler/minicalendar.html, or a custom control. ", 'In the latter case, make sure the control is named "time":', "", "scheduler.config.lightbox.sections = [", '{name:"time", height:72, type:"YOU CONTROL", map_to:"auto" }];'].join(`
`));
        return d;
      })().getValue(n), _.start = n.start_date, s.rec_type = e.form_blocks.recurring._get_repeat_code(_), _._start ? (s.start_date = new Date(_.start), s._start_date = new Date(_.start), _._start = !1) : s._start_date = null, s._end_date = _.end, s.rec_pattern = s.rec_type.split("#")[0];
    } else
      s.rec_type = s.rec_pattern = "", s._end_date = s.end_date;
    return s.rec_type;
  }, _get_button: function() {
    return i().header.firstChild.firstChild;
  }, _get_form: function() {
    return i().node;
  }, open: function() {
    var r = e.form_blocks.recurring;
    r._get_form().open || r._toggle_block();
  }, close: function() {
    var r = e.form_blocks.recurring;
    r._get_form().open && r._toggle_block();
  }, _toggle_block: function() {
    var r = e.form_blocks.recurring, s = r._get_form(), _ = r._get_button();
    s.open || s.blocked ? (s.style.height = "0px", _ && (_.style.backgroundPosition = "-5px 20px", _.nextSibling.innerHTML = e.locale.labels.button_recurring)) : (s.style.height = "auto", _ && (_.style.backgroundPosition = "-5px 0px", _.nextSibling.innerHTML = e.locale.labels.button_recurring_open)), s.open = !s.open, e.setLightboxSize();
  }, focus: function(r) {
  }, button_click: function(r, s, _) {
    e.form_blocks.recurring._get_form().blocked || e.form_blocks.recurring._toggle_block();
  } }, e._rec_markers = {}, e._rec_markers_pull = {}, e._add_rec_marker = function(r, s) {
    r._pid_time = s, this._rec_markers[r.id] = r, this._rec_markers_pull[r.event_pid] || (this._rec_markers_pull[r.event_pid] = {}), this._rec_markers_pull[r.event_pid][s] = r;
  }, e._get_rec_marker = function(r, s) {
    var _ = this._rec_markers_pull[s];
    return _ ? _[r] : null;
  }, e._get_rec_markers = function(r) {
    return this._rec_markers_pull[r] || [];
  }, e._rec_temp = [], o = e.addEvent, e.addEvent = function(r, s, _, n, d) {
    var l = o.apply(this, arguments);
    if (l && e.getEvent(l)) {
      var u = e.getEvent(l);
      u.start_date && (u.start_date = a(u.start_date)), u.end_date && (u.end_date = a(u.end_date)), this._is_modified_occurence(u) && e._add_rec_marker(u, 1e3 * u.event_length), u.rec_type && (u.rec_pattern = u.rec_type.split("#")[0]);
    }
    return l;
  }, e.attachEvent("onEventIdChange", function(r, s) {
    if (!this._ignore_call) {
      this._ignore_call = !0, e._rec_markers[r] && (e._rec_markers[s] = e._rec_markers[r], delete e._rec_markers[r]), e._rec_markers_pull[r] && (e._rec_markers_pull[s] = e._rec_markers_pull[r], delete e._rec_markers_pull[r]);
      for (var _ = 0; _ < this._rec_temp.length; _++)
        (n = this._rec_temp[_]).event_pid == r && (n.event_pid = s, this.changeEventId(n.id, s + "#" + n.id.split("#")[1]));
      for (var _ in this._rec_markers) {
        var n;
        (n = this._rec_markers[_]).event_pid == r && (n.event_pid = s, n._pid_changed = !0);
      }
      var d = e._rec_markers[s];
      d && d._pid_changed && (delete d._pid_changed, setTimeout(function() {
        if (e.$destroyed)
          return !0;
        e.callEvent("onEventChanged", [s, e.getEvent(s)]);
      }, 1)), delete this._ignore_call;
    }
  }), e.attachEvent("onConfirmedBeforeEventDelete", function(r) {
    var s = this.getEvent(r);
    if (this._is_virtual_event(r) || this._is_modified_occurence(s) && s.rec_type && s.rec_type != "none") {
      r = r.split("#");
      var _ = this.uid(), n = r[1] ? r[1] : Math.round(s._pid_time / 1e3), d = this._copy_event(s);
      d.id = _, d.event_pid = s.event_pid || r[0];
      var l = n;
      d.event_length = l, d.rec_type = d.rec_pattern = "none", this.addEvent(d), this._add_rec_marker(d, 1e3 * l);
    } else {
      s.rec_type && this._lightbox_id && this._roll_back_dates(s);
      var u = this._get_rec_markers(r);
      for (var g in u)
        u.hasOwnProperty(g) && (r = u[g].id, this.getEvent(r) && this.deleteEvent(r, !0));
    }
    return !0;
  }), e.attachEvent("onEventDeleted", function(r, s) {
    !this._is_virtual_event(r) && this._is_modified_occurence(s) && (e._events[r] || (s.rec_type = s.rec_pattern = "none", this.setEvent(r, s)));
  }), e.attachEvent("onEventChanged", function(r, s) {
    if (this._loading)
      return !0;
    var _ = this.getEvent(r);
    if (this._is_virtual_event(r)) {
      r = r.split("#");
      var n = this.uid();
      this._not_render = !0;
      var d = this._copy_event(s);
      d.id = n, d.event_pid = r[0];
      var l = r[1];
      d.event_length = l, d.rec_type = d.rec_pattern = "", this._add_rec_marker(d, 1e3 * l), this.addEvent(d), this._not_render = !1;
    } else {
      _.start_date && (_.start_date = a(_.start_date)), _.end_date && (_.end_date = a(_.end_date)), _.rec_type && this._lightbox_id && this._roll_back_dates(_);
      var u = this._get_rec_markers(r);
      for (var g in u)
        u.hasOwnProperty(g) && (delete this._rec_markers[u[g].id], this.deleteEvent(u[g].id, !0));
      delete this._rec_markers_pull[r];
      for (var x = !1, y = 0; y < this._rendered.length; y++)
        this._rendered[y].getAttribute(this.config.event_attribute) == r && (x = !0);
      x || (this._select_id = null);
    }
    return !0;
  }), e.attachEvent("onEventAdded", function(r) {
    if (!this._loading) {
      var s = this.getEvent(r);
      s.rec_type && !s.event_length && this._roll_back_dates(s);
    }
    return !0;
  }), e.attachEvent("onEventSave", function(r, s, _) {
    return this.getEvent(r).rec_type || !s.rec_type || this._is_virtual_event(r) || (this._select_id = null), !0;
  }), e.attachEvent("onEventCreated", function(r) {
    var s = this.getEvent(r);
    return s.rec_type || (s.rec_type = s.rec_pattern = s.event_length = s.event_pid = ""), !0;
  }), e.attachEvent("onEventCancel", function(r) {
    var s = this.getEvent(r);
    s.rec_type && (this._roll_back_dates(s), this.render_view_data());
  }), e._roll_back_dates = function(r) {
    r.start_date && (r.start_date = a(r.start_date)), r.end_date && (r.end_date = a(r.end_date)), r.event_length = Math.round((r.end_date.valueOf() - r.start_date.valueOf()) / 1e3), r.end_date = r._end_date, r._start_date && (r.start_date.setMonth(0), r.start_date.setDate(r._start_date.getDate()), r.start_date.setMonth(r._start_date.getMonth()), r.start_date.setFullYear(r._start_date.getFullYear()));
  }, e._is_virtual_event = function(r) {
    return r.toString().indexOf("#") != -1;
  }, e._is_modified_occurence = function(r) {
    return r.event_pid && r.event_pid != "0";
  }, e.showLightbox_rec = e.showLightbox, e.showLightbox = function(r) {
    var s = this.locale, _ = e.config.lightbox_recurring, n = this.getEvent(r), d = n.event_pid, l = this._is_virtual_event(r);
    l && (d = r.split("#")[0]);
    var u = function(x) {
      var y = e.getEvent(x);
      return y._end_date = y.end_date, y.end_date = new Date(y.start_date.valueOf() + 1e3 * y.event_length), e.showLightbox_rec(x);
    };
    if ((d || 1 * d == 0) && n.rec_type)
      return u(r);
    if (!d || d === "0" || !s.labels.confirm_recurring || _ == "instance" || _ == "series" && !l)
      return this.showLightbox_rec(r);
    if (_ == "ask") {
      var g = this;
      e.modalbox({ text: s.labels.confirm_recurring, title: s.labels.title_confirm_recurring, width: "500px", position: "middle", buttons: [s.labels.button_edit_series, s.labels.button_edit_occurrence, s.labels.icon_cancel], callback: function(x) {
        switch (+x) {
          case 0:
            return u(d);
          case 1:
            return g.showLightbox_rec(r);
          case 2:
            return;
        }
      } });
    } else
      u(d);
  }, e.get_visible_events_rec = e.get_visible_events, e.get_visible_events = function(r) {
    for (var s = 0; s < this._rec_temp.length; s++)
      delete this._events[this._rec_temp[s].id];
    this._rec_temp = [];
    var _ = this.get_visible_events_rec(r), n = [];
    for (s = 0; s < _.length; s++)
      _[s].rec_type ? _[s].rec_pattern != "none" && this.repeat_date(_[s], n) : n.push(_[s]);
    return n;
  }, function() {
    var r = e.isOneDayEvent;
    e.isOneDayEvent = function(_) {
      return !!_.rec_type || r.call(this, _);
    };
    var s = e.updateEvent;
    e.updateEvent = function(_) {
      var n = e.getEvent(_);
      n && n.rec_type && (n.rec_pattern = (n.rec_type || "").split("#")[0]), n && n.rec_type && !this._is_virtual_event(_) ? e.update_view() : s.call(this, _);
    };
  }(), e.transponse_size = { day: 1, week: 7, month: 1, year: 12 }, e.date.day_week = function(r, s, _) {
    r.setDate(1);
    var n = e.date.month_start(new Date(r)), d = 1 * s + (_ = 7 * (_ - 1)) - r.getDay() + 1;
    r.setDate(d <= _ ? d + 7 : d);
    var l = e.date.month_start(new Date(r));
    return n.valueOf() === l.valueOf();
  }, e.transpose_day_week = function(r, s, _, n, d) {
    for (var l = (r.getDay() || (e.config.start_on_monday ? 7 : 0)) - _, u = 0; u < s.length; u++)
      if (s[u] > l)
        return r.setDate(r.getDate() + 1 * s[u] - l - (n ? _ : d));
    this.transpose_day_week(r, s, _ + n, null, _);
  }, e.transpose_type = function(r) {
    var s = "transpose_" + r;
    if (!this.date[s]) {
      var _ = r.split("_"), n = "add_" + r, d = this.transponse_size[_[0]] * _[1];
      if (_[0] == "day" || _[0] == "week") {
        var l = null;
        if (_[4] && (l = _[4].split(","), e.config.start_on_monday)) {
          for (var u = 0; u < l.length; u++)
            l[u] = 1 * l[u] || 7;
          l.sort();
        }
        this.date[s] = function(g, x) {
          var y = Math.floor((x.valueOf() - g.valueOf()) / (864e5 * d));
          return y > 0 && g.setDate(g.getDate() + y * d), l && e.transpose_day_week(g, l, 1, d), g;
        }, this.date[n] = function(g, x) {
          var y = new Date(g.valueOf());
          if (l)
            for (var h = 0; h < x; h++)
              e.transpose_day_week(y, l, 0, d);
          else
            y.setDate(y.getDate() + x * d);
          return y;
        };
      } else
        _[0] != "month" && _[0] != "year" || (this.date[s] = function(g, x, y) {
          var h = Math.ceil((12 * x.getFullYear() + 1 * x.getMonth() + 1 - (12 * g.getFullYear() + 1 * g.getMonth() + 1)) / d - 1);
          return h >= 0 && (g.setDate(1), g.setMonth(g.getMonth() + h * d)), e.date[n](g, 0, y);
        }, this.date[n] = function(g, x, y, h) {
          if (h ? h++ : h = 1, h > 12)
            return null;
          var v = new Date(g.valueOf());
          v.setDate(1), v.setMonth(v.getMonth() + x * d);
          var c = v.getMonth(), p = v.getFullYear();
          v.setDate(y.start_date.getDate()), _[3] && e.date.day_week(v, _[2], _[3]);
          var m = e.config.recurring_overflow_instances;
          return v.getMonth() != c && m != "none" && (v = m === "lastDay" ? new Date(p, c + 1, 0, v.getHours(), v.getMinutes(), v.getSeconds(), v.getMilliseconds()) : e.date[n](new Date(p, c + 1, 0), x || 1, y, h)), v;
        });
    }
  }, e.repeat_date = function(r, s, _, n, d, l) {
    n = n || this._min_date, d = d || this._max_date;
    var u = l || -1, g = new Date(r.start_date.valueOf()), x = g.getHours(), y = 0;
    for (!r.rec_pattern && r.rec_type && (r.rec_pattern = r.rec_type.split("#")[0]), this.transpose_type(r.rec_pattern), g = e.date["transpose_" + r.rec_pattern](g, n, r); g && (g < r.start_date || e._fix_daylight_saving_date(g, n, r, g, new Date(g.valueOf() + 1e3 * r.event_length)).valueOf() <= n.valueOf() || g.valueOf() + 1e3 * r.event_length <= n.valueOf()); )
      g = this.date["add_" + r.rec_pattern](g, 1, r);
    for (; g && g < d && g < r.end_date && (u < 0 || y < u); ) {
      g.setHours(x);
      var h = e.config.occurrence_timestamp_in_utc ? Date.UTC(g.getFullYear(), g.getMonth(), g.getDate(), g.getHours(), g.getMinutes(), g.getSeconds()) : g.valueOf(), v = this._get_rec_marker(h, r.id);
      if (v)
        _ && (v.rec_type != "none" && y++, s.push(v));
      else {
        var c = new Date(g.valueOf() + 1e3 * r.event_length), p = this._copy_event(r);
        if (p.text = r.text, p.start_date = g, p.event_pid = r.id, p.id = r.id + "#" + Math.round(h / 1e3), p.end_date = c, p.end_date = e._fix_daylight_saving_date(p.start_date, p.end_date, r, g, p.end_date), p._timed = this.isOneDayEvent(p), !p._timed && !this._table_view && !this.config.multi_day)
          return;
        s.push(p), _ || (this._events[p.id] = p, this._rec_temp.push(p)), y++;
      }
      g = this.date["add_" + r.rec_pattern](g, 1, r);
    }
  }, e._fix_daylight_saving_date = function(r, s, _, n, d) {
    var l = r.getTimezoneOffset() - s.getTimezoneOffset();
    return l ? l > 0 ? new Date(n.valueOf() + 1e3 * _.event_length - 60 * l * 1e3) : new Date(s.valueOf() - 60 * l * 1e3) : new Date(d.valueOf());
  }, e.getRecDates = function(r, s) {
    var _ = typeof r == "object" ? r : e.getEvent(r), n = [];
    if (s = s || 100, !_.rec_type)
      return [{ start_date: _.start_date, end_date: _.end_date }];
    if (_.rec_type == "none")
      return [];
    e.repeat_date(_, n, !0, _.start_date, _.end_date, s);
    for (var d = [], l = 0; l < n.length; l++)
      n[l].rec_type != "none" && d.push({ start_date: n[l].start_date, end_date: n[l].end_date });
    return d;
  }, e.getEvents = function(r, s) {
    var _ = [];
    for (var n in this._events) {
      var d = this._events[n];
      if (d && d.start_date < s && d.end_date > r)
        if (d.rec_pattern) {
          if (d.rec_pattern == "none")
            continue;
          var l = [];
          this.repeat_date(d, l, !0, r, s);
          for (var u = 0; u < l.length; u++)
            !l[u].rec_pattern && l[u].start_date < s && l[u].end_date > r && !this._rec_markers[l[u].id] && _.push(l[u]);
        } else
          this._is_virtual_event(d.id) || _.push(d);
    }
    return _;
  }, e.config.repeat_date = "%m.%d.%Y", e.config.lightbox.sections = [{ name: "description", map_to: "text", type: "textarea", focus: !0 }, { name: "recurring", type: "recurring", map_to: "rec_type", button: "recurring" }, { name: "time", height: 72, type: "time", map_to: "auto" }], e._copy_dummy = function(r) {
    var s = new Date(this.start_date), _ = new Date(this.end_date);
    this.start_date = s, this.end_date = _, this.event_length = this.event_pid = this.rec_pattern = this.rec_type = null;
  }, e.config.include_end_by = !1, e.config.lightbox_recurring = "ask", e.attachEvent("onClearAll", function() {
    e._rec_markers = {}, e._rec_markers_pull = {}, e._rec_temp = [];
  });
}, serialize: function(e) {
  const i = na(e);
  e.data_attributes = function() {
    var t = [], a = e._helpers.formatDate, o = i();
    for (var r in o) {
      var s = o[r];
      for (var _ in s)
        _.substr(0, 1) != "_" && t.push([_, _ == "start_date" || _ == "end_date" ? a : null]);
      break;
    }
    return t;
  }, e.toXML = function(t) {
    var a = [], o = this.data_attributes(), r = i();
    for (var s in r) {
      var _ = r[s];
      a.push("<event>");
      for (var n = 0; n < o.length; n++)
        a.push("<" + o[n][0] + "><![CDATA[" + (o[n][1] ? o[n][1](_[o[n][0]]) : _[o[n][0]]) + "]]></" + o[n][0] + ">");
      a.push("</event>");
    }
    return (t || "") + "<data>" + a.join(`
`) + "</data>";
  }, e._serialize_json_value = function(t) {
    return t === null || typeof t == "boolean" ? t = "" + t : (t || t === 0 || (t = ""), t = '"' + t.toString().replace(/\n/g, "").replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"'), t;
  }, e.toJSON = function() {
    return JSON.stringify(this.serialize());
  }, e.toICal = function(t) {
    var a = e.date.date_to_str("%Y%m%dT%H%i%s"), o = e.date.date_to_str("%Y%m%d"), r = [], s = i();
    for (var _ in s) {
      var n = s[_];
      r.push("BEGIN:VEVENT"), n._timed && (n.start_date.getHours() || n.start_date.getMinutes()) ? r.push("DTSTART:" + a(n.start_date)) : r.push("DTSTART:" + o(n.start_date)), n._timed && (n.end_date.getHours() || n.end_date.getMinutes()) ? r.push("DTEND:" + a(n.end_date)) : r.push("DTEND:" + o(n.end_date)), r.push("SUMMARY:" + n.text), r.push("END:VEVENT");
    }
    return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//dhtmlXScheduler//NONSGML v2.2//EN
DESCRIPTION:` + (t || "") + `
` + r.join(`
`) + `
END:VCALENDAR`;
  };
}, timeline: function(e) {
  function i() {
    var t = document.createElement("p");
    t.style.width = "100%", t.style.height = "200px";
    var a = document.createElement("div");
    a.style.position = "absolute", a.style.top = "0px", a.style.left = "0px", a.style.visibility = "hidden", a.style.width = "200px", a.style.height = "150px", a.style.overflow = "hidden", a.appendChild(t), document.body.appendChild(a);
    var o = t.offsetWidth;
    a.style.overflow = "scroll";
    var r = t.offsetWidth;
    return o == r && (r = a.clientWidth), document.body.removeChild(a), o - r;
  }
  e.ext.timeline = { renderCells: function(t, a, o) {
    if (!t || !t.length)
      return;
    const r = [];
    for (let s = 0; s < t.length; s++) {
      const _ = t[s];
      let n = "";
      _.$width && (n = "width:" + _.$width + "px;");
      let d = o;
      _.css && (d += " " + _.css), s === 0 && (d += " " + o + "_first"), s === t.length - 1 && (d += " " + o + "_last");
      const l = a(_) || "";
      r.push(`<div class='${d}' style='${n}'><div class='dhx_timeline_label_content_wrapper'>${l}</div></div>`);
    }
    return r.join("");
  }, renderHeading: function() {
    return this.renderCells(this.columns, function(t) {
      return t.label;
    }, "dhx_timeline_label_column dhx_timeline_label_column_header");
  }, renderColumns: function(t) {
    return this.renderCells(this.columns, function(a) {
      return a.template && a.template.call(self, t) || "";
    }, "dhx_timeline_label_column");
  }, scrollTo: function(t) {
    if (t) {
      var a;
      a = t.date ? t.date : t.left ? t.left : t;
      var o, r = -1;
      if (t.section ? r = this.getSectionTop(t.section) : t.top && (r = t.top), o = typeof a == "number" ? a : this.posFromDate(a), e.config.rtl) {
        var s = +e.$container.querySelector(".dhx_timeline_label_wrapper").style.height.replace("px", ""), _ = this._section_height[this.y_unit.length] + this._label_rows[this._label_rows.length - 1].top;
        this.scrollHelper.getMode() == this.scrollHelper.modes.minMax && (_ > s || this.render == "tree") && (o -= i());
      }
      var n = e.$container.querySelector(".dhx_timeline_data_wrapper");
      this.scrollable || (n = e.$container.querySelector(".dhx_cal_data")), this.scrollable && this.scrollHelper.setScrollValue(n, o), r >= 0 && (n.scrollTop = r);
    }
  }, getScrollPosition: function() {
    return { left: this._x_scroll || 0, top: this._y_scroll || 0 };
  }, posFromDate: function(t) {
    return e._timeline_getX({ start_date: t }, !1, this) - 1;
  }, dateFromPos: function(t) {
    return e._timeline_drag_date(this, t);
  }, sectionFromPos: function(t) {
    var a = { y: t };
    return e._resolve_timeline_section(this, a), a.section;
  }, resolvePosition: function(t) {
    var a = { date: null, section: null };
    return t.left && (a.date = this.dateFromPos(t.left)), t.top && (a.section = this.sectionFromPos(t.top)), a;
  }, getSectionHeight: function(t) {
    return this._section_height[t];
  }, getSectionTop: function(t) {
    return this._rowStats[t].top;
  }, getEventTop: function(t) {
    var a = this.getEventHeight(t), o = t._sorder || 0, r = 1 + o * (a - 3) + (o ? 2 * o : 0);
    return e.config.cascade_event_display && (r = 1 + o * e.config.cascade_event_margin + (o ? 2 * o : 0)), r;
  }, getEventHeight: function(t) {
    var a = this, o = t[a.y_property], r = a.event_dy;
    const s = a.order[o];
    return a.event_dy == "full" && (a.section_autoheight ? (e._timeline_get_cur_row_stats(this, s), r = a.getSectionHeight(o) - 6) : r = a.dy - 3), a.resize_events && (r = Math.max(Math.floor(r / (t._count || 1)), a.event_min_dy)), r;
  } }, e._temp_matrix_scope = function() {
    function t(c, p) {
      if (p = p || [], c.children)
        for (var m = 0; m < c.children.length; m++)
          p.push(c.children[m].key), t(c.children[m], p);
      return p;
    }
    function a(c, p) {
      var m = p.order[c];
      return m === void 0 && (m = "$_" + c), m;
    }
    function o(c, p) {
      if (p[c.key] = c, c.children)
        for (var m = 0; m < c.children.length; m++)
          o(c.children[m], p);
    }
    function r(c, p) {
      for (var m, b = [], D = 0; D < p.y_unit.length; D++)
        b[D] = [];
      b[m] || (b[m] = []);
      var k = function($) {
        for (var O = {}, z = $.y_unit_original || $.y_unit, P = 0; P < z.length; P++)
          o(z[P], O);
        return O;
      }(p), S = p.render == "tree";
      function f($, O, z, P) {
        $[O] || ($[O] = []);
        for (var q = z; q <= P; q++)
          $[O][q] || ($[O][q] = []), $[O][q].push(E);
      }
      S && (b.$tree = {});
      var w = p.y_property;
      for (D = 0; D < c.length; D++) {
        var E = c[D], M = E[w];
        m = a(M, p);
        var N = e._get_date_index(p, E.start_date), T = e._get_date_index(p, E.end_date);
        E.end_date.valueOf() == p._trace_x[T].valueOf() && (T -= 1), b[m] || (b[m] = []), f(b, m, N, T);
        var C = k[M];
        if (S && C && C.$parent)
          for (var A = {}; C.$parent; ) {
            if (A[C.key])
              throw new Error("Invalid sections tree. Section `{key:'" + C.key + "', label:'" + C.label + "'}` has the same key as one of its parents. Make sure all sections have unique keys");
            A[C.key] = !0;
            var H = k[C.$parent];
            f(b.$tree, H.key, N, T), C = H;
          }
      }
      return b;
    }
    e.matrix = {}, e._merge = function(c, p) {
      for (var m in p)
        c[m] === void 0 && (c[m] = p[m]);
    }, e.createTimelineView = function(c) {
      e._merge(c, { scrollHelper: Pn(), column_width: 100, autoscroll: { range_x: 200, range_y: 100, speed_x: 20, speed_y: 10 }, _is_new_view: !0, _section_autowidth: !0, _x_scroll: 0, _y_scroll: 0, _h_cols: {}, _label_rows: [], section_autoheight: !0, layout: "timeline", name: "matrix", x: "time", y: "time", x_step: 1, x_unit: "hour", y_unit: "day", y_step: 1, x_start: 0, x_size: 24, y_start: 0, y_size: 7, x_date: e.config.hour_date, render: "cell", dx: 200, dy: 50, event_dy: e.xy.bar_height, event_min_dy: e.xy.bar_height, resize_events: !0, fit_events: !0, fit_events_offset: 0, show_unassigned: !1, second_scale: !1, round_position: !1, _logic: function(S, f, w) {
        var E = {};
        return e.checkEvent("onBeforeSectionRender") && (E = e.callEvent("onBeforeSectionRender", [S, f, w])), E;
      } }), c._original_x_start = c.x_start, c.x_unit != "day" && (c.first_hour = c.last_hour = 0), c._start_correction = c.first_hour ? 60 * c.first_hour * 60 * 1e3 : 0, c._end_correction = c.last_hour ? 60 * (24 - c.last_hour) * 60 * 1e3 : 0, e.checkEvent("onTimelineCreated") && e.callEvent("onTimelineCreated", [c]), it(c), e.attachEvent("onDestroy", function() {
        c.detachAllEvents();
      });
      var p = e.render_data;
      e.render_data = function(S, f) {
        if (this._mode != c.name)
          return p.apply(this, arguments);
        if (!f || c.show_unassigned && !e.getState().drag_id || c.render == "cell")
          e._renderMatrix.call(c, !0, !0);
        else {
          for (var w = {}, E = 0; E < S.length; E++) {
            var M = S[E].id;
            w[M] || (w[M] = !0, this.clear_event(M));
          }
          for (E = 0; E < S.length; E++)
            this.render_timeline_event.call(this.matrix[this._mode], S[E], !0);
        }
      }, e.matrix[c.name] = c, e.templates[c.name + "_cell_value"] = function(S) {
        return S ? S.length : "";
      }, e.templates[c.name + "_cell_class"] = function(S) {
        return "";
      }, e.templates[c.name + "_second_scalex_class"] = function(S) {
        return "";
      }, e.templates[c.name + "_row_class"] = function(S, f) {
        return f.folder_events_available && S.children ? "folder" : "";
      }, e.templates[c.name + "_scaley_class"] = function(S, f, w) {
        return "";
      }, c.attachEvent("onBeforeRender", function() {
        return c.columns && c.columns.length && function(S, f) {
          var w = f.dx, E = 0, M = [];
          S.forEach(function(A) {
            A.width ? (E += A.width, A.$width = A.width) : M.push(A);
          });
          var N = !1, T = w - E;
          (T < 0 || M.length === 0) && (N = !0);
          var C = M.length;
          M.forEach(function(A) {
            A.$width = Math.max(Math.floor(T / C), 20), T -= A.$width, E += A.$width, C--;
          }), N && (f.dx = E);
        }(c.columns, c), !0;
      }), c.renderColumns = c.renderColumns || e.ext.timeline.renderColumns.bind(c), c.renderHeading = c.renderHeading || e.ext.timeline.renderHeading.bind(c), c.renderCells = c.renderCells || e.ext.timeline.renderCells.bind(c), e.templates[c.name + "_scale_label"] = function(S, f, w) {
        return c.columns && c.columns.length ? c.renderColumns(w) : f;
      }, e.templates[c.name + "_scale_header"] = function(S) {
        return c.columns ? S.renderHeading(S) : e.locale.labels[c.name + "_scale_header"] || "";
      }, e.templates[c.name + "_tooltip"] = function(S, f, w) {
        return w.text;
      }, e.templates[c.name + "_date"] = function(S, f) {
        return S.getDay() == f.getDay() && f - S < 864e5 || +S == +e.date.date_part(new Date(f)) || +e.date.add(S, 1, "day") == +f && f.getHours() === 0 && f.getMinutes() === 0 ? e.templates.day_date(S) : S.getDay() != f.getDay() && f - S < 864e5 ? e.templates.day_date(S) + " &ndash; " + e.templates.day_date(f) : e.templates.week_date(S, f);
      };
      let m = c.x_date || e.config.hour_date, b = null;
      e.templates[c.name + "_scale_date"] = function(S) {
        return m === (c.x_date || e.config.hour_date) && b || (m = c.x_date || e.config.hour_date, b = e.date.date_to_str(m)), b(S);
      };
      let D = c.second_scale && c.second_scale.x_date ? c.second_scale.x_date : e.config.hour_date, k = null;
      e.templates[c.name + "_second_scale_date"] = function(S) {
        return D === (c.second_scale.x_date || e.config.hour_date) && k || (D = c.second_scale && c.second_scale.x_date ? c.second_scale.x_date : e.config.hour_date, k = e.date.date_to_str(D)), k(S);
      }, e.date["add_" + c.name + "_private"] = function(S, f) {
        var w = f, E = c.x_unit;
        if (c.x_unit == "minute" || c.x_unit == "hour") {
          var M = w;
          c.x_unit == "hour" && (M *= 60), M % 1440 || (w = M / 1440, E = "day");
        }
        return e.date.add(S, w, E);
      }, e.date["add_" + c.name] = function(S, f, w) {
        var E = e.date["add_" + c.name + "_private"](S, (c.x_length || c.x_size) * c.x_step * f);
        if (c.x_unit == "minute" || c.x_unit == "hour") {
          var M = c.x_length || c.x_size, N = c.x_unit == "hour" ? 60 * c.x_step : c.x_step;
          if (N * M % 1440)
            if (+e.date.date_part(new Date(S)) == +e.date.date_part(new Date(E)))
              c.x_start += f * M;
            else {
              var T = 1440 / (M * N) - 1, C = Math.round(T * M);
              c.x_start = f > 0 ? c.x_start - C : C + c.x_start;
            }
        }
        return E;
      }, e.date[c.name + "_start"] = function(S) {
        var f = (e.date[c.x_unit + "_start"] || e.date.day_start).call(e.date, S), w = f.getTimezoneOffset(), E = (f = e.date.add(f, c.x_step * c.x_start, c.x_unit)).getTimezoneOffset();
        return w != E && f.setTime(f.getTime() + 6e4 * (E - w)), f;
      }, c._smartRenderingEnabled = function() {
        var S = null;
        (this.scrollable || this.smart_rendering) && (S = e._timeline_smart_render.getViewPort(this.scrollHelper, this._sch_height));
        var f = !!S;
        return !!(this.scrollable ? this.smart_rendering !== !1 && f : this.smart_rendering && f);
      }, c.scrollTo = c.scrollTo || e.ext.timeline.scrollTo.bind(c), c.getScrollPosition = c.getScrollPosition || e.ext.timeline.getScrollPosition.bind(c), c.posFromDate = c.posFromDate || e.ext.timeline.posFromDate.bind(c), c.dateFromPos = c.dateFromPos || e.ext.timeline.dateFromPos.bind(c), c.sectionFromPos = c.sectionFromPos || e.ext.timeline.sectionFromPos.bind(c), c.resolvePosition = c.resolvePosition || e.ext.timeline.resolvePosition.bind(c), c.getSectionHeight = c.getSectionHeight || e.ext.timeline.getSectionHeight.bind(c), c.getSectionTop = c.getSectionTop || e.ext.timeline.getSectionTop.bind(c), c.getEventTop = c.getEventTop || e.ext.timeline.getEventTop.bind(c), c.getEventHeight = c.getEventHeight || e.ext.timeline.getEventHeight.bind(c), c.selectEvents = e.bind(function(S) {
        var f = S.section, w = S.date, E = S.selectNested;
        return w ? function(M, N, T, C) {
          var A = e._timeline_smart_render.getPreparedEvents(C), H = [], $ = [], O = C.order[M], z = C.y_unit[O];
          if (!z)
            return [];
          var P = e._get_date_index(C, N);
          return A.$matrix ? (H = A.$matrix[O][P] || [], T && A.$matrix.$tree && A.$matrix.$tree[z.key] && ($ = A.$matrix.$tree[z.key][P] || []), H.concat($)) : A[O] || [];
        }(f, w, E, this) : f ? function(M, N, T) {
          var C = e._timeline_smart_render.getPreparedEvents(T), A = T.order[M], H = T.y_unit[A];
          if (!H)
            return [];
          var $ = [M];
          N && t(H, $);
          for (var O = [], z = 0; z < $.length; z++)
            if ((A = T.order[$[z]]) !== void 0 && C[A])
              O = O.concat(C[A]);
            else if (C.undefined)
              for (var P = 0; P < C.undefined.length; P++) {
                var q = C.undefined[P];
                q[T.y_property] == $[z] && O.push(q);
              }
          return O;
        }(f, E, this) : void 0;
      }, c), c.setRange = e.bind(function(S, f) {
        var w = e.date[this.name + "_start"](new Date(S)), E = function(M, N, T) {
          for (var C = 0, A = e.date[T.name + "_start"](new Date(M)), H = T.x_step, $ = T.x_unit; A < N; )
            C++, A = e.date.add(A, H, $);
          return C;
        }(S, f, this);
        this.x_size = E, e.setCurrentView(w, this.name);
      }, c), e.callEvent("onOptionsLoad", [c]), e[c.name + "_view"] = function(S) {
        S ? e._set_timeline_dates(c) : e._renderMatrix.apply(c, arguments);
      }, e["mouse_" + c.name] = function(S) {
        var f = this._drag_event;
        if (this._drag_id && (f = this.getEvent(this._drag_id)), c.scrollable && !S.converted) {
          if (S.converted = 1, S.x += -c.dx + c._x_scroll, e.config.rtl) {
            var w = +e.$container.querySelector(".dhx_timeline_label_wrapper").style.height.replace("px", ""), E = c._section_height[c.y_unit.length] + c._label_rows[c._label_rows.length - 1].top;
            S.x += e.xy.scale_width, c.scrollHelper.getMode() == c.scrollHelper.modes.minMax && (E > w || c.render == "tree") && (S.x += i());
          }
          S.y += c._y_scroll;
        } else
          e.config.rtl ? S.x -= c.dx - e.xy.scale_width : S.x -= c.dx;
        var M = e._timeline_drag_date(c, S.x);
        if (S.x = 0, S.force_redraw = !0, S.custom = !0, this._drag_mode == "move" && this._drag_id && this._drag_event) {
          f = this.getEvent(this._drag_id);
          var N = this._drag_event;
          if (S._ignores = this._ignores_detected || c._start_correction || c._end_correction, N._move_delta === void 0 && (N._move_delta = (f.start_date - M) / 6e4, this.config.preserve_length && S._ignores && (N._move_delta = this._get_real_event_length(f.start_date, M, c), N._event_length = this._get_real_event_length(f.start_date, f.end_date, c))), this.config.preserve_length && S._ignores) {
            var T = this._get_fictional_event_length(M, N._move_delta, c, !0);
            M = new Date(M - T);
          } else
            M = e.date.add(M, N._move_delta, "minute");
        }
        if (this._drag_mode == "resize" && f && (this.config.timeline_swap_resize && this._drag_id && (this._drag_from_start && +M > +f.end_date ? this._drag_from_start = !1 : !this._drag_from_start && +M < +f.start_date && (this._drag_from_start = !0)), S.resize_from_start = this._drag_from_start, !this.config.timeline_swap_resize && this._drag_id && this._drag_from_start && +M >= +e.date.add(f.end_date, -e.config.time_step, "minute") && (M = e.date.add(f.end_date, -e.config.time_step, "minute"))), c.round_position)
          switch (this._drag_mode) {
            case "move":
              this.config.preserve_length || (M = e._timeline_get_rounded_date.call(c, M, !1), c.x_unit == "day" && (S.custom = !1));
              break;
            case "resize":
              this._drag_event && (this._drag_event._resize_from_start !== null && this._drag_event._resize_from_start !== void 0 || (this._drag_event._resize_from_start = S.resize_from_start), S.resize_from_start = this._drag_event._resize_from_start, M = e._timeline_get_rounded_date.call(c, M, !this._drag_event._resize_from_start));
          }
        this._resolve_timeline_section(c, S), S.section && this._update_timeline_section({ pos: S, event: this.getEvent(this._drag_id), view: c }), S.y = Math.round((this._correct_shift(M, 1) - this._min_date) / (6e4 * this.config.time_step)), S.shift = this.config.time_step, c.round_position && this._drag_mode == "new-size" && M <= this._drag_start && (S.shift = e.date.add(this._drag_start, c.x_step, c.x_unit) - this._drag_start);
        var C = this._is_pos_changed(this._drag_pos, S);
        return this._drag_pos && C && (this._drag_event._dhx_changed = !0), C || this._drag_pos.has_moved || (S.force_redraw = !1), S;
      };
    }, e._prepare_timeline_events = function(c) {
      var p = [];
      if (c.render == "cell")
        p = e._timeline_trace_events.call(c);
      else {
        for (var m = e.get_visible_events(), b = c.order, D = 0; D < m.length; D++) {
          var k = m[D], S = k[c.y_property], f = c.order[S];
          if (c.show_unassigned && !S) {
            for (var w in b)
              if (b.hasOwnProperty(w)) {
                p[f = b[w]] || (p[f] = []);
                var E = e._lame_copy({}, k);
                E[c.y_property] = w, p[f].push(E);
                break;
              }
          } else
            p[f] || (p[f] = []), p[f].push(k);
        }
        p.$matrix = e._timeline_trace_events.call(c);
      }
      return p;
    }, e._populate_timeline_rendered = function(c) {
      e._reset_rendered_events();
      const p = c.querySelector(".dhx_timeline_data_col"), m = Array.prototype.slice.call(p.children);
      e._timeline_smart_render && e._timeline_smart_render._rendered_events_cache && (e._timeline_smart_render._rendered_events_cache = []), m.forEach(function(b) {
        const D = Number(b.getAttribute("data-section-index"));
        Array.prototype.slice.call(b.children).forEach(function(k) {
          const S = k.getAttribute(e.config.event_attribute);
          if (S && (e._rendered.push(k), e._timeline_smart_render && e._timeline_smart_render._rendered_events_cache)) {
            const f = e._timeline_smart_render._rendered_events_cache;
            f[D] || (f[D] = []), f[D].push(S);
          }
        });
      });
    }, e.render_timeline_event = function(c, p) {
      var m = c[this.y_property];
      if (!m)
        return "";
      var b = c._sorder, D = e._timeline_getX(c, !1, this), k = e._timeline_getX(c, !0, this), S = e._get_timeline_event_height ? e._get_timeline_event_height(c, this) : this.getEventHeight(c), f = S - 2;
      if (!c._inner && this.event_dy == "full") {
        var w = c._count - b;
        w == 0 && (w = 1), f = (f + 1) * w - 2;
      }
      var E = e._get_timeline_event_y ? e._get_timeline_event_y(c._sorder, S) : this.getEventTop(c), M = S + E + 2;
      (!this._events_height[m] || this._events_height[m] < M) && (this._events_height[m] = M);
      var N = e.templates.event_class(c.start_date, c.end_date, c);
      N = "dhx_cal_event_line " + (N || ""), e.getState().select_id == c.id && (N += " dhx_cal_event_selected"), c._no_drag_move && (N += " no_drag_move");
      var T = c.color ? "--dhx-scheduler-event-background:" + c.color + ";" : "", C = c.textColor ? "--dhx-scheduler-event-color:" + c.textColor + ";" : "", A = e.templates.event_bar_text(c.start_date, c.end_date, c);
      const H = Math.max(0, k - D);
      H < 70 && (N += " dhx_cal_event--small"), H < 40 && (N += " dhx_cal_event--xsmall");
      var $ = "<div " + e._waiAria.eventBarAttrString(c) + " event_id='" + c.id + "' " + e.config.event_attribute + "='" + c.id + "' class='" + N + "' style='" + T + C + "position:absolute; top:" + E + "px; height: " + f + "px; " + (e.config.rtl ? "right:" : "left:") + D + "px; width:" + H + "px;" + (c._text_style || "") + "'>";
      if (e.config.drag_resize && !e.config.readonly) {
        var O = "dhx_event_resize", z = f + 1, P = "<div class='" + O + " " + O + "_start' style='height: " + z + "px;'></div>", q = "<div class='" + O + " " + O + "_end' style='height: " + z + "px;'></div>";
        $ += (c._no_resize_start ? "" : P) + (c._no_resize_end ? "" : q);
      }
      if ($ += A + "</div>", !p)
        return $;
      var V = document.createElement("div");
      V.innerHTML = $;
      var F = this._scales[m];
      F && (e._rendered.push(V.firstChild), F.appendChild(V.firstChild));
    };
    var s = function(c) {
      return String(c).replace(/'/g, "&apos;").replace(/"/g, "&quot;");
    };
    function _(c) {
      return c.height && !isNaN(Number(c.height));
    }
    function n(c) {
      return e._helpers.formatDate(c);
    }
    function d(c, p) {
      var m = c.querySelector(".dhx_timeline_data_wrapper");
      return p.scrollable || (m = e.$container.querySelector(".dhx_cal_data")), m;
    }
    function l() {
      return e.$container.querySelector(".dhx_cal_data .dhx_timeline_label_col");
    }
    e._timeline_trace_events = function() {
      return r(e.get_visible_events(), this);
    }, e._timeline_getX = function(c, p, m) {
      var b = 0, D = m._step, k = m.round_position, S = 0, f = p ? c.end_date : c.start_date;
      m.x_unit == "month" && (D = 24 * new Date(new Date(f).getFullYear(), new Date(f).getMonth() + 1, 0).getDate() * 60 * 60 * 1e3 / e._cols[0]), f.valueOf() > e._max_date.valueOf() && (f = e._max_date);
      var w = f - e._min_date_timeline;
      if (w > 0) {
        var E = e._get_date_index(m, f);
        e._ignores[E] && (k = !0);
        for (var M = 0; M < E; M++)
          b += e._cols[M];
        var N = e._timeline_get_rounded_date.apply(m, [f, !1]);
        k ? +f > +N && p && (S = e._cols[E]) : (w = f - N, m.first_hour || m.last_hour ? ((w -= m._start_correction) < 0 && (w = 0), (S = Math.round(w / D)) > e._cols[E] && (S = e._cols[E])) : S = Math.round(w / D));
      }
      return b += p && (w === 0 || k) ? S - 1 : S;
    }, e._timeline_get_rounded_date = function(c, p) {
      var m = e._get_date_index(this, c), b = this._trace_x[m];
      return p && +c != +this._trace_x[m] && (b = this._trace_x[m + 1] ? this._trace_x[m + 1] : e.date.add(this._trace_x[m], this.x_step, this.x_unit)), new Date(b);
    }, e._timeline_skip_ignored = function(c) {
      if (e._ignores_detected)
        for (var p, m, b, D, k = 0; k < c.length; k++) {
          for (D = c[k], b = !1, p = e._get_date_index(this, D.start_date), m = e._get_date_index(this, D.end_date); p < m; ) {
            if (!e._ignores[p]) {
              b = !0;
              break;
            }
            p++;
          }
          b || p != m || e._ignores[m] || +D.end_date > +this._trace_x[m] && (b = !0), b || (c.splice(k, 1), k--);
        }
    }, e._timeline_calculate_event_positions = function(c) {
      if (c && this.render != "cell") {
        e._timeline_skip_ignored.call(this, c), c.sort(this.sort || function(O, z) {
          return O.start_date.valueOf() == z.start_date.valueOf() ? O.end_date.valueOf() > z.end_date.valueOf() ? -1 : 1 : O.start_date > z.start_date ? 1 : -1;
        });
        for (var p = [], m = c.length, b = -1, D = null, k = 0; k < m; k++) {
          var S = c[k];
          S._inner = !1;
          for (var f = this.round_position ? e._timeline_get_rounded_date.apply(this, [S.start_date, !1]) : S.start_date; p.length && p[p.length - 1].end_date.valueOf() <= f.valueOf(); )
            p.splice(p.length - 1, 1);
          for (var w = !1, E = 0; E < p.length; E++) {
            var M = p[E];
            if (M.end_date.valueOf() <= f.valueOf()) {
              w = !0, S._sorder = M._sorder, p.splice(E, 1), S._inner = !0;
              break;
            }
          }
          if (p.length && (p[p.length - 1]._inner = !0), !w)
            if (p.length)
              if (p.length <= p[p.length - 1]._sorder) {
                if (p[p.length - 1]._sorder)
                  for (var N = 0; N < p.length; N++) {
                    for (var T = !1, C = 0; C < p.length; C++)
                      if (p[C]._sorder == N) {
                        T = !0;
                        break;
                      }
                    if (!T) {
                      S._sorder = N;
                      break;
                    }
                  }
                else
                  S._sorder = 0;
                S._inner = !0;
              } else {
                for (var A = p[0]._sorder, H = 1; H < p.length; H++)
                  p[H]._sorder > A && (A = p[H]._sorder);
                S._sorder = A + 1, b < S._sorder && (b = S._sorder, D = S), S._inner = !1;
              }
            else
              S._sorder = 0;
          p.push(S), p.length > (p.max_count || 0) ? (p.max_count = p.length, S._count = p.length) : S._count = S._count ? S._count : 1;
        }
        for (var $ = 0; $ < c.length; $++)
          c[$]._count = p.max_count, e._register_copy && e._register_copy(c[$]);
        (D || c[0]) && e.render_timeline_event.call(this, D || c[0], !1);
      }
    }, e._timeline_get_events_html = function(c) {
      var p = "";
      if (c && this.render != "cell")
        for (var m = 0; m < c.length; m++)
          p += e.render_timeline_event.call(this, c[m], !1);
      return p;
    }, e._timeline_update_events_html = function(c) {
      var p = "";
      if (c && this.render != "cell") {
        var m = e.getView(), b = {};
        c.forEach(function(k) {
          var S, f;
          b[S = k.id, f = k[m.y_property], S + "_" + f] = !0;
        });
        for (var D = 0; D < c.length; D++)
          p += e.render_timeline_event.call(this, c[D], !1);
      }
      return p;
    }, e._timeline_get_block_stats = function(c, p) {
      var m = {};
      return p._sch_height = c.offsetHeight, m.style_data_wrapper = (e.config.rtl ? "padding-right:" : "padding-left:") + p.dx + "px;", m.style_label_wrapper = "width: " + p.dx + "px;", p.scrollable ? (m.style_data_wrapper += "height:" + (p._sch_height - 1) + "px;", p.html_scroll_width === void 0 && (p.html_scroll_width = i()), p._section_autowidth ? p.custom_scroll_width = 0 : p.custom_scroll_width = p.html_scroll_width, m.style_label_wrapper += "height:" + (p._sch_height - 1 - p.custom_scroll_width) + "px;") : (m.style_data_wrapper += "height:" + (p._sch_height - 1) + "px;", m.style_label_wrapper += "height:" + (p._sch_height - 1) + "px;overflow:visible;"), m;
    }, e._timeline_get_cur_row_stats = function(c, p) {
      var m = c.y_unit[p], b = c._logic(c.render, m, c);
      if (e._merge(b, { height: c.dy }), c.section_autoheight && !_(m)) {
        var D = function(f, w) {
          var E = 0, M = f.y_unit.length, N = 0;
          return f.y_unit.forEach(function(T) {
            _(T) && (E += Number(T.height), N += Number(T.height), M--);
          }), { totalHeight: E += M * w, rowsWithDefaultHeight: M, totalCustomHeight: N };
        }(c, b.height), k = c.scrollable ? c._sch_height - e.xy.scroll_width : c._sch_height;
        D.totalHeight < k && D.rowsWithDefaultHeight > 0 && (b.height = Math.max(b.height, Math.floor((k - 1 - D.totalCustomHeight) / D.rowsWithDefaultHeight)));
      }
      if (_(m) && (b.height = Number(m.height)), c._section_height[m.key] = b.height, !b.td_className) {
        b.td_className = "dhx_matrix_scell";
        var S = e.templates[c.name + "_scaley_class"](c.y_unit[p].key, c.y_unit[p].label, c.y_unit[p]);
        S && (b.td_className += " " + S), c.columns && (b.td_className += " dhx_matrix_scell_columns");
      }
      return b.td_content || (b.td_content = e.templates[c.name + "_scale_label"](c.y_unit[p].key, c.y_unit[p].label, c.y_unit[p])), e._merge(b, { tr_className: "", style_height: "height:" + b.height + "px;", style_width: "width:" + c.dx + "px;", summ_width: "width:" + c._summ + "px;", table_className: "" }), b;
    }, e._timeline_get_fit_events_stats = function(c, p, m) {
      if (c.fit_events) {
        var b = c._events_height[c.y_unit[p].key] || 0;
        c.fit_events_offset && (b += c.fit_events_offset), m.height = b > m.height ? b : m.height, m.style_height = "height:" + m.height + "px;", m.style_line_height = "line-height:" + (m.height - 1) + "px;", c._section_height[c.y_unit[p].key] = m.height;
      }
      return m.style_height = "height:" + m.height + "px;", m.style_line_height = "line-height:" + (m.height - 1) + "px;", c._section_height[c.y_unit[p].key] = m.height, m;
    }, e._timeline_set_scroll_pos = function(c, p) {
      var m = c.querySelector(".dhx_timeline_data_wrapper");
      m.scrollTop = p._y_scroll || 0, p.scrollHelper.setScrollValue(m, p._x_scroll || 0), p.scrollHelper.getMode() != p.scrollHelper.modes.maxMin && m.scrollLeft == p._summ - m.offsetWidth + p.dx && (m.scrollLeft += i());
    }, e._timeline_save_scroll_pos = function(c, p, m, b) {
      c._y_scroll = p || 0, c._x_scroll = m || 0;
    }, e._timeline_get_html_for_cell_data_row = function(c, p, m, b, D) {
      var k = "";
      return D.template && (k += " " + (D.template(D.section, D.view) || "")), "<div class='dhx_timeline_data_row" + k + "' data-section-id='" + s(b) + "' data-section-index='" + c + "' style='" + p.summ_width + p.style_height + " position:absolute; top:" + m + "px;'>";
    }, e._timeline_get_html_for_cell_ignores = function(c) {
      return '<div class="dhx_matrix_cell dhx_timeline_data_cell" style="' + c.style_height + c.style_line_height + ';display:none"></div>';
    }, e._timeline_get_html_for_cell = function(c, p, m, b, D, k) {
      var S = m._trace_x[c], f = m.y_unit[p], w = e._cols[c], E = n(S), M = e.templates[m.name + "_cell_value"](b, S, f);
      return "<div data-col-id='" + c + "' data-col-date='" + E + "' class='dhx_matrix_cell dhx_timeline_data_cell " + e.templates[m.name + "_cell_class"](b, S, f) + "' style='width:" + w + "px;" + D.style_height + D.style_line_height + (e.config.rtl ? " right:" : "  left:") + k + "px;'><div style='width:auto'>" + M + "</div></div>";
    }, e._timeline_get_html_for_bar_matrix_line = function(c, p, m, b) {
      return "<div style='" + p.summ_width + " " + p.style_height + " position:absolute; top:" + m + "px;' data-section-id='" + s(b) + "' data-section-index='" + c + "' class='dhx_matrix_line'>";
    }, e._timeline_get_html_for_bar_data_row = function(c, p) {
      var m = c.table_className;
      return p.template && (m += " " + (p.template(p.section, p.view) || "")), "<div class='dhx_timeline_data_row " + m + "' style='" + c.summ_width + " " + c.style_height + "' >";
    }, e._timeline_get_html_for_bar_ignores = function() {
      return "";
    }, e._timeline_get_html_for_bar = function(c, p, m, b, D, k) {
      var S = n(m._trace_x[c]), f = m.y_unit[p], w = "";
      m.cell_template && (w = e.templates[m.name + "_cell_value"](b, m._trace_x[c], f, k));
      var E = "line-height:" + m._section_height[f.key] + "px;";
      let M = "";
      return w && (M = "<div style='width:auto; height:100%;position:relative;" + E + "'>" + w + "</div>"), "<div class='dhx_matrix_cell dhx_timeline_data_cell " + e.templates[m.name + "_cell_class"](b, m._trace_x[c], f, k) + "' style='width:" + e._cols[c] + "px; " + (e.config.rtl ? "right:" : "left:") + D + "px;'  data-col-id='" + c + "' data-col-date='" + S + "' >" + M + "</div>";
    }, e._timeline_render_scale_header = function(c, p) {
      var m = e.$container.querySelector(".dhx_timeline_scale_header");
      if (m && m.remove(), !p)
        return;
      m = document.createElement("div");
      var b = "dhx_timeline_scale_header";
      c.second_scale && (b += " dhx_timeline_second_scale");
      var D = e.xy.scale_height;
      m.className = b, m.style.cssText = ["width:" + c.dx + "px", "height:" + D + "px", "line-height:" + D + "px", "top:0px", e.config.rtl ? "right:0px" : "left:0px"].join(";"), m.innerHTML = e.templates[c.name + "_scale_header"](c);
      const k = e.$container.querySelector(".dhx_cal_header");
      m.style.top = `${k.offsetTop}px`, m.style.height = `${k.offsetHeight}px`, e.$container.appendChild(m);
    }, e._timeline_y_scale = function(c) {
      var p = e._timeline_get_block_stats(c, this), m = this.scrollable ? " dhx_timeline_scrollable_data" : "", b = "<div class='dhx_timeline_table_wrapper'>", D = "<div class='dhx_timeline_label_wrapper' style='" + p.style_label_wrapper + "'><div class='dhx_timeline_label_col'>", k = "<div class='dhx_timeline_data_wrapper" + m + "' style='" + p.style_data_wrapper + "'><div class='dhx_timeline_data_col'>";
      e._load_mode && e._load(), e._timeline_smart_render.clearPreparedEventsCache(S);
      var S = e._timeline_smart_render.getPreparedEvents(this);
      e._timeline_smart_render.cachePreparedEvents(S);
      for (var f = 0, w = 0; w < e._cols.length; w++)
        f += e._cols[w];
      var E = /* @__PURE__ */ new Date(), M = e._cols.length - e._ignores_detected;
      E = (e.date.add(E, this.x_step * M, this.x_unit) - E - (this._start_correction + this._end_correction) * M) / f, this._step = E, this._summ = f;
      var N = e._colsS.heights = [], T = [];
      this._render_stats = T, this._events_height = {}, this._section_height = {}, this._label_rows = [];
      var C = !1, A = null;
      this._smartRenderingEnabled() && (A = e._timeline_smart_render.getViewPort(this.scrollHelper, this._sch_height)), e._timeline_smart_render._rendered_labels_cache = [], e._timeline_smart_render._rendered_events_cache = [];
      var H = !!A, $ = this._smartRenderingEnabled(), O = function(_e, Y) {
        for (var be = [], G = {}, xe = 0, de = 0; de < _e.y_unit.length; de++) {
          e._timeline_calculate_event_positions.call(_e, Y[de]);
          var De = e._timeline_get_cur_row_stats(_e, de);
          (De = e._timeline_get_fit_events_stats(_e, de, De)).top = xe, be.push(De), G[_e.y_unit[de].key] = De, xe += De.height;
        }
        return { totalHeight: xe, rowStats: be, rowStatsByKey: G };
      }(this, S);
      A && O.totalHeight < A.scrollTop && (A.scrollTop = Math.max(0, O.totalHeight - A.height)), this._rowStats = O.rowStatsByKey;
      for (var z = 0; z < this.y_unit.length; z++) {
        var P = O.rowStats[z], q = this.y_unit[z], V = P.top, F = "<div class='dhx_timeline_label_row " + P.tr_className + "' style='top:" + V + "px;" + P.style_height + P.style_line_height + "'data-row-index='" + z + "' data-row-id='" + s(q.key) + "'><div class='" + P.td_className + "' style='" + P.style_width + " height:" + P.height + "px;' " + e._waiAria.label(P.td_content) + ">" + P.td_content + "</div></div>";
        if ($ && this._label_rows.push({ div: F, top: V, section: q }), $ && (e._timeline_smart_render.isInYViewPort({ top: V, bottom: V + P.height }, A) || (C = !0)), C)
          C = !1;
        else {
          D += F, $ && e._timeline_smart_render._rendered_labels_cache.push(z);
          var B = { view: this, section: q, template: e.templates[this.name + "_row_class"] }, U = 0;
          if (this.render == "cell") {
            k += e._timeline_get_html_for_cell_data_row(z, P, P.top, q.key, B);
            for (var W = 0; W < e._cols.length; W++)
              e._ignores[W] && !$ ? k += e._timeline_get_html_for_cell_ignores(P) : $ && H ? e._timeline_smart_render.isInXViewPort({ left: U, right: U + e._cols[W] }, A) && (k += e._timeline_get_html_for_cell(W, z, this, S[z][W], P, U)) : k += e._timeline_get_html_for_cell(W, z, this, S[z][W], P, U), U += e._cols[W];
            k += "</div>";
          } else {
            k += e._timeline_get_html_for_bar_matrix_line(z, P, P.top, q.key);
            var re = S[z];
            for ($ && H && (re = e._timeline_smart_render.getVisibleEventsForRow(this, A, S, z)), k += e._timeline_get_events_html.call(this, re), k += e._timeline_get_html_for_bar_data_row(P, B), W = 0; W < e._cols.length; W++)
              e._ignores[W] ? k += e._timeline_get_html_for_bar_ignores() : $ && H ? e._timeline_smart_render.isInXViewPort({ left: U, right: U + e._cols[W] }, A) && (k += e._timeline_get_html_for_bar(W, z, this, S[z], U)) : k += e._timeline_get_html_for_bar(W, z, this, S[z], U), U += e._cols[W];
            k += "</div></div>";
          }
        }
        P.sectionKey = q.key, T.push(P);
      }
      b += D + "</div></div>", b += k + "</div></div>", b += "</div>", this._matrix = S, c.innerHTML = b, $ && e._timeline_smart_render && (e._timeline_smart_render._rendered_events_cache = []), e._populate_timeline_rendered(c);
      const Ue = c.querySelectorAll("[data-section-id]"), $e = {};
      Ue.forEach(function(_e) {
        $e[_e.getAttribute("data-section-id")] = _e;
      }), this._divBySectionId = $e, $ && (e.$container.querySelector(".dhx_timeline_data_col").style.height = O.totalHeight + "px"), this._scales = {}, w = 0;
      for (var He = T.length; w < He; w++) {
        N.push(T[w].height);
        var ye = T[w].sectionKey;
        e._timeline_finalize_section_add(this, ye, this._divBySectionId[ye]);
      }
      ($ || this.scrollable) && function(_e, Y, be) {
        Y._is_ev_creating = !1;
        var G = d(_e, Y), xe = e._els.dhx_cal_header[0], de = _e.querySelector(".dhx_timeline_label_wrapper");
        if (de && !de.$eventsAttached) {
          de.$eventsAttached = !0;
          var De = { pageX: 0, pageY: 0 };
          be.attach(de, "touchstart", function(le) {
            var pe = le;
            le.touches && (pe = le.touches[0]), De = { pageX: pe.pageX, pageY: pe.pageY };
          }, { passive: !1 }), be.attach(de, "touchmove", function(le) {
            var pe = le;
            le.touches && (pe = le.touches[0]);
            var Be = De.pageY - pe.pageY;
            De = { pageX: pe.pageX, pageY: pe.pageY }, Be && (G.scrollTop += Be), le && le.preventDefault && le.preventDefault();
          }, { passive: !1 });
        }
        if (!G.$eventsAttached || !G.$eventsAttached[Y.name]) {
          let Be = function(Z) {
            let ae = !0;
            var ue = e.env.isFF, ne = ue ? Z.deltaX : Z.wheelDeltaX, ee = ue ? Z.deltaY : Z.wheelDelta, ze = -20;
            ue && (ze = Z.deltaMode !== 0 ? -40 : -10);
            var ge = 1, Te = 1, We = ue ? ne * ze * ge : 2 * ne * ge, Je = ue ? ee * ze * Te : ee * Te;
            if (We && Math.abs(We) > Math.abs(Je)) {
              var Re = We / -40;
              G.scrollLeft += 30 * Re, G.scrollLeft === le && (ae = !1);
            } else
              Re = Je / -40, Je === void 0 && (Re = Z.detail), G.scrollTop += 30 * Re, G.scrollTop === pe && (ae = !1);
            if (ae)
              return Z.preventDefault(), Z.cancelBubble = !0, !1;
          }, le, pe;
          G.$eventsAttached = G.$eventsAttached || {}, G.$eventsAttached[Y.name] = !0, be.attach(G, "mousewheel", Be, { passive: !1 }), be.attach(de, "mousewheel", Be, { passive: !1 });
          const fa = function(Z) {
            if (e.getState().mode !== Y.name)
              return;
            const ae = e._colsS.heights;
            var ue = d(_e, Y);
            Z.preventDefault();
            var ne = ue.scrollTop, ee = Y.scrollHelper.getScrollValue(ue);
            le = ee, pe = ne;
            var ze = Y._summ - e.$container.querySelector(".dhx_cal_data").offsetWidth + Y.dx + Y.custom_scroll_width, ge = e._timeline_smart_render.getViewPort(Y.scrollHelper, 0, ee, ne), Te = l();
            if (Y.scrollable)
              if (Te.style.top = -ne + "px", e.config.rtl) {
                var We = +e.$container.querySelector(".dhx_timeline_label_wrapper").style.height.replace("px", ""), Je = Y._section_height[Y.y_unit.length] + Y._label_rows[Y._label_rows.length - 1].top;
                Y.scrollHelper.getMode() == Y.scrollHelper.modes.minMax && (Je > We || Y.render == "tree") ? xe.style.right = -1 - ee - i() + "px" : xe.style.right = -1 - ee + "px", xe.style.left = "unset";
              } else
                xe.style.left = -1 - ee + "px";
            if (Y._smartRenderingEnabled()) {
              (ee !== Y._x_scroll || Y._is_ev_creating) && (Y.second_scale ? e._timeline_smart_render.updateHeader(Y, ge, xe.children[1]) : e._timeline_smart_render.updateHeader(Y, ge, xe.children[0])), (Y._options_changed || ne !== Y._y_scroll || Y._is_ev_creating) && e._timeline_smart_render.updateLabels(Y, ge, Te), Y._is_ev_creating = !1, e._timeline_smart_render.updateGridCols(Y, ge), e._timeline_smart_render.updateGridRows(Y, ge);
              var Re = !1;
              if (Y.render != "cell") {
                if (cancelAnimationFrame(void 0), Y.name !== e.getState().mode)
                  return;
                e._timeline_smart_render.updateEvents(Y, ge);
              }
              var Qe, St = 0;
              Y._scales = {}, Qe = Y.render === "cell" ? ue.querySelectorAll(".dhx_timeline_data_col .dhx_timeline_data_row") : ue.querySelectorAll(".dhx_timeline_data_col .dhx_matrix_line");
              for (var pa = Y._render_stats, Ae = 0, ot = Qe.length; Ae < ot; Ae++) {
                var Mt = Qe[Ae].getAttribute("data-section-id"), Nt = Y.order[Mt];
                ae[Nt] = pa[Nt].height, Y._scales[Mt] = Qe[Ae];
              }
              for (Ae = 0, ot = ae.length; Ae < ot; Ae++)
                St += ae[Ae];
              e.$container.querySelector(".dhx_timeline_data_col").style.height = St + "px";
            }
            var Tt = ne, At = ee;
            e._timeline_save_scroll_pos(Y, Tt, At, ze), Re || Y.callEvent("onScroll", [At, Tt]), Y._is_new_view = !1;
          };
          be.attach(G, "scroll", fa, { passive: !1 });
          var Ze = { pageX: 0, pageY: 0 };
          be.attach(G, "touchstart", function(Z) {
            var ae = Z;
            Z.touches && (ae = Z.touches[0]), Ze = { pageX: ae.pageX, pageY: ae.pageY };
          }, { passive: !1 }), be.attach(G, "touchmove", function(Z) {
            var ae = Z;
            Z.touches && (ae = Z.touches[0]);
            var ue = l(), ne = Ze.pageX - ae.pageX, ee = Ze.pageY - ae.pageY;
            if (Ze = { pageX: ae.pageX, pageY: ae.pageY }, (ne || ee) && !e.getState().drag_id) {
              var ze = Math.abs(ne), ge = Math.abs(ee), Te = Math.sqrt(ne * ne + ee * ee);
              ze / Te < 0.42 ? ne = 0 : ge / Te < 0.42 && (ee = 0), e.config.rtl && (ne = -ne), Y.scrollHelper.setScrollValue(G, Y.scrollHelper.getScrollValue(G) + ne), G.scrollTop += ee, Y.scrollable && ee && (ue.style.top = -G.scrollTop + "px");
            }
            return Z && Z.preventDefault && Z.preventDefault(), !1;
          }, { passive: !1 });
        }
        Y.scroll_position && Y._is_new_view ? Y.scrollTo(Y.scroll_position) : e._timeline_set_scroll_pos(_e, Y), Y._is_ev_creating = !0;
      }(c, this, this._eventListeners);
    }, e._timeline_finalize_section_add = function(c, p, m) {
      m && (c._scales[p] = m, e.callEvent("onScaleAdd", [m, p]));
    }, e.attachEvent("onBeforeViewChange", function(c, p, m, b) {
      if (e.matrix[m]) {
        var D = e.matrix[m];
        if (D.scrollable || D.smart_rendering) {
          if (D.render == "tree" && c === m && p === b)
            return !0;
          c === m && +p == +b || !e.$container.querySelector(".dhx_timeline_scrollable_data") || (D._x_scroll = D._y_scroll = 0, e.$container.querySelector(".dhx_timeline_scrollable_data") && e._timeline_set_scroll_pos(e._els.dhx_cal_data[0], D));
        }
      }
      return !0;
    }), e._timeline_x_dates = function(c) {
      var p = e._min_date, m = e._max_date;
      e._process_ignores(p, this.x_size, this.x_unit, this.x_step, c), e.date[this.x_unit + "_start"] && (p = e.date[this.x_unit + "_start"](p));
      for (var b = 0, D = 0; +p < +m; )
        if (this._trace_x[D] = new Date(p), this.x_unit == "month" && e.date[this.x_unit + "_start"] && (p = e.date[this.x_unit + "_start"](new Date(p))), p = e.date.add(p, this.x_step, this.x_unit), e.date[this.x_unit + "_start"] && (p = e.date[this.x_unit + "_start"](p)), e._ignores[D] || b++, D++, c) {
          if (b < this.x_size && !(+p < +m))
            m = e.date["add_" + this.name + "_private"](m, (this.x_length || this.x_size) * this.x_step);
          else if (b >= this.x_size) {
            e._max_date = p;
            break;
          }
        }
      return { total: D, displayed: b };
    }, e._timeline_x_scale = function(c) {
      var p = e._x - this.dx - e.xy.scroll_width, m = e._min_date, b = e.xy.scale_height, D = this._header_resized || e.xy.scale_height;
      e._cols = [], e._colsS = { height: 0 }, this._trace_x = [];
      var k = e.config.preserve_scale_length, S = e._timeline_x_dates.call(this, k);
      if (this.scrollable && this.column_width > 0) {
        var f = this.column_width * S.displayed;
        f > p && (p = f, this._section_autowidth = !1);
      }
      var w = [this.dx];
      e._els.dhx_cal_header[0].style.width = w[0] + p + 1 + "px", m = e._min_date_timeline = e._min_date;
      for (var E = S.displayed, M = S.total, N = 0; N < M; N++)
        e._ignores[N] ? (e._cols[N] = 0, E++) : e._cols[N] = Math.floor(p / (E - N)), p -= e._cols[N], w[N + 1] = w[N] + e._cols[N];
      if (c.innerHTML = "<div></div>", this.second_scale) {
        for (var T = this.second_scale.x_unit, C = [this._trace_x[0]], A = [], H = [this.dx, this.dx], $ = 0, O = 0; O < this._trace_x.length; O++) {
          var z = this._trace_x[O];
          e._timeline_is_new_interval(T, z, C[$]) && (C[++$] = z, H[$ + 1] = H[$]);
          var P = $ + 1;
          A[$] = e._cols[O] + (A[$] || 0), H[P] += e._cols[O];
        }
        c.innerHTML = "<div></div><div></div>";
        var q = c.firstChild;
        q.style.height = D + "px";
        var V = c.lastChild;
        V.style.position = "relative", V.className = "dhx_bottom_scale_container";
        for (var F = 0; F < C.length; F++) {
          var B = C[F], U = e.templates[this.name + "_second_scalex_class"](B), W = document.createElement("div");
          W.className = "dhx_scale_bar dhx_second_scale_bar" + (U ? " " + U : ""), e.set_xy(W, A[F], D, H[F], 0), W.innerHTML = e.templates[this.name + "_second_scale_date"](B), q.appendChild(W);
        }
      }
      e.xy.scale_height = D, c = c.lastChild, this._h_cols = {};
      for (var re = 0; re < this._trace_x.length; re++)
        if (!e._ignores[re]) {
          m = this._trace_x[re], e._render_x_header(re, w[re], m, c), c.lastChild.setAttribute("data-col-id", re), c.lastChild.setAttribute("data-col-date", n(m));
          var Ue = c.lastChild.cloneNode(!0);
          this._h_cols[re] = { div: Ue, left: w[re] };
        }
      e.xy.scale_height = b;
      var $e = this._trace_x;
      this._eventListeners.attach(c, "click", function(He) {
        var ye = e._timeline_locate_hcell(He);
        ye && e.callEvent("onXScaleClick", [ye.x, $e[ye.x], He]);
      }), this._eventListeners.attach(c, "dblclick", function(He) {
        var ye = e._timeline_locate_hcell(He);
        ye && e.callEvent("onXScaleDblClick", [ye.x, $e[ye.x], He]);
      });
    }, e._timeline_is_new_interval = function(c, p, m) {
      switch (c) {
        case "hour":
          return p.getHours() != m.getHours() || e._timeline_is_new_interval("day", p, m);
        case "day":
          return !(p.getDate() == m.getDate() && p.getMonth() == m.getMonth() && p.getFullYear() == m.getFullYear());
        case "week":
          return e.date.week_start(new Date(p)).valueOf() != e.date.week_start(new Date(m)).valueOf();
        case "month":
          return !(p.getMonth() == m.getMonth() && p.getFullYear() == m.getFullYear());
        case "year":
          return p.getFullYear() != m.getFullYear();
        default:
          return !1;
      }
    }, e._timeline_reset_scale_height = function(c) {
      if (this._header_resized && (!c || this.second_scale)) {
        e.xy.scale_height /= 2, this._header_resized = !1;
        var p = e._els.dhx_cal_header[0];
        p.className = p.className.replace(/ dhx_second_cal_header/gi, "");
      }
    }, e._timeline_set_full_view = function(c) {
      if (e._timeline_reset_scale_height.call(this, c), c) {
        this._eventListeners && (this._eventListeners.detachAll(), this._eventListeners = null), e._els.dhx_cal_data[0].$eventsAttached && delete e._els.dhx_cal_data[0].$eventsAttached, this._eventListeners = e._createDomEventScope(), this.second_scale && !this._header_resized && (this._header_resized = e.xy.scale_height, e.xy.scale_height *= 2, e._els.dhx_cal_header[0].className += " dhx_second_cal_header"), e.set_sizes(), e._init_matrix_tooltip();
        var p = e._min_date;
        if (e._timeline_x_scale.call(this, e._els.dhx_cal_header[0]), e.$container.querySelector(".dhx_timeline_scrollable_data") && this._smartRenderingEnabled()) {
          var m = e._timeline_smart_render.getViewPort(this.scrollHelper), b = e._timeline_smart_render.getVisibleHeader(this, m);
          b && (this.second_scale ? e._els.dhx_cal_header[0].children[1].innerHTML = b : e._els.dhx_cal_header[0].children[0].innerHTML = b);
        }
        e._timeline_y_scale.call(this, e._els.dhx_cal_data[0]), e._min_date = p;
        var D = e._getNavDateElement();
        D && (D.innerHTML = e.templates[this.name + "_date"](e._min_date, e._max_date)), e._mark_now && e._mark_now(), e._timeline_reset_scale_height.call(this, c);
      } else
        e._els.dhx_cal_data[0].$eventsAttached && delete e._els.dhx_cal_data[0].$eventsAttached, this._eventListeners && (this._eventListeners.detachAll(), this._eventListeners = null);
      e._timeline_render_scale_header(this, c), e._timeline_hideToolTip();
    }, e._timeline_hideToolTip = function() {
      e._tooltip && (e._tooltip.style.display = "none", e._tooltip.date = "");
    }, e._timeline_showToolTip = function(c, p, m) {
      if (c.render == "cell") {
        var b = p.x + "_" + p.y, D = c._matrix[p.y][p.x];
        if (!D)
          return e._timeline_hideToolTip();
        if (D.sort(function(M, N) {
          return M.start_date > N.start_date ? 1 : -1;
        }), e._tooltip) {
          if (e._tooltip.date == b)
            return;
          e._tooltip.innerHTML = "";
        } else {
          var k = e._tooltip = document.createElement("div");
          k.className = "dhx_year_tooltip", e.config.rtl && (k.className += " dhx_tooltip_rtl"), document.body.appendChild(k), c._eventListeners.attach(k, "click", e._click.dhx_cal_data);
        }
        for (var S = "", f = 0; f < D.length; f++) {
          var w = D[f].color ? "--dhx-scheduler-event-color:" + D[f].color + ";" : "", E = D[f].textColor ? "--dhx-scheduler-event-background:" + D[f].textColor + ";" : "";
          S += "<div class='dhx_tooltip_line' event_id='" + D[f].id + "' " + e.config.event_attribute + "='" + D[f].id + "' style='" + w + E + "'>", S += "<div class='dhx_tooltip_date'>" + (D[f]._timed ? e.templates.event_date(D[f].start_date) : "") + "</div>", S += "<div class='dhx_event_icon icon_details'>&nbsp;</div>", S += e.templates[c.name + "_tooltip"](D[f].start_date, D[f].end_date, D[f]) + "</div>";
        }
        e._tooltip.style.display = "", e._tooltip.style.top = "0px", e.config.rtl && m.left - e._tooltip.offsetWidth >= 0 || document.body.offsetWidth - p.src.offsetWidth - m.left - e._tooltip.offsetWidth < 0 ? e._tooltip.style.left = m.left - e._tooltip.offsetWidth + "px" : e._tooltip.style.left = m.left + p.src.offsetWidth + "px", e._tooltip.date = b, e._tooltip.innerHTML = S, document.body.offsetHeight - m.top - e._tooltip.offsetHeight < 0 ? e._tooltip.style.top = m.top - e._tooltip.offsetHeight + p.src.offsetHeight + "px" : e._tooltip.style.top = m.top + "px";
      }
    }, e._matrix_tooltip_handler = function(c) {
      var p = e.matrix[e._mode];
      if (p && p.render == "cell") {
        if (p) {
          var m = e._locate_cell_timeline(c);
          if (m)
            return e._timeline_showToolTip(p, m, e.$domHelpers.getOffset(m.src));
        }
        e._timeline_hideToolTip();
      }
    }, e._init_matrix_tooltip = function() {
      e._detachDomEvent(e._els.dhx_cal_data[0], "mouseover", e._matrix_tooltip_handler), e.event(e._els.dhx_cal_data[0], "mouseover", e._matrix_tooltip_handler);
    }, e._set_timeline_dates = function(c) {
      e._min_date = e.date[c.name + "_start"](new Date(e._date)), e._max_date = e.date["add_" + c.name + "_private"](e._min_date, c.x_size * c.x_step), e.date[c.x_unit + "_start"] && (e._max_date = e.date[c.x_unit + "_start"](e._max_date)), e._table_view = !0;
    }, e._renderMatrix = function(c, p) {
      this.callEvent("onBeforeRender", []), p || (e._els.dhx_cal_data[0].scrollTop = 0), e._set_timeline_dates(this), e._timeline_set_full_view.call(this, c);
    }, e._timeline_html_index = function(c) {
      for (var p = c.parentNode.childNodes, m = -1, b = 0; b < p.length; b++)
        if (p[b] == c) {
          m = b;
          break;
        }
      var D = m;
      if (e._ignores_detected)
        for (var k in e._ignores)
          e._ignores[k] && 1 * k <= D && D++;
      return D;
    }, e._timeline_locate_hcell = function(c) {
      for (var p = c.target ? c.target : c.srcElement; p && p.tagName != "DIV"; )
        p = p.parentNode;
      if (p && p.tagName == "DIV" && e._getClassName(p).split(" ")[0] == "dhx_scale_bar")
        return { x: e._timeline_html_index(p), y: -1, src: p, scale: !0 };
    }, e._locate_cell_timeline = function(c) {
      for (var p = c.target ? c.target : c.srcElement, m = {}, b = e.matrix[e._mode], D = e.getActionData(c), k = e._ignores, S = 0, f = 0; f < b._trace_x.length - 1 && !(+D.date < b._trace_x[f + 1]); f++)
        k[f] || S++;
      m.x = S === 0 ? 0 : f, m.y = b.order[D.section];
      var w = 0;
      if (b.scrollable && b.render === "cell") {
        if (!b._scales[D.section] || !b._scales[D.section].querySelector(".dhx_matrix_cell"))
          return;
        var E = b._scales[D.section].querySelector(".dhx_matrix_cell");
        if (!E)
          return;
        var M = E.offsetLeft;
        if (M > 0) {
          for (var N = e._timeline_drag_date(b, M), T = 0; T < b._trace_x.length - 1 && !(+N < b._trace_x[T + 1]); T++)
            ;
          w = T;
        }
      }
      m.src = b._scales[D.section] ? b._scales[D.section].querySelectorAll(".dhx_matrix_cell")[f - w] : null;
      var C, A, H = !1, $ = (C = p, A = ".dhx_matrix_scell", e.$domHelpers.closest(C, A));
      return $ && (p = $, H = !0), H ? (m.x = -1, m.src = p, m.scale = !0) : m.x = f, m;
    };
    var u = e._click.dhx_cal_data;
    e._click.dhx_marked_timespan = e._click.dhx_cal_data = function(c) {
      var p = u.apply(this, arguments), m = e.matrix[e._mode];
      if (m) {
        var b = e._locate_cell_timeline(c);
        b && (b.scale ? e.callEvent("onYScaleClick", [b.y, m.y_unit[b.y], c]) : (e.callEvent("onCellClick", [b.x, b.y, m._trace_x[b.x], (m._matrix[b.y] || {})[b.x] || [], c]), e._timeline_set_scroll_pos(e._els.dhx_cal_data[0], m)));
      }
      return p;
    }, e.dblclick_dhx_matrix_cell = function(c) {
      var p = e.matrix[e._mode];
      if (p) {
        var m = e._locate_cell_timeline(c);
        m && (m.scale ? e.callEvent("onYScaleDblClick", [m.y, p.y_unit[m.y], c]) : e.callEvent("onCellDblClick", [m.x, m.y, p._trace_x[m.x], (p._matrix[m.y] || {})[m.x] || [], c]));
      }
    };
    var g = e.dblclick_dhx_marked_timespan || function() {
    };
    e.dblclick_dhx_marked_timespan = function(c) {
      return e.matrix[e._mode] ? e.dblclick_dhx_matrix_cell(c) : g.apply(this, arguments);
    }, e.dblclick_dhx_matrix_scell = function(c) {
      return e.dblclick_dhx_matrix_cell(c);
    }, e._isRender = function(c) {
      return e.matrix[e._mode] && e.matrix[e._mode].render == c;
    }, e.attachEvent("onCellDblClick", function(c, p, m, b, D) {
      if (!this.config.readonly && (D.type != "dblclick" || this.config.dblclick_create)) {
        var k = e.matrix[e._mode], S = {};
        S.start_date = k._trace_x[c], S.end_date = k._trace_x[c + 1] ? k._trace_x[c + 1] : e.date.add(k._trace_x[c], k.x_step, k.x_unit), k._start_correction && (S.start_date = new Date(1 * S.start_date + k._start_correction)), k._end_correction && (S.end_date = new Date(S.end_date - k._end_correction)), S[k.y_property] = k.y_unit[p].key, e.addEventNow(S, null, D);
      }
    }), e.attachEvent("onBeforeDrag", function(c, p, m) {
      return !e._isRender("cell");
    }), e.attachEvent("onEventChanged", function(c, p) {
      p._timed = this.isOneDayEvent(p);
    }), e.attachEvent("onBeforeEventChanged", function(c, p, m, b) {
      return c && (c._move_delta = void 0), b && (b._move_delta = void 0), !0;
    }), e._is_column_visible = function(c) {
      var p = e.matrix[e._mode], m = e._get_date_index(p, c);
      return !e._ignores[m];
    };
    var x = e._render_marked_timespan;
    e._render_marked_timespan = function(c, p, m, b, D) {
      if (!e.config.display_marked_timespans)
        return [];
      if (e.matrix && e.matrix[e._mode]) {
        if (e._isRender("cell"))
          return;
        var k = e._lame_copy({}, e.matrix[e._mode]);
        k.round_position = !1;
        var S = [], f = [], w = [], E = c.sections ? c.sections.units || c.sections.timeline : null;
        if (m)
          w = [p], f = [m];
        else {
          var M = k.order;
          if (E)
            M.hasOwnProperty(E) && (f.push(E), w.push(k._scales[E]));
          else if (k._scales)
            for (var N in M)
              M.hasOwnProperty(N) && k._scales[N] && (f.push(N), w.push(k._scales[N]));
        }
        if (b = b ? new Date(b) : e._min_date, D = D ? new Date(D) : e._max_date, b.valueOf() < e._min_date.valueOf() && (b = new Date(e._min_date)), D.valueOf() > e._max_date.valueOf() && (D = new Date(e._max_date)), !k._trace_x)
          return;
        for (var T = 0; T < k._trace_x.length && !e._is_column_visible(k._trace_x[T]); T++)
          ;
        if (T == k._trace_x.length)
          return;
        var C = [];
        if (c.days > 6) {
          var A = new Date(c.days);
          e.date.date_part(new Date(b)) <= +A && +D >= +A && C.push(A);
        } else
          C.push.apply(C, e._get_dates_by_index(c.days));
        for (var H = c.zones, $ = e._get_css_classes_by_config(c), O = 0; O < f.length; O++)
          for (p = w[O], m = f[O], T = 0; T < C.length; T++)
            for (var z = C[T], P = 0; P < H.length; P += 2) {
              var q = H[P], V = H[P + 1], F = new Date(+z + 60 * q * 1e3), B = new Date(+z + 60 * V * 1e3);
              if (F = new Date(F.valueOf() + 1e3 * (F.getTimezoneOffset() - z.getTimezoneOffset()) * 60), b < (B = new Date(B.valueOf() + 1e3 * (B.getTimezoneOffset() - z.getTimezoneOffset()) * 60)) && D > F) {
                var U = e._get_block_by_config(c);
                U.className = $;
                var W = e._timeline_getX({ start_date: F }, !1, k) - 1, re = e._timeline_getX({ start_date: B }, !1, k) - 1, Ue = Math.max(1, re - W - 1), $e = k._section_height[m] - 1 || k.dy - 1;
                U.style.cssText = "height: " + $e + "px; " + (e.config.rtl ? "right: " : "left: ") + W + "px; width: " + Ue + "px; top: 0;", p.insertBefore(U, p.firstChild), S.push(U);
              }
            }
        return S;
      }
      return x.apply(e, [c, p, m]);
    };
    var y = e._append_mark_now;
    e._append_mark_now = function(c, p) {
      if (e.matrix && e.matrix[e._mode]) {
        var m = e._currentDate(), b = e._get_zone_minutes(m), D = { days: +e.date.date_part(m), zones: [b, b + 1], css: "dhx_matrix_now_time", type: "dhx_now_time" };
        return e._render_marked_timespan(D);
      }
      return y.apply(e, [c, p]);
    };
    var h = e._mark_timespans;
    e._mark_timespans = function() {
      if (e.matrix && e.matrix[e.getState().mode]) {
        for (var c = [], p = e.matrix[e.getState().mode], m = p.y_unit, b = 0; b < m.length; b++) {
          var D = m[b].key, k = p._scales[D], S = e._on_scale_add_marker(k, D);
          c.push.apply(c, S);
        }
        return c;
      }
      return h.apply(this, arguments);
    };
    var v = e._on_scale_add_marker;
    e._on_scale_add_marker = function(c, p) {
      if (e.matrix && e.matrix[e._mode]) {
        var m = [], b = e._marked_timespans;
        if (b && e.matrix && e.matrix[e._mode])
          for (var D = e._mode, k = e._min_date, S = e._max_date, f = b.global, w = e.date.date_part(new Date(k)); w < S; w = e.date.add(w, 1, "day")) {
            var E = +w, M = w.getDay(), N = [];
            if (e.config.overwrite_marked_timespans) {
              var T = f[E] || f[M];
              N.push.apply(N, e._get_configs_to_render(T));
            } else
              f[E] && N.push.apply(N, e._get_configs_to_render(f[E])), f[M] && N.push.apply(N, e._get_configs_to_render(f[M]));
            if (b[D] && b[D][p]) {
              var C = [], A = e._get_types_to_render(b[D][p][M], b[D][p][E]);
              C.push.apply(C, e._get_configs_to_render(A)), e.config.overwrite_marked_timespans ? C.length && (N = C) : N = N.concat(C);
            }
            for (var H = 0; H < N.length; H++) {
              var $ = N[H], O = $.days;
              O < 7 ? (O = E, m.push.apply(m, e._render_marked_timespan($, c, p, w, e.date.add(w, 1, "day"))), O = M) : m.push.apply(m, e._render_marked_timespan($, c, p, w, e.date.add(w, 1, "day")));
            }
          }
        return m;
      }
      return v.apply(this, arguments);
    }, e._resolve_timeline_section = function(c, p) {
      for (var m = 0, b = 0; m < this._colsS.heights.length && !((b += this._colsS.heights[m]) > p.y); m++)
        ;
      c.y_unit[m] || (m = c.y_unit.length - 1), this._drag_event && !this._drag_event._orig_section && (this._drag_event._orig_section = c.y_unit[m].key), p.fields = {}, m >= 0 && c.y_unit[m] && (p.section = p.fields[c.y_property] = c.y_unit[m].key);
    }, e._update_timeline_section = function(c) {
      var p = c.view, m = c.event, b = c.pos;
      if (m) {
        if (m[p.y_property] != b.section) {
          var D = this._get_timeline_event_height ? this._get_timeline_event_height(m, p) : p.getEventHeight(m);
          m._sorder = this._get_dnd_order(m._sorder, D, p.getSectionHeight(b.section));
        }
        m[p.y_property] = b.section;
      }
    }, e._get_date_index = function(c, p) {
      for (var m = c._trace_x, b = 0, D = m.length - 1, k = p.valueOf(); D - b > 3; ) {
        var S = b + Math.floor((D - b) / 2);
        m[S].valueOf() > k ? D = S : b = S;
      }
      for (var f = b; f <= D && +p >= +m[f + 1]; )
        f++;
      return f;
    }, e._timeline_drag_date = function(c, p) {
      var m = c, b = p;
      if (!m._trace_x.length)
        return new Date(e.getState().date);
      for (var D, k, S, f = 0, w = 0; w <= this._cols.length - 1; w++)
        if ((f += k = this._cols[w]) > b) {
          D = (D = (b - (f - k)) / k) < 0 ? 0 : D;
          break;
        }
      if (m.round_position) {
        var E = 1, M = e.getState().drag_mode;
        M && M != "move" && M != "create" && (E = 0.5), D >= E && w++, D = 0;
      }
      if (w === 0 && this._ignores[0])
        for (w = 1, D = 0; this._ignores[w]; )
          w++;
      else if (w == this._cols.length && this._ignores[w - 1]) {
        for (w = this._cols.length - 1, D = 0; this._ignores[w]; )
          w--;
        w++;
      }
      if (w >= m._trace_x.length)
        S = e.date.add(m._trace_x[m._trace_x.length - 1], m.x_step, m.x_unit), m._end_correction && (S = new Date(S - m._end_correction));
      else {
        let N;
        m.x_unit == "month" ? N = D * k * (24 * new Date((/* @__PURE__ */ new Date(+m._trace_x[w])).getFullYear(), (/* @__PURE__ */ new Date(+m._trace_x[w])).getMonth() + 1, 0).getDate() * 60 * 60 * 1e3 / e._cols[0]) + m._start_correction : N = D * k * m._step + m._start_correction, S = new Date(+m._trace_x[w] + N);
      }
      return S;
    }, e.attachEvent("onBeforeTodayDisplayed", function() {
      for (var c in e.matrix) {
        var p = e.matrix[c];
        p.x_start = p._original_x_start;
      }
      return !0;
    }), e.attachEvent("onOptionsLoad", function() {
      for (var c in e.matrix) {
        var p = e.matrix[c];
        for (p.order = {}, e.callEvent("onOptionsLoadStart", []), c = 0; c < p.y_unit.length; c++)
          p.order[p.y_unit[c].key] = c;
        e.callEvent("onOptionsLoadFinal", []), e._date && p.name == e._mode && (p._options_changed = !0, e.setCurrentView(e._date, e._mode), setTimeout(function() {
          p._options_changed = !1;
        }));
      }
    }), e.attachEvent("onEventIdChange", function() {
      var c = e.getView();
      c && e.matrix[c.name] && e._timeline_smart_render && (e._timeline_smart_render.clearPreparedEventsCache(), e._timeline_smart_render.getPreparedEvents(c));
    }), e.attachEvent("onBeforeDrag", function(c, p, m) {
      if (p == "resize") {
        var b = m.target || m.srcElement;
        e._getClassName(b).indexOf("dhx_event_resize_end") < 0 ? e._drag_from_start = !0 : e._drag_from_start = !1;
      }
      return !0;
    }), qn(e), function(c) {
      function p(m, b) {
        for (let D = 0; D < m.length; D++)
          if (m[D].id == b)
            return !0;
        return !1;
      }
      c._timeline_smart_render = { _prepared_events_cache: null, _rendered_events_cache: [], _rendered_header_cache: [], _rendered_labels_cache: [], _rows_to_delete: [], _rows_to_add: [], _cols_to_delete: [], _cols_to_add: [], getViewPort: function(m, b, D, k) {
        var S = c.$container.querySelector(".dhx_cal_data"), f = S.getBoundingClientRect(), w = c.$container.querySelector(".dhx_timeline_scrollable_data");
        w && D === void 0 && (D = m.getScrollValue(w)), k === void 0 && (k = w ? w.scrollTop : S.scrollTop);
        var E = {};
        for (var M in f)
          E[M] = f[M];
        return E.scrollLeft = D || 0, E.scrollTop = k || 0, b && (f.height = b), E;
      }, isInXViewPort: function(m, b) {
        var D = b.scrollLeft, k = b.width + b.scrollLeft;
        return m.left < k + 100 && m.right > D - 100;
      }, isInYViewPort: function(m, b) {
        var D = b.scrollTop, k = b.height + b.scrollTop;
        return m.top < k + 80 && m.bottom > D - 80;
      }, getVisibleHeader: function(m, b) {
        var D = "";
        for (var k in this._rendered_header_cache = [], m._h_cols) {
          var S = m._h_cols[k];
          this.isInXViewPort({ left: S.left, right: S.left + c._cols[k] }, b) && (D += S.div.outerHTML, this._rendered_header_cache.push(S.div.getAttribute("data-col-id")));
        }
        return D;
      }, updateHeader: function(m, b, D) {
        this._cols_to_delete = [], this._cols_to_add = [];
        for (var k = c.$container.querySelectorAll(".dhx_cal_header > div"), S = k[k.length - 1].querySelectorAll(".dhx_scale_bar"), f = [], w = 0; w < S.length; w++)
          f.push(S[w].getAttribute("data-col-id"));
        if (this.getVisibleHeader(m, b)) {
          for (var E = this._rendered_header_cache.slice(), M = [], N = (w = 0, f.length); w < N; w++) {
            var T = E.indexOf(f[w]);
            T > -1 ? E.splice(T, 1) : M.push(f[w]);
          }
          M.length && (this._cols_to_delete = M.slice(), this._deleteHeaderCells(M, m, D)), E.length && (this._cols_to_add = E.slice(), this._addHeaderCells(E, m, D));
        }
      }, _deleteHeaderCells: function(m, b, D) {
        for (var k = 0; k < m.length; k++) {
          var S = D.querySelector('[data-col-id="' + m[k] + '"]');
          S && D.removeChild(S);
        }
      }, _addHeaderCells: function(m, b, D) {
        for (var k = "", S = 0; S < m.length; S++)
          k += b._h_cols[m[S]].div.outerHTML;
        const f = document.createElement("template");
        f.innerHTML = k, D.appendChild(f.content);
      }, getVisibleLabels: function(m, b) {
        if (m._label_rows.length) {
          var D = "";
          this._rendered_labels_cache = [];
          for (var k = 0; k < m._label_rows.length; k++)
            this.isInYViewPort({ top: m._label_rows[k].top, bottom: m._label_rows[k].top + m._section_height[m.y_unit[k].key] }, b) && (D += m._label_rows[k].div, this._rendered_labels_cache.push(k));
          return D;
        }
      }, updateLabels: function(m, b, D) {
        this._rows_to_delete = [], this._rows_to_add = [];
        let k = [];
        if (c.$container.querySelectorAll(".dhx_timeline_label_row").forEach((N) => {
          k.push(Number(N.getAttribute("data-row-index")));
        }), k.length || (this.getVisibleLabels(m, b), k = this._rendered_labels_cache.slice()), this.getVisibleLabels(m, b)) {
          for (var S = this._rendered_labels_cache.slice(), f = [], w = 0, E = k.length; w < E; w++) {
            var M = S.indexOf(k[w]);
            M > -1 ? S.splice(M, 1) : f.push(k[w]);
          }
          f.length && (this._rows_to_delete = f.slice(), this._deleteLabelCells(f, m, D)), S.length && (this._rows_to_add = S.slice(), this._addLabelCells(S, m, D));
        }
      }, _deleteLabelCells: function(m, b, D) {
        for (var k = 0; k < m.length; k++) {
          var S = D.querySelector('[data-row-index="' + m[k] + '"]');
          S && D.removeChild(S);
        }
      }, _addLabelCells: function(m, b, D) {
        for (var k = "", S = 0; S < m.length; S++)
          k += b._label_rows[m[S]].div;
        const f = document.createElement("template");
        f.innerHTML = k, D.appendChild(f.content);
      }, clearPreparedEventsCache: function() {
        this.cachePreparedEvents(null);
      }, cachePreparedEvents: function(m) {
        this._prepared_events_cache = m, this._prepared_events_coordinate_cache = m;
      }, getPreparedEvents: function(m) {
        var b;
        if (this._prepared_events_cache) {
          if (b = this._prepared_events_cache, c.getState().drag_id) {
            const D = c.getState().drag_id;
            let k = !1, S = !1;
            b.forEach((f, w) => {
              if (k)
                return;
              const E = m.y_unit[w];
              for (let M = 0; M < f.length; M++) {
                const N = f[M];
                if (N.id == D && N[m.y_property] !== E) {
                  S = !0, f.splice(M, 1), M--;
                  const T = m.order[N[m.y_property]];
                  b[T] != f && b[T] && !p(b[T], N.id) && b[T].push(N);
                }
              }
              S && (k = !0);
            });
          }
        } else
          (b = c._prepare_timeline_events(m)).$coordinates = {}, this.cachePreparedEvents(b);
        return b;
      }, updateEvents: function(m, b) {
        var D = this.getPreparedEvents(m), k = this._rendered_events_cache.slice();
        if (this._rendered_events_cache = [], !c.$container.querySelector(".dhx_cal_data .dhx_timeline_data_col"))
          return;
        const S = [];
        for (var f = 0; f < this._rendered_labels_cache.length; f++) {
          var w = this._rendered_labels_cache[f], E = [];
          const $ = m.y_unit[w].key;
          var M = k[w] ? k[w].slice() : [];
          c._timeline_calculate_event_positions.call(m, D[w]);
          for (var N = c._timeline_smart_render.getVisibleEventsForRow(m, b, D, w), T = 0, C = N.length; T < C; T++) {
            var A = M.indexOf(String(N[T].id));
            if (A > -1)
              if (c.getState().drag_id == N[T].id)
                for (let z = 0; z < M.length; z++)
                  M[z] == N[T].id && N[T][m.y_property] != $ && (M.splice(z, 1), z--);
              else
                M.splice(A, 1);
            else
              E.push(N[T]);
          }
          if (c.getState().drag_id) {
            const z = c.getState().drag_id, P = c.getEvent(z);
            if (c._split_one_event && P) {
              const q = [];
              P[m.y_property] == $ && E.push(P), c._split_one_event(P, m, q), q.forEach((V) => {
                V[m.y_property] == $ && E.push(V);
              });
            } else
              P && P[m.y_property] == $ && E.push(P);
          }
          var H = m._divBySectionId[$];
          if (!H)
            continue;
          M.length && this._deleteEvents(M, m, H);
          const O = { DOMParent: H, buffer: document.createElement("template") };
          S.push(O), E.length && this._addEvents(E, m, O.buffer, w);
        }
        S.forEach(function($) {
          $.DOMParent.appendChild($.buffer.content);
        }), c._populate_timeline_rendered(c.$container), m._matrix = D;
      }, _deleteEvents: function(m, b, D) {
        for (var k = 0; k < m.length; k++) {
          const f = "[" + c.config.event_attribute + '="' + m[k] + '"]';
          var S = D.querySelector(f);
          if (S)
            if (S.classList.contains("dhx_in_move")) {
              const w = D.querySelectorAll(f);
              for (let E = 0; E < w.length; E++)
                w[E].classList.contains("dhx_in_move") || w[E].remove();
            } else
              S.remove();
        }
      }, _addEvents: function(m, b, D, k) {
        var S = c._timeline_update_events_html.call(b, m);
        D.innerHTML = S;
      }, getVisibleEventsForRow: function(m, b, D, k) {
        var S = [];
        if (m.render == "cell")
          S = D;
        else {
          var f = D[k];
          if (f)
            for (var w = 0, E = f.length; w < E; w++) {
              var M, N, T = f[w], C = k + "_" + T.id;
              D.$coordinates && D.$coordinates[C] ? (M = D.$coordinates[C].xStart, N = D.$coordinates[C].xEnd) : (M = c._timeline_getX(T, !1, m), N = c._timeline_getX(T, !0, m), D.$coordinates && (D.$coordinates[C] = { xStart: M, xEnd: N })), c._timeline_smart_render.isInXViewPort({ left: M, right: N }, b) && (S.push(T), this._rendered_events_cache[k] || (this._rendered_events_cache[k] = []), this._rendered_events_cache[k].push(String(T.id)));
            }
        }
        return S;
      }, getVisibleRowCellsHTML: function(m, b, D, k, S) {
        for (var f, w = "", E = this._rendered_header_cache, M = 0; M < E.length; M++) {
          var N = E[M];
          f = m._h_cols[N].left - m.dx, c._ignores[N] ? m.render == "cell" ? w += c._timeline_get_html_for_cell_ignores(D) : w += c._timeline_get_html_for_bar_ignores() : m.render == "cell" ? w += c._timeline_get_html_for_cell(N, S, m, k[S][N], D, f) : w += c._timeline_get_html_for_bar(N, S, m, k[S], f);
        }
        return w;
      }, getVisibleTimelineRowsHTML: function(m, b, D, k) {
        var S = "", f = c._timeline_get_cur_row_stats(m, k);
        f = c._timeline_get_fit_events_stats(m, k, f);
        var w = m._label_rows[k], E = c.templates[m.name + "_row_class"], M = { view: m, section: w.section, template: E };
        return m.render == "cell" ? (S += c._timeline_get_html_for_cell_data_row(k, f, w.top, w.section.key, M), S += this.getVisibleRowCellsHTML(m, b, f, D, k), S += "</div>") : (S += c._timeline_get_html_for_bar_matrix_line(k, f, w.top, w.section.key, M), S += c._timeline_get_html_for_bar_data_row(f, M), S += this.getVisibleRowCellsHTML(m, b, f, D, k), S += "</div></div>"), S;
      }, updateGridRows: function(m, b) {
        this._rows_to_delete.length && this._deleteGridRows(this._rows_to_delete, m), this._rows_to_add.length && this._addGridRows(this._rows_to_add, m, b);
      }, _deleteGridRows: function(m, b) {
        if (c.$container.querySelector(".dhx_cal_data .dhx_timeline_data_col")) {
          for (var D = 0; D < m.length; D++) {
            const k = b.y_unit[m[D]] ? b.y_unit[m[D]].key : null;
            b._divBySectionId[k] && (b._divBySectionId[k].remove(), delete b._divBySectionId[k]);
          }
          this._rows_to_delete = [];
        }
      }, _addGridRows: function(m, b, D) {
        if (!(E = c.$container.querySelector(".dhx_cal_data .dhx_timeline_data_col")))
          return;
        for (var k = this.getPreparedEvents(b), S = "", f = 0; f < m.length; f++)
          S += this.getVisibleTimelineRowsHTML(b, D, k, m[f]);
        const w = document.createElement("template");
        w.innerHTML = S, E.appendChild(w.content);
        var E = c.$container.querySelector(".dhx_cal_data .dhx_timeline_data_col");
        b._divBySectionId = {};
        for (let N = 0, T = E.children.length; N < T; N++) {
          var M = E.children[N];
          M.hasAttribute("data-section-id") && (b._divBySectionId[M.getAttribute("data-section-id")] = M);
        }
        for (f = 0; f < m.length; f++) {
          const N = b.y_unit[m[f]] ? b.y_unit[m[f]].key : null;
          c._timeline_finalize_section_add(b, b.y_unit[m[f]].key, b._divBySectionId[N]);
        }
        c._mark_now && c._mark_now(), this._rows_to_add = [];
      }, updateGridCols: function(m, b) {
        for (var D = this._rendered_header_cache, k = {}, S = 0; S < D.length; S++)
          k[D[S]] = !0;
        c.$container.querySelectorAll(".dhx_timeline_data_row").forEach((function(f) {
          const w = f.querySelectorAll("[data-col-id]"), E = Array.prototype.reduce.call(w, function(C, A) {
            return C[A.dataset.colId] = A, C;
          }, {});
          var M = [], N = [];
          for (var T in E)
            k[T] || M.push(E[T]);
          for (var T in k)
            E[T] || N.push(T);
          M.forEach(function(C) {
            C.remove();
          }), N.length && this._addGridCols(f, N, m, b);
        }).bind(this));
      }, _addGridCols: function(m, b, D, k) {
        if (!c.$container.querySelector(".dhx_cal_data .dhx_timeline_data_col"))
          return;
        var S = this.getPreparedEvents(D);
        const f = m.closest("[data-section-id]").getAttribute("data-section-id"), w = D.order[f];
        var E = "", M = c._timeline_get_cur_row_stats(D, w);
        M = c._timeline_get_fit_events_stats(D, w, M);
        var N = m;
        if (N) {
          for (var T = 0; T < b.length; T++)
            if (!N.querySelector('[data-col-id="' + b[T] + '"]')) {
              var C = this.getVisibleGridCell(D, k, M, S, w, b[T]);
              C && (E += C);
            }
          const A = document.createElement("template");
          A.innerHTML = E, N.appendChild(A.content);
        }
      }, getVisibleGridCell: function(m, b, D, k, S, f) {
        if (m._h_cols[f]) {
          var w = "", E = m._h_cols[f].left - m.dx;
          return m.render == "cell" ? c._ignores[f] || (w += c._timeline_get_html_for_cell(f, S, m, k[S][f], D, E)) : c._ignores[f] || (w += c._timeline_get_html_for_bar(f, S, m, k[S], E)), w;
        }
      } }, c.attachEvent("onClearAll", function() {
        c._timeline_smart_render._prepared_events_cache = null, c._timeline_smart_render._rendered_events_cache = [];
      }), c.attachEvent("onBeforeLightbox", function() {
        return c._timeline_smart_render.clearPreparedEventsCache(), !0;
      });
    }(e);
  }, e._temp_matrix_scope();
}, tooltip: function(e) {
  e.config.tooltip_timeout = 30, e.config.tooltip_offset_y = 20, e.config.tooltip_offset_x = 10, e.config.tooltip_hide_timeout = 30;
  const i = new jn(e);
  e.ext.tooltips = i, e.attachEvent("onSchedulerReady", function() {
    i.tooltipFor({ selector: "[" + e.config.event_attribute + "]", html: (t) => {
      if (e._mobile && !e.config.touch_tooltip)
        return;
      const a = e._locate_event(t.target);
      if (e.getEvent(a)) {
        const o = e.getEvent(a);
        return e.templates.tooltip_text(o.start_date, o.end_date, o);
      }
      return null;
    }, global: !1 });
  }), e.attachEvent("onDestroy", function() {
    i.destructor();
  }), e.attachEvent("onLightbox", function() {
    i.hideTooltip();
  }), e.attachEvent("onBeforeDrag", function() {
    return e._mobile && e.config.touch_tooltip || i.hideTooltip(), !0;
  }), e.attachEvent("onEventDeleted", function() {
    return i.hideTooltip(), !0;
  });
}, treetimeline: function(e) {
  var i;
  e.attachEvent("onTimelineCreated", function(t) {
    t.render == "tree" && (t.y_unit_original = t.y_unit, t.y_unit = e._getArrayToDisplay(t.y_unit_original), e.attachEvent("onOptionsLoadStart", function() {
      t.y_unit = e._getArrayToDisplay(t.y_unit_original);
    }), e.form_blocks[t.name] = { render: function(a) {
      return "<div class='dhx_section_timeline' style='overflow: hidden;'></div>";
    }, set_value: function(a, o, r, s) {
      var _ = e._getArrayForSelect(e.matrix[s.type].y_unit_original, s.type);
      a.innerHTML = "";
      var n = document.createElement("select");
      a.appendChild(n);
      var d = a.getElementsByTagName("select")[0];
      !d._dhx_onchange && s.onchange && (d.addEventListener("change", s.onchange), d._dhx_onchange = !0);
      for (var l = 0; l < _.length; l++) {
        var u = document.createElement("option");
        u.value = _[l].key, u.value == r[e.matrix[s.type].y_property] && (u.selected = !0), u.innerHTML = _[l].label, d.appendChild(u);
      }
    }, get_value: function(a, o, r) {
      return a.firstChild.value;
    }, focus: function(a) {
    } });
  }), e.attachEvent("onBeforeSectionRender", function(t, a, o) {
    let r = {};
    if (t == "tree") {
      let s, _, n, d, l, u, g, x;
      d = "dhx_matrix_scell dhx_treetimeline", a.children ? (s = o.folder_dy || o.dy, o.folder_dy && !o.section_autoheight && (n = "height:" + o.folder_dy + "px;"), _ = "dhx_row_folder", d += " folder", a.open ? d += " opened" : d += " closed", l = "<div class='dhx_scell_expand'></div>", u = o.folder_events_available ? "dhx_data_table folder_events" : "dhx_data_table folder") : (s = o.dy, _ = "dhx_row_item", d += " item", l = "", u = "dhx_data_table"), o.columns && (d += " dhx_matrix_scell_columns"), d += e.templates[o.name + "_scaley_class"](a.key, a.label, a) ? " " + e.templates[o.name + "_scaley_class"](a.key, a.label, a) : "";
      const y = `var(--dhx-scheduler-treetimeline-level-padding) * ${a.level}`;
      x = a.level < 2 ? `calc(${y} + 4px)` : `calc(${y})`;
      const h = `style='--dhx-scheduler-treetimeline-level-padding-value: ${x}'`;
      g = o.columns && o.columns.length ? `<div class='dhx_scell_name'><div class='dhx_scell_level' ${h}>${l}</div>${e.templates[o.name + "_scale_label"](a.key, a.label, a) || a.label}</div>` : `<div class='dhx_scell_level' ${h}>${l}<div class='dhx_scell_name'>${e.templates[o.name + "_scale_label"](a.key, a.label, a) || a.label}</div></div>`, r = { height: s, style_height: n, tr_className: _, td_className: d, td_content: g, table_className: u };
    }
    return r;
  }), e.attachEvent("onBeforeEventChanged", function(t, a, o) {
    if (e._isRender("tree"))
      for (var r = e._get_event_sections ? e._get_event_sections(t) : [t[e.matrix[e._mode].y_property]], s = 0; s < r.length; s++) {
        var _ = e.getSection(r[s]);
        if (_ && _.children && !e.matrix[e._mode].folder_events_available)
          return o || (t[e.matrix[e._mode].y_property] = i), !1;
      }
    return !0;
  }), e.attachEvent("onBeforeDrag", function(t, a, o) {
    if (e._isRender("tree")) {
      var r, s = e._locate_cell_timeline(o);
      if (s && (r = e.matrix[e._mode].y_unit[s.y].key, e.matrix[e._mode].y_unit[s.y].children && !e.matrix[e._mode].folder_events_available))
        return !1;
      var _ = e.getEvent(t), n = e.matrix[e._mode].y_property;
      i = _ && _[n] ? _[n] : r;
    }
    return !0;
  }), e._getArrayToDisplay = function(t) {
    var a = [], o = function(r, s, _, n) {
      for (var d = s || 0, l = 0; l < r.length; l++) {
        var u = r[l];
        u.level = d, u.$parent = _ || null, u.children && u.key === void 0 && (u.key = e.uid()), n || a.push(u), u.children && o(u.children, d + 1, u.key, n || !u.open);
      }
    };
    return o(t), a;
  }, e._getArrayForSelect = function(t, a) {
    var o = [], r = function(s) {
      for (var _ = 0; _ < s.length; _++)
        e.matrix[a].folder_events_available ? o.push(s[_]) : s[_].children || o.push(s[_]), s[_].children && r(s[_].children);
    };
    return r(t), o;
  }, e._toggleFolderDisplay = function(t, a, o) {
    var r = function(_, n, d, l) {
      for (var u = 0; u < n.length && (n[u].key != _ && !l || !n[u].children || (n[u].open = d !== void 0 ? d : !n[u].open, l)); u++)
        n[u].children && r(_, n[u].children, d, l);
    }, s = e.getSection(t);
    a !== void 0 || o || (a = !s.open), e.callEvent("onBeforeFolderToggle", [s, a, o]) && (r(t, e.matrix[e._mode].y_unit_original, a, o), e.matrix[e._mode].y_unit = e._getArrayToDisplay(e.matrix[e._mode].y_unit_original), e.callEvent("onOptionsLoad", []), e.callEvent("onAfterFolderToggle", [s, a, o]));
  }, e.attachEvent("onCellClick", function(t, a, o, r, s) {
    e._isRender("tree") && (e.matrix[e._mode].folder_events_available || e.matrix[e._mode].y_unit[a] !== void 0 && e.matrix[e._mode].y_unit[a].children && e._toggleFolderDisplay(e.matrix[e._mode].y_unit[a].key));
  }), e.attachEvent("onYScaleClick", function(t, a, o) {
    e._isRender("tree") && a.children && e._toggleFolderDisplay(a.key);
  }), e.getSection = function(t) {
    if (e._isRender("tree")) {
      var a, o = function(r, s) {
        for (var _ = 0; _ < s.length; _++)
          s[_].key == r && (a = s[_]), s[_].children && o(r, s[_].children);
      };
      return o(t, e.matrix[e._mode].y_unit_original), a || null;
    }
  }, e.deleteSection = function(t) {
    if (e._isRender("tree")) {
      var a = !1, o = function(r, s) {
        for (var _ = 0; _ < s.length && (s[_].key == r && (s.splice(_, 1), a = !0), !a); _++)
          s[_].children && o(r, s[_].children);
      };
      return o(t, e.matrix[e._mode].y_unit_original), e.matrix[e._mode].y_unit = e._getArrayToDisplay(e.matrix[e._mode].y_unit_original), e.callEvent("onOptionsLoad", []), a;
    }
  }, e.deleteAllSections = function() {
    e._isRender("tree") && (e.matrix[e._mode].y_unit_original = [], e.matrix[e._mode].y_unit = e._getArrayToDisplay(e.matrix[e._mode].y_unit_original), e.callEvent("onOptionsLoad", []));
  }, e.addSection = function(t, a) {
    if (e._isRender("tree")) {
      var o = !1, r = function(s, _, n) {
        if (a)
          for (var d = 0; d < n.length && (n[d].key == _ && n[d].children && (n[d].children.push(s), o = !0), !o); d++)
            n[d].children && r(s, _, n[d].children);
        else
          n.push(s), o = !0;
      };
      return r(t, a, e.matrix[e._mode].y_unit_original), e.matrix[e._mode].y_unit = e._getArrayToDisplay(e.matrix[e._mode].y_unit_original), e.callEvent("onOptionsLoad", []), o;
    }
  }, e.openAllSections = function() {
    e._isRender("tree") && e._toggleFolderDisplay(1, !0, !0);
  }, e.closeAllSections = function() {
    e._isRender("tree") && e._toggleFolderDisplay(1, !1, !0);
  }, e.openSection = function(t) {
    e._isRender("tree") && e._toggleFolderDisplay(t, !0);
  }, e.closeSection = function(t) {
    e._isRender("tree") && e._toggleFolderDisplay(t, !1);
  };
}, units: function(e) {
  e._props = {}, e.createUnitsView = function(i, t, a, o, r, s, _) {
    function n(u) {
      return Math.round((e._correct_shift(+u, 1) - +e._min_date) / 864e5);
    }
    typeof i == "object" && (a = i.list, t = i.property, o = i.size || 0, r = i.step || 1, s = i.skip_incorrect, _ = i.days || 1, i = i.name), e._props[i] = { map_to: t, options: a, step: r, position: 0, days: _, layout: "units" }, o > e._props[i].options.length && (e._props[i]._original_size = o, o = 0), e._props[i].size = o, e._props[i].skip_incorrect = s || !1, e.date[i + "_start"] = e.date.day_start, e.templates[i + "_date"] = function(u, g) {
      return e._props[i].days > 1 ? e.templates.week_date(u, g) : e.templates.day_date(u);
    }, e._get_unit_index = function(u, g) {
      var x = u.position || 0, y = n(g), h = u.size || u.options.length;
      return y >= h && (y %= h), x + y;
    }, e.templates[i + "_scale_text"] = function(u, g, x) {
      return x.css ? "<span class='" + x.css + "'>" + g + "</span>" : g;
    }, e.templates[i + "_scale_date"] = function(u) {
      var g = e._props[i], x = g.options;
      if (!x.length)
        return "";
      var y = x[e._get_unit_index(g, u)], h = n(u), v = g.size || g.options.length, c = e.date.add(e.getState().min_date, Math.floor(h / v), "day");
      return e.templates[i + "_scale_text"](y.key, y.label, y, c);
    }, e.templates[i + "_second_scale_date"] = function(u) {
      return e.templates.week_scale_date(u);
    }, e.date["add_" + i] = function(u, g) {
      return e.date.add(u, g * e._props[i].days, "day");
    }, e.date["get_" + i + "_end"] = function(u) {
      const g = e._props[i], x = g.size || g.options.length, y = Math.min(x, g.options.length);
      return e.date.add(u, y * e._props[i].days, "day");
    }, e.attachEvent("onOptionsLoad", function() {
      for (var u = e._props[i], g = u.order = {}, x = u.options, y = 0; y < x.length; y++)
        g[x[y].key] = y;
      u._original_size && u.size === 0 && (u.size = u._original_size, delete u._original_size), u.size > x.length ? (u._original_size = u.size, u.position = 0, u.size = 0) : u.size = u._original_size || u.size, e._date && e._mode == i && e.setCurrentView(e._date, e._mode);
    }), e["mouse_" + i] = function(u) {
      var g = e._props[this._mode];
      if (g) {
        if (u = this._week_indexes_from_pos(u), this._drag_event || (this._drag_event = {}), this._drag_id && this._drag_mode && (this._drag_event._dhx_changed = !0), this._drag_mode && this._drag_mode == "new-size" && g.days && g.days > 1) {
          var x = e._get_event_sday(e._events[e._drag_id]);
          Math.floor(u.x / g.options.length) != Math.floor(x / g.options.length) && (u.x = x);
        }
        var y = g.size || g.options.length, h = u.x % y, v = Math.min(h + g.position, g.options.length - 1);
        u.section = (g.options[v] || {}).key, u.x = Math.floor(u.x / y);
        var c = this.getEvent(this._drag_id);
        this._update_unit_section({ view: g, event: c, pos: u });
      }
      return u.force_redraw = !0, u;
    };
    var d = !1;
    function l() {
      d && (e.xy.scale_height /= 2, d = !1);
    }
    e[i + "_view"] = function(u) {
      var g = e._props[e._mode];
      u ? (g && g.days > 1 ? d || (d = e.xy.scale_height, e.xy.scale_height = 2 * e.xy.scale_height) : l(), e._reset_scale()) : l();
    }, e.callEvent("onOptionsLoad", []);
  }, e._update_unit_section = function(i) {
    var t = i.view, a = i.event, o = i.pos;
    a && (a[t.map_to] = o.section);
  }, e.scrollUnit = function(i) {
    var t = e._props[this._mode];
    t && (t.position = Math.min(Math.max(0, t.position + i), t.options.length - t.size), this.setCurrentView());
  }, function() {
    var i = function(y) {
      var h = e._props[e._mode];
      if (h && h.order && h.skip_incorrect) {
        for (var v = [], c = 0; c < y.length; c++)
          h.order[y[c][h.map_to]] !== void 0 && v.push(y[c]);
        y.splice(0, y.length), y.push.apply(y, v);
      }
      return y;
    }, t = e._pre_render_events_table;
    e._pre_render_events_table = function(y, h) {
      return y = i(y), t.apply(this, [y, h]);
    };
    var a = e._pre_render_events_line;
    e._pre_render_events_line = function(y, h) {
      return y = i(y), a.apply(this, [y, h]);
    };
    var o = function(y, h) {
      if (y && y.order[h[y.map_to]] === void 0)
        return y.options.length && (h[y.map_to] = y.options[0].key), !0;
    }, r = e.is_visible_events;
    e.is_visible_events = function(y) {
      var h = r.apply(this, arguments);
      if (h) {
        var v = e._props[this._mode];
        if (v && v.size) {
          var c = v.order[y[v.map_to]];
          if (c < v.position || c >= v.size + v.position)
            return !1;
        }
      }
      return h;
    };
    var s = e._process_ignores;
    e._process_ignores = function(y, h, v, c, p) {
      if (e._props[this._mode]) {
        this._ignores = {}, this._ignores_detected = 0;
        var m = e["ignore_" + this._mode];
        if (m) {
          var b = e._props && e._props[this._mode] ? e._props[this._mode].size || e._props[this._mode].options.length : 1;
          h /= b;
          for (var D = new Date(y), k = 0; k < h; k++) {
            if (m(D))
              for (var S = (k + 1) * b, f = k * b; f < S; f++)
                this._ignores_detected += 1, this._ignores[f] = !0, p && h++;
            D = e.date.add(D, c, v), e.date[v + "_start"] && (D = e.date[v + "_start"](D));
          }
        }
      } else
        s.call(this, y, h, v, c, p);
    };
    var _ = e._reset_scale;
    e._reset_scale = function() {
      var y = e._props[this._mode];
      y && (y.size && y.position && y.size + y.position > y.options.length ? y.position = Math.max(0, y.options.length - y.size) : y.size || (y.position = 0), y.size && y.size > y.options.length && (y.size = y.options.length));
      var h = _.apply(this, arguments);
      if (y) {
        this._max_date = this.date.add(this._min_date, y.days, "day");
        for (var v = this._els.dhx_cal_data[0].childNodes, c = 0; c < v.length; c++)
          v[c].classList.remove("dhx_scale_holder_now");
        var p = this._currentDate();
        if (p.valueOf() >= this._min_date && p.valueOf() < this._max_date) {
          var m = Math.floor((p - e._min_date) / 864e5), b = y.size || y.options.length, D = m * b, k = D + b;
          for (c = D; c < k; c++)
            v[c] && v[c].classList.add("dhx_scale_holder_now");
        }
        if (y.size && y.size < y.options.length) {
          var S = this._els.dhx_cal_header[0], f = document.createElement("div");
          y.position && (this._waiAria.headerButtonsAttributes(f, ""), e.config.rtl ? (f.className = "dhx_cal_next_button", f.style.cssText = "left:auto;margin-top:-8px;right:0px;position:absolute;") : (f.className = "dhx_cal_prev_button", f.style.cssText = "left:1px;margin-top:-8px;position:absolute;"), S.firstChild.appendChild(f), f.addEventListener("click", function(w) {
            e.scrollUnit(-1 * y.step), w.preventDefault();
          })), y.position + y.size < y.options.length && (this._waiAria.headerButtonsAttributes(f, ""), f = document.createElement("div"), e.config.rtl ? (f.className = "dhx_cal_prev_button", f.style.cssText = "left:1px;margin-top:-8px;position:absolute;") : (f.className = "dhx_cal_next_button", f.style.cssText = "left:auto;margin-top:-8px;right:0px;position:absolute;"), S.lastChild.appendChild(f), f.addEventListener("click", function() {
            e.scrollUnit(y.step);
          }));
        }
      }
      return h;
    };
    var n = e._get_view_end;
    e._get_view_end = function() {
      var y = e._props[this._mode];
      if (y && y.days > 1) {
        var h = this._get_timeunit_start();
        return e.date.add(h, y.days, "day");
      }
      return n.apply(this, arguments);
    };
    var d = e._render_x_header;
    e._render_x_header = function(y, h, v, c) {
      var p = e._props[this._mode];
      if (!p || p.days <= 1)
        return d.apply(this, arguments);
      if (p.days > 1) {
        var m = c.querySelector(".dhx_second_cal_header");
        m || ((m = document.createElement("div")).className = "dhx_second_cal_header", c.appendChild(m));
        var b = e.xy.scale_height;
        e.xy.scale_height = Math.ceil(b / 2), d.call(this, y, h, v, m, Math.ceil(e.xy.scale_height));
        var D = p.size || p.options.length;
        if ((y + 1) % D === 0) {
          var k = document.createElement("div");
          k.className = "dhx_scale_bar dhx_second_scale_bar";
          var S = this.date.add(this._min_date, Math.floor(y / D), "day");
          this.templates[this._mode + "_second_scalex_class"] && (k.className += " " + this.templates[this._mode + "_second_scalex_class"](new Date(S)));
          var f, w = this._cols[y] * D;
          f = D > 1 && this.config.rtl ? this._colsS[y - (D - 1)] - this.xy.scroll_width : D > 1 ? this._colsS[y - (D - 1)] - this.xy.scale_width : h, this.set_xy(k, w, this.xy.scale_height, f, 0), k.innerHTML = this.templates[this._mode + "_second_scale_date"](new Date(S), this._mode), m.appendChild(k);
        }
        e.xy.scale_height = b;
      }
    };
    var l = e._get_event_sday;
    e._get_event_sday = function(y) {
      var h = e._props[this._mode];
      return h ? h.days <= 1 ? (o(h, y), this._get_section_sday(y[h.map_to])) : Math.floor((y.end_date.valueOf() - 1 - 60 * y.end_date.getTimezoneOffset() * 1e3 - (e._min_date.valueOf() - 60 * e._min_date.getTimezoneOffset() * 1e3)) / 864e5) * (h.size || h.options.length) + h.order[y[h.map_to]] - h.position : l.call(this, y);
    }, e._get_section_sday = function(y) {
      var h = e._props[this._mode];
      return h.order[y] - h.position;
    };
    var u = e.locate_holder_day;
    e.locate_holder_day = function(y, h, v) {
      var c, p = e._props[this._mode];
      return p ? (v ? o(p, v) : (v = { start_date: y, end_date: y }, c = 0), p.days <= 1 ? 1 * (c === void 0 ? p.order[v[p.map_to]] : c) + (h ? 1 : 0) - p.position : Math.floor((v.start_date.valueOf() - e._min_date.valueOf()) / 864e5) * (p.size || p.options.length) + 1 * (c === void 0 ? p.order[v[p.map_to]] : c) + (h ? 1 : 0) - p.position) : u.apply(this, arguments);
    };
    var g = e._time_order;
    e._time_order = function(y) {
      var h = e._props[this._mode];
      h ? y.sort(function(v, c) {
        return h.order[v[h.map_to]] > h.order[c[h.map_to]] ? 1 : -1;
      }) : g.apply(this, arguments);
    };
    var x = e._pre_render_events_table;
    e._pre_render_events_table = function(y, h) {
      var v = e._props[this._mode];
      if (v && v.days > 1) {
        for (var c, p = {}, m = 0; m < y.length; m++) {
          var b = y[m];
          if (e.isOneDayEvent(y[m]))
            p[S = +e.date.date_part(new Date(b.start_date))] || (p[S] = []), p[S].push(b);
          else {
            var D = new Date(Math.min(+b.end_date, +this._max_date)), k = new Date(Math.max(+b.start_date, +this._min_date));
            for (k = e.date.day_start(k), y.splice(m, 1), m--; +k < +D; ) {
              var S, f = this._copy_event(b);
              f.start_date = k, f.end_date = T(f.start_date), k = e.date.add(k, 1, "day"), p[S = +e.date.date_part(new Date(k))] || (p[S] = []), p[S].push(f);
            }
          }
        }
        y = [];
        for (var m in p) {
          var w = x.apply(this, [p[m], h]), E = this._colsS.heights;
          (!c || E[0] > c[0]) && (c = E.slice()), y.push.apply(y, w);
        }
        var M = this._colsS.heights;
        for (M.splice(0, M.length), M.push.apply(M, c), m = 0; m < y.length; m++)
          if (this._ignores[y[m]._sday])
            y.splice(m, 1), m--;
          else {
            var N = y[m];
            N._first_chunk = N._last_chunk = !1, this.getEvent(N.id)._sorder = N._sorder;
          }
        y.sort(function(C, A) {
          return C.start_date.valueOf() == A.start_date.valueOf() ? C.id > A.id ? 1 : -1 : C.start_date > A.start_date ? 1 : -1;
        });
      } else
        y = x.apply(this, [y, h]);
      function T(C) {
        var A = e.date.add(C, 1, "day");
        return A = e.date.date_part(A);
      }
      return y;
    }, e.attachEvent("onEventAdded", function(y, h) {
      if (this._loading)
        return !0;
      for (var v in e._props) {
        var c = e._props[v];
        h[c.map_to] === void 0 && c.options[0] && (h[c.map_to] = c.options[0].key);
      }
      return !0;
    }), e.attachEvent("onEventCreated", function(y, h) {
      var v = e._props[this._mode];
      if (v && h) {
        var c = this.getEvent(y);
        o(v, c);
        var p = this._mouse_coords(h);
        this._update_unit_section({ view: v, event: c, pos: p }), this.event_updated(c);
      }
      return !0;
    });
  }();
}, url: function(e) {
  e._get_url_nav = function() {
    return function() {
      const r = /* @__PURE__ */ Object.create(null), s = (document.location.hash || "").replace("#", "");
      if (!s)
        return r;
      const _ = s.split(","), n = ["__proto__", "constructor", "prototype"];
      for (let d = 0; d < _.length; d++) {
        const l = _[d].split("=");
        l.length !== 2 || n.includes(l[0]) || (r[l[0]] = l[1]);
      }
      return r;
    }();
  };
  const i = e.date.date_to_str("%Y-%m-%d"), t = e._getInitialState;
  function a(r) {
    const s = e._date || e.getState().date, _ = e.getState().mode, n = ["date=" + i(s), "mode=" + _];
    r && n.push("event=" + r), document.location.hash = "#" + n.join(",");
  }
  e._getInitialState = function(r) {
    const s = t.call(this, r), _ = e._get_url_nav ? e._get_url_nav() : null;
    if (!_)
      return s;
    const n = { date: s.date, mode: s.mode };
    if (_.date) {
      const d = e.date.str_to_date("%Y-%m-%d");
      try {
        const l = d(_.date);
        isNaN(+l) || (n.date = l);
      } catch {
      }
    }
    if (_.mode)
      try {
        this.isViewExists(_.mode) && (n.mode = _.mode);
      } catch {
      }
    return n;
  };
  let o = null;
  e.attachEvent("onSchedulerReady", function() {
    const r = e._get_url_nav();
    return r.event && (o = r.event, function(s) {
      if (!s)
        return;
      const _ = function() {
        if (!e.$destroyed)
          return !!e.getEvent(s) && (e.showEvent(s), !0);
      };
      if (_())
        return;
      const n = e.attachEvent("onParse", function() {
        return _(), e.detachEvent(n), !0;
      });
    }(r.event)), a(o), !0;
  }), e.attachEvent("onAfterEventDisplay", function() {
    return o = null, a(null), !0;
  }), e.attachEvent("onViewChange", function() {
    return a(o), !0;
  });
}, week_agenda: function(e) {
  var i;
  e._wa = {}, e.xy.week_agenda_scale_height = 20, e.templates.week_agenda_event_text = function(t, a, o, r) {
    return e.templates.event_date(t) + " " + o.text;
  }, e.date.week_agenda_start = e.date.week_start, e.date.week_agenda_end = function(t) {
    return e.date.add(t, 7, "day");
  }, e.date.add_week_agenda = function(t, a) {
    return e.date.add(t, 7 * a, "day");
  }, e.attachEvent("onSchedulerReady", function() {
    var t = e.templates;
    t.week_agenda_date || (t.week_agenda_date = t.week_date);
  }), i = e.date.date_to_str("%l, %F %d"), e.templates.week_agenda_scale_date = function(t) {
    return i(t);
  }, e.attachEvent("onTemplatesReady", function() {
    var t = e.render_data;
    function a(o) {
      return `<div class='dhx_wa_day_cont'>
	<div class='dhx_wa_scale_bar'></div>
	<div class='dhx_wa_day_data' data-day='${o}'></div>
</div>`;
    }
    e.render_data = function(o) {
      if (this._mode != "week_agenda")
        return t.apply(this, arguments);
      e.week_agenda_view(!0);
    }, e.week_agenda_view = function(o) {
      e._min_date = e.date.week_start(e._date), e._max_date = e.date.add(e._min_date, 1, "week"), e.set_sizes(), o ? (e._table_view = e._allow_dnd = !0, e.$container.querySelector(".dhx_cal_header").style.display = "none", e._els.dhx_cal_date[0].innerHTML = "", function() {
        let r;
        e._els.dhx_cal_data[0].innerHTML = "", e._reset_rendered_events(), r = e.config.container_autoresize ? "dhx_wa_row_autoresize" : "dhx_wa_row";
        let s = `<div class="dhx_week_agenda_wrapper">
									<div class=${r}>
										${a(0)}
										${a(3)}
									</div>
									<div class=${r}>
										${a(1)}
										${a(4)}
									</div>
									<div class=${r}>
										${a(2)}
										<div class='dhx_wa_weekday'>
											${a(5)}
											${a(6)}
										</div>
									</div>
								</div>`;
        var _ = e._getNavDateElement();
        _ && (_.innerHTML = e.templates[e._mode + "_date"](e._min_date, e._max_date, e._mode)), e._els.dhx_cal_data[0].innerHTML = s;
        const n = e.$container.querySelectorAll(".dhx_wa_day_cont");
        e._wa._selected_divs = [];
        var d = e.get_visible_events(), l = e.date.week_start(e._date), u = e.date.add(l, 1, "day");
        const g = { 3: 1, 1: 2, 4: 3, 2: 4 };
        for (var x = 0; x < 7; x++) {
          let f = x;
          g.hasOwnProperty(x) && (f = g[x]), n[f]._date = l, n[f].setAttribute("data-date", e.templates.format_date(l)), e._waiAria.weekAgendaDayCell(n[f], l);
          var y = n[f].querySelector(".dhx_wa_scale_bar"), h = n[f].querySelector(".dhx_wa_day_data");
          y.innerHTML = e.templates.week_agenda_scale_date(l);
          for (var v = [], c = 0; c < d.length; c++) {
            var p = d[c];
            p.start_date < u && p.end_date > l && v.push(p);
          }
          v.sort(function(w, E) {
            return w.start_date.valueOf() == E.start_date.valueOf() ? w.id > E.id ? 1 : -1 : w.start_date > E.start_date ? 1 : -1;
          });
          for (var m = 0; m < v.length; m++) {
            var b = v[m], D = document.createElement("div"), k = e.templates.event_class(b.start_date, b.end_date, b);
            D.classList.add("dhx_wa_ev_body"), k && D.classList.add(k), e.config.rtl && D.classList.add("dhx_wa_ev_body_rtl"), b._text_style && (D.style.cssText = b._text_style), b.color && D.style.setProperty("--dhx-scheduler-event-background", b.color), b.textColor && D.style.setProperty("--dhx-scheduler-event-color", b.textColor), e._select_id && b.id == e._select_id && (e.config.week_agenda_select || e.config.week_agenda_select === void 0) && (D.classList.add("dhx_cal_event_selected"), e._wa._selected_divs.push(D));
            var S = "";
            b._timed || (S = "middle", b.start_date.valueOf() >= l.valueOf() && b.start_date.valueOf() <= u.valueOf() && (S = "start"), b.end_date.valueOf() >= l.valueOf() && b.end_date.valueOf() <= u.valueOf() && (S = "end")), D.innerHTML = e.templates.week_agenda_event_text(b.start_date, b.end_date, b, l, S), D.setAttribute("event_id", b.id), D.setAttribute(e.config.event_attribute, b.id), e._rendered.push(D), e._waiAria.weekAgendaEvent(D, b), h.appendChild(D);
          }
          l = e.date.add(l, 1, "day"), u = e.date.add(u, 1, "day");
        }
      }()) : (e._table_view = e._allow_dnd = !1, e.$container.querySelector(".dhx_cal_header").style.display = "");
    }, e.mouse_week_agenda = function(o) {
      var r = o.ev;
      const s = o.ev.target.closest(".dhx_wa_day_cont");
      let _;
      if (s && (_ = s._date), !_)
        return o;
      o.x = 0;
      var n = _.valueOf() - e._min_date.valueOf();
      if (o.y = Math.ceil(n / 6e4 / this.config.time_step), this._drag_mode == "move" && this._drag_pos && this._is_pos_changed(this._drag_pos, o)) {
        var d;
        this._drag_event._dhx_changed = !0, this._select_id = this._drag_id;
        for (var l = 0; l < e._rendered.length; l++)
          e._drag_id == this._rendered[l].getAttribute(this.config.event_attribute) && (d = this._rendered[l]);
        if (!e._wa._dnd) {
          var u = d.cloneNode(!0);
          this._wa._dnd = u, u.className = d.className, u.id = "dhx_wa_dnd", u.className += " dhx_wa_dnd", document.body.appendChild(u);
        }
        var g = document.getElementById("dhx_wa_dnd");
        g.style.top = (r.pageY || r.clientY) + 20 + "px", g.style.left = (r.pageX || r.clientX) + 20 + "px";
      }
      return o;
    }, e.attachEvent("onBeforeEventChanged", function(o, r, s) {
      if (this._mode == "week_agenda" && this._drag_mode == "move") {
        var _ = document.getElementById("dhx_wa_dnd");
        _.parentNode.removeChild(_), e._wa._dnd = !1;
      }
      return !0;
    }), e.attachEvent("onEventSave", function(o, r, s) {
      return s && this._mode == "week_agenda" && (this._select_id = o), !0;
    }), e._wa._selected_divs = [], e.attachEvent("onClick", function(o, r) {
      if (this._mode == "week_agenda" && (e.config.week_agenda_select || e.config.week_agenda_select === void 0)) {
        if (e._wa._selected_divs)
          for (var s = 0; s < this._wa._selected_divs.length; s++) {
            var _ = this._wa._selected_divs[s];
            _.className = _.className.replace(/ dhx_cal_event_selected/, "");
          }
        return this.for_rendered(o, function(n) {
          n.className += " dhx_cal_event_selected", e._wa._selected_divs.push(n);
        }), e._select_id = o, !1;
      }
      return !0;
    });
  });
}, wp: function(e) {
  e.attachEvent("onLightBox", function() {
    if (this._cover)
      try {
        this._cover.style.height = this.expanded ? "100%" : (document.body.parentNode || document.body).scrollHeight + "px";
      } catch {
      }
  }), e.form_blocks.select.set_value = function(i, t, a) {
    t !== void 0 && t !== "" || (t = (i.firstChild.options[0] || {}).value), i.firstChild.value = t || "";
  };
}, year_view: function(e) {
  e.templates.year_date = function(_) {
    return e.date.date_to_str(e.locale.labels.year_tab + " %Y")(_);
  }, e.templates.year_month = e.date.date_to_str("%F"), e.templates.year_scale_date = e.date.date_to_str("%D"), e.templates.year_tooltip = function(_, n, d) {
    return d.text;
  };
  const i = function() {
    return e._mode == "year";
  }, t = function(_) {
    var n = e.$domHelpers.closest(_, "[data-cell-date]");
    return n && n.hasAttribute("data-cell-date") ? e.templates.parse_date(n.getAttribute("data-cell-date")) : null;
  };
  e.dblclick_dhx_year_grid = function(_) {
    if (i()) {
      const n = _.target;
      if (e.$domHelpers.closest(n, ".dhx_before") || e.$domHelpers.closest(n, ".dhx_after"))
        return !1;
      const d = t(n);
      if (d) {
        const l = d, u = this.date.add(l, 1, "day");
        !this.config.readonly && this.config.dblclick_create && this.addEventNow(l.valueOf(), u.valueOf(), _);
      }
    }
  }, e.attachEvent("onEventIdChange", function() {
    i() && this.year_view(!0);
  });
  var a = e.render_data;
  e.render_data = function(_) {
    if (!i())
      return a.apply(this, arguments);
    for (var n = 0; n < _.length; n++)
      this._year_render_event(_[n]);
  };
  var o = e.clear_view;
  e.clear_view = function() {
    if (!i())
      return o.apply(this, arguments);
    var _ = e._year_marked_cells;
    for (var n in _)
      _.hasOwnProperty(n) && _[n].classList.remove("dhx_year_event", "dhx_cal_datepicker_event");
    e._year_marked_cells = {};
  }, e._hideToolTip = function() {
    this._tooltip && (this._tooltip.style.display = "none", this._tooltip.date = new Date(9999, 1, 1));
  }, e._showToolTip = function(_, n, d, l) {
    if (this._tooltip) {
      if (this._tooltip.date.valueOf() == _.valueOf())
        return;
      this._tooltip.innerHTML = "";
    } else {
      var u = this._tooltip = document.createElement("div");
      u.className = "dhx_year_tooltip", this.config.rtl && (u.className += " dhx_tooltip_rtl"), document.body.appendChild(u), u.addEventListener("click", e._click.dhx_cal_data), u.addEventListener("click", function(p) {
        if (p.target.closest(`[${e.config.event_attribute}]`)) {
          const m = p.target.closest(`[${e.config.event_attribute}]`).getAttribute(e.config.event_attribute);
          e.showLightbox(m);
        }
      });
    }
    for (var g = this.getEvents(_, this.date.add(_, 1, "day")), x = "", y = 0; y < g.length; y++) {
      var h = g[y];
      if (this.filter_event(h.id, h)) {
        var v = h.color ? "--dhx-scheduler-event-background:" + h.color + ";" : "", c = h.textColor ? "--dhx-scheduler-event-color:" + h.textColor + ";" : "";
        x += "<div class='dhx_tooltip_line' style='" + v + c + "' event_id='" + g[y].id + "' " + this.config.event_attribute + "='" + g[y].id + "'>", x += "<div class='dhx_tooltip_date' style='" + v + c + "'>" + (g[y]._timed ? this.templates.event_date(g[y].start_date) : "") + "</div>", x += "<div class='dhx_event_icon icon_details'>&nbsp;</div>", x += this.templates.year_tooltip(g[y].start_date, g[y].end_date, g[y]) + "</div>";
      }
    }
    this._tooltip.style.display = "", this._tooltip.style.top = "0px", document.body.offsetWidth - n.left - this._tooltip.offsetWidth < 0 ? this._tooltip.style.left = n.left - this._tooltip.offsetWidth + "px" : this._tooltip.style.left = n.left + l.offsetWidth + "px", this._tooltip.date = _, this._tooltip.innerHTML = x, document.body.offsetHeight - n.top - this._tooltip.offsetHeight < 0 ? this._tooltip.style.top = n.top - this._tooltip.offsetHeight + l.offsetHeight + "px" : this._tooltip.style.top = n.top + "px";
  }, e._year_view_tooltip_handler = function(_) {
    if (i()) {
      var n = _.target || _.srcElement;
      n.tagName.toLowerCase() == "a" && (n = n.parentNode), e._getClassName(n).indexOf("dhx_year_event") != -1 ? e._showToolTip(e.templates.parse_date(n.getAttribute("data-year-date")), e.$domHelpers.getOffset(n), _, n) : e._hideToolTip();
    }
  }, e._init_year_tooltip = function() {
    e._detachDomEvent(e._els.dhx_cal_data[0], "mouseover", e._year_view_tooltip_handler), e.event(e._els.dhx_cal_data[0], "mouseover", e._year_view_tooltip_handler);
  }, e._get_year_cell = function(_) {
    const n = e.date.day_start(_), d = e.templates.format_date(n), l = this.$root.querySelectorAll(`.dhx_cal_data .dhx_cal_datepicker_date[data-cell-date="${d}"]`);
    for (let u = 0; u < l.length; u++)
      if (!e.$domHelpers.closest(l[u], ".dhx_after, .dhx_before"))
        return l[u];
    return null;
  }, e._year_marked_cells = {}, e._mark_year_date = function(_, n) {
    var d = e.templates.format_date(_), l = this._get_year_cell(_);
    if (l) {
      var u = this.templates.event_class(n.start_date, n.end_date, n);
      e._year_marked_cells[d] || (l.classList.add("dhx_year_event", "dhx_cal_datepicker_event"), l.setAttribute("data-year-date", d), l.setAttribute("date", d), e._year_marked_cells[d] = l), u && l.classList.add(u);
    }
  }, e._unmark_year_date = function(_) {
    var n = this._get_year_cell(_);
    n && n.classList.remove("dhx_year_event", "dhx_cal_datepicker_event");
  }, e._year_render_event = function(_) {
    var n = _.start_date;
    for (n = n.valueOf() < this._min_date.valueOf() ? this._min_date : this.date.date_part(new Date(n)); n < _.end_date; )
      if (this._mark_year_date(n, _), (n = this.date.add(n, 1, "day")).valueOf() >= this._max_date.valueOf())
        return;
  }, e.year_view = function(_) {
    if (e.set_sizes(), e._table_view = _, !this._load_mode || !this._load())
      if (_) {
        if (e._init_year_tooltip(), e._reset_year_scale(), e._load_mode && e._load())
          return void (e._render_wait = !0);
        e.render_view_data();
      } else
        e._hideToolTip();
  }, e._reset_year_scale = function() {
    var _ = this._els.dhx_cal_data[0];
    _.scrollTop = 0, _.innerHTML = "";
    let n = this.date.year_start(new Date(this._date));
    this._min_date = this.date.week_start(new Date(n));
    const d = document.createElement("div");
    d.classList.add("dhx_year_wrapper");
    let l = n;
    for (let x = 0; x < 12; x++) {
      let y = document.createElement("div");
      y.className = "dhx_year_box", y.setAttribute("date", this._helpers.formatDate(l)), y.setAttribute("data-month-date", this._helpers.formatDate(l)), y.innerHTML = `<div class='dhx_year_month'>${this.templates.year_month(l)}</div>
			<div class='dhx_year_grid'></div>`;
      const h = y.querySelector(".dhx_year_grid"), v = e._createDatePicker(null, { date: l, filterDays: e.ignore_year, minWeeks: 6 });
      v._renderDayGrid(h), v.destructor(), d.appendChild(y), l = this.date.add(l, 1, "month");
    }
    _.appendChild(d);
    let u = this.date.add(n, 1, "year");
    u.valueOf() != this.date.week_start(new Date(u)).valueOf() && (u = this.date.week_start(new Date(u)), u = this.date.add(u, 1, "week")), this._max_date = u;
    var g = this._getNavDateElement();
    g && (g.innerHTML = this.templates[this._mode + "_date"](n, u, this._mode));
  };
  var r = e.getActionData;
  e.getActionData = function(_) {
    return i() ? { date: t(_.target), section: null } : r.apply(e, arguments);
  };
  var s = e._locate_event;
  e._locate_event = function(_) {
    var n = s.apply(e, arguments);
    if (!i())
      return n;
    if (!n) {
      var d = t(_);
      if (!d)
        return null;
      var l = e.getEvents(d, e.date.add(d, 1, "day"));
      if (!l.length)
        return null;
      n = l[0].id;
    }
    return n;
  }, e.attachEvent("onDestroy", function() {
    e._hideToolTip();
  });
} }, bt = new class {
  constructor(e) {
    this._seed = 0, this._schedulerPlugins = [], this._bundledExtensions = e, this._extensionsManager = new Ja(e);
  }
  plugin(e) {
    this._schedulerPlugins.push(e), I.scheduler && e(I.scheduler);
  }
  getSchedulerInstance(e) {
    for (var i = Wa(this._extensionsManager), t = 0; t < this._schedulerPlugins.length; t++)
      this._schedulerPlugins[t](i);
    return i._internal_id = this._seed++, this.$syncFactory && this.$syncFactory(i), e && this._initFromConfig(i, e), i;
  }
  _initFromConfig(e, i) {
    if (i.plugins && e.plugins(i.plugins), i.config && e.mixin(e.config, i.config, !0), i.templates && e.attachEvent("onTemplatesReady", function() {
      e.mixin(e.templates, i.templates, !0);
    }, { once: !0 }), i.events)
      for (const t in i.events)
        e.attachEvent(t, i.events[t]);
    i.locale && e.i18n.setLocale(i.locale), Array.isArray(i.calendars) && i.calendars.forEach(function(t) {
      e.addCalendar(t);
    }), i.container ? e.init(i.container) : e.init(), i.data && (typeof i.data == "string" ? e.load(i.data) : e.parse(i.data));
  }
}(In), xt = bt.getSchedulerInstance(), Gt = { plugin: xt.bind(bt.plugin, bt) };
window.scheduler = xt, window.Scheduler = Gt, window.$dhx || (window.$dhx = {}), window.$dhx.scheduler = xt, window.$dhx.Scheduler = Gt;
export {
  Gt as Scheduler,
  xt as scheduler
};
//# sourceMappingURL=dhtmlxscheduler.es.js.map
