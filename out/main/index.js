import { app, net, BrowserWindow, dialog, shell, ipcMain } from "electron";
import * as path from "path";
import path__default from "path";
import * as fs$2 from "fs";
import fs__default from "fs";
import cp, { execFile, exec as exec$1 } from "child_process";
import * as os from "os";
import os__default from "os";
import { EventEmitter } from "events";
import require$$4 from "util";
import path$1 from "node:path";
import require$$0 from "constants";
import require$$0$1 from "stream";
import require$$5 from "assert";
import WebSocket from "ws";
import https from "https";
import axios from "axios";
import * as crypto from "crypto";
import Store from "electron-store";
import { is, optimizer } from "@electron-toolkit/utils";
import __cjs_mod__ from "node:module";
const __filename = import.meta.filename;
const __dirname = import.meta.dirname;
const require2 = __cjs_mod__.createRequire(import.meta.url);
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
var register = {};
var sourceMapSupport = { exports: {} };
var sourceMap = {};
var sourceMapGenerator = {};
var base64Vlq = {};
var base64 = {};
var hasRequiredBase64;
function requireBase64() {
  if (hasRequiredBase64) return base64;
  hasRequiredBase64 = 1;
  var intToCharMap = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
  base64.encode = function(number) {
    if (0 <= number && number < intToCharMap.length) {
      return intToCharMap[number];
    }
    throw new TypeError("Must be between 0 and 63: " + number);
  };
  base64.decode = function(charCode) {
    var bigA = 65;
    var bigZ = 90;
    var littleA = 97;
    var littleZ = 122;
    var zero = 48;
    var nine = 57;
    var plus = 43;
    var slash = 47;
    var littleOffset = 26;
    var numberOffset = 52;
    if (bigA <= charCode && charCode <= bigZ) {
      return charCode - bigA;
    }
    if (littleA <= charCode && charCode <= littleZ) {
      return charCode - littleA + littleOffset;
    }
    if (zero <= charCode && charCode <= nine) {
      return charCode - zero + numberOffset;
    }
    if (charCode == plus) {
      return 62;
    }
    if (charCode == slash) {
      return 63;
    }
    return -1;
  };
  return base64;
}
var hasRequiredBase64Vlq;
function requireBase64Vlq() {
  if (hasRequiredBase64Vlq) return base64Vlq;
  hasRequiredBase64Vlq = 1;
  var base642 = requireBase64();
  var VLQ_BASE_SHIFT = 5;
  var VLQ_BASE = 1 << VLQ_BASE_SHIFT;
  var VLQ_BASE_MASK = VLQ_BASE - 1;
  var VLQ_CONTINUATION_BIT = VLQ_BASE;
  function toVLQSigned(aValue) {
    return aValue < 0 ? (-aValue << 1) + 1 : (aValue << 1) + 0;
  }
  function fromVLQSigned(aValue) {
    var isNegative = (aValue & 1) === 1;
    var shifted = aValue >> 1;
    return isNegative ? -shifted : shifted;
  }
  base64Vlq.encode = function base64VLQ_encode(aValue) {
    var encoded = "";
    var digit;
    var vlq = toVLQSigned(aValue);
    do {
      digit = vlq & VLQ_BASE_MASK;
      vlq >>>= VLQ_BASE_SHIFT;
      if (vlq > 0) {
        digit |= VLQ_CONTINUATION_BIT;
      }
      encoded += base642.encode(digit);
    } while (vlq > 0);
    return encoded;
  };
  base64Vlq.decode = function base64VLQ_decode(aStr, aIndex, aOutParam) {
    var strLen = aStr.length;
    var result = 0;
    var shift = 0;
    var continuation, digit;
    do {
      if (aIndex >= strLen) {
        throw new Error("Expected more digits in base 64 VLQ value.");
      }
      digit = base642.decode(aStr.charCodeAt(aIndex++));
      if (digit === -1) {
        throw new Error("Invalid base64 digit: " + aStr.charAt(aIndex - 1));
      }
      continuation = !!(digit & VLQ_CONTINUATION_BIT);
      digit &= VLQ_BASE_MASK;
      result = result + (digit << shift);
      shift += VLQ_BASE_SHIFT;
    } while (continuation);
    aOutParam.value = fromVLQSigned(result);
    aOutParam.rest = aIndex;
  };
  return base64Vlq;
}
var util = {};
var hasRequiredUtil;
function requireUtil() {
  if (hasRequiredUtil) return util;
  hasRequiredUtil = 1;
  (function(exports) {
    function getArg(aArgs, aName, aDefaultValue) {
      if (aName in aArgs) {
        return aArgs[aName];
      } else if (arguments.length === 3) {
        return aDefaultValue;
      } else {
        throw new Error('"' + aName + '" is a required argument.');
      }
    }
    exports.getArg = getArg;
    var urlRegexp = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/;
    var dataUrlRegexp = /^data:.+\,.+$/;
    function urlParse(aUrl) {
      var match = aUrl.match(urlRegexp);
      if (!match) {
        return null;
      }
      return {
        scheme: match[1],
        auth: match[2],
        host: match[3],
        port: match[4],
        path: match[5]
      };
    }
    exports.urlParse = urlParse;
    function urlGenerate(aParsedUrl) {
      var url = "";
      if (aParsedUrl.scheme) {
        url += aParsedUrl.scheme + ":";
      }
      url += "//";
      if (aParsedUrl.auth) {
        url += aParsedUrl.auth + "@";
      }
      if (aParsedUrl.host) {
        url += aParsedUrl.host;
      }
      if (aParsedUrl.port) {
        url += ":" + aParsedUrl.port;
      }
      if (aParsedUrl.path) {
        url += aParsedUrl.path;
      }
      return url;
    }
    exports.urlGenerate = urlGenerate;
    function normalize(aPath) {
      var path2 = aPath;
      var url = urlParse(aPath);
      if (url) {
        if (!url.path) {
          return aPath;
        }
        path2 = url.path;
      }
      var isAbsolute = exports.isAbsolute(path2);
      var parts = path2.split(/\/+/);
      for (var part, up = 0, i = parts.length - 1; i >= 0; i--) {
        part = parts[i];
        if (part === ".") {
          parts.splice(i, 1);
        } else if (part === "..") {
          up++;
        } else if (up > 0) {
          if (part === "") {
            parts.splice(i + 1, up);
            up = 0;
          } else {
            parts.splice(i, 2);
            up--;
          }
        }
      }
      path2 = parts.join("/");
      if (path2 === "") {
        path2 = isAbsolute ? "/" : ".";
      }
      if (url) {
        url.path = path2;
        return urlGenerate(url);
      }
      return path2;
    }
    exports.normalize = normalize;
    function join(aRoot, aPath) {
      if (aRoot === "") {
        aRoot = ".";
      }
      if (aPath === "") {
        aPath = ".";
      }
      var aPathUrl = urlParse(aPath);
      var aRootUrl = urlParse(aRoot);
      if (aRootUrl) {
        aRoot = aRootUrl.path || "/";
      }
      if (aPathUrl && !aPathUrl.scheme) {
        if (aRootUrl) {
          aPathUrl.scheme = aRootUrl.scheme;
        }
        return urlGenerate(aPathUrl);
      }
      if (aPathUrl || aPath.match(dataUrlRegexp)) {
        return aPath;
      }
      if (aRootUrl && !aRootUrl.host && !aRootUrl.path) {
        aRootUrl.host = aPath;
        return urlGenerate(aRootUrl);
      }
      var joined = aPath.charAt(0) === "/" ? aPath : normalize(aRoot.replace(/\/+$/, "") + "/" + aPath);
      if (aRootUrl) {
        aRootUrl.path = joined;
        return urlGenerate(aRootUrl);
      }
      return joined;
    }
    exports.join = join;
    exports.isAbsolute = function(aPath) {
      return aPath.charAt(0) === "/" || urlRegexp.test(aPath);
    };
    function relative(aRoot, aPath) {
      if (aRoot === "") {
        aRoot = ".";
      }
      aRoot = aRoot.replace(/\/$/, "");
      var level = 0;
      while (aPath.indexOf(aRoot + "/") !== 0) {
        var index = aRoot.lastIndexOf("/");
        if (index < 0) {
          return aPath;
        }
        aRoot = aRoot.slice(0, index);
        if (aRoot.match(/^([^\/]+:\/)?\/*$/)) {
          return aPath;
        }
        ++level;
      }
      return Array(level + 1).join("../") + aPath.substr(aRoot.length + 1);
    }
    exports.relative = relative;
    var supportsNullProto = (function() {
      var obj = /* @__PURE__ */ Object.create(null);
      return !("__proto__" in obj);
    })();
    function identity(s) {
      return s;
    }
    function toSetString(aStr) {
      if (isProtoString(aStr)) {
        return "$" + aStr;
      }
      return aStr;
    }
    exports.toSetString = supportsNullProto ? identity : toSetString;
    function fromSetString(aStr) {
      if (isProtoString(aStr)) {
        return aStr.slice(1);
      }
      return aStr;
    }
    exports.fromSetString = supportsNullProto ? identity : fromSetString;
    function isProtoString(s) {
      if (!s) {
        return false;
      }
      var length = s.length;
      if (length < 9) {
        return false;
      }
      if (s.charCodeAt(length - 1) !== 95 || s.charCodeAt(length - 2) !== 95 || s.charCodeAt(length - 3) !== 111 || s.charCodeAt(length - 4) !== 116 || s.charCodeAt(length - 5) !== 111 || s.charCodeAt(length - 6) !== 114 || s.charCodeAt(length - 7) !== 112 || s.charCodeAt(length - 8) !== 95 || s.charCodeAt(length - 9) !== 95) {
        return false;
      }
      for (var i = length - 10; i >= 0; i--) {
        if (s.charCodeAt(i) !== 36) {
          return false;
        }
      }
      return true;
    }
    function compareByOriginalPositions(mappingA, mappingB, onlyCompareOriginal) {
      var cmp = strcmp(mappingA.source, mappingB.source);
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0 || onlyCompareOriginal) {
        return cmp;
      }
      cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.generatedLine - mappingB.generatedLine;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports.compareByOriginalPositions = compareByOriginalPositions;
    function compareByGeneratedPositionsDeflated(mappingA, mappingB, onlyCompareGenerated) {
      var cmp = mappingA.generatedLine - mappingB.generatedLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0 || onlyCompareGenerated) {
        return cmp;
      }
      cmp = strcmp(mappingA.source, mappingB.source);
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports.compareByGeneratedPositionsDeflated = compareByGeneratedPositionsDeflated;
    function strcmp(aStr1, aStr2) {
      if (aStr1 === aStr2) {
        return 0;
      }
      if (aStr1 === null) {
        return 1;
      }
      if (aStr2 === null) {
        return -1;
      }
      if (aStr1 > aStr2) {
        return 1;
      }
      return -1;
    }
    function compareByGeneratedPositionsInflated(mappingA, mappingB) {
      var cmp = mappingA.generatedLine - mappingB.generatedLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = strcmp(mappingA.source, mappingB.source);
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports.compareByGeneratedPositionsInflated = compareByGeneratedPositionsInflated;
    function parseSourceMapInput(str) {
      return JSON.parse(str.replace(/^\)]}'[^\n]*\n/, ""));
    }
    exports.parseSourceMapInput = parseSourceMapInput;
    function computeSourceURL(sourceRoot, sourceURL, sourceMapURL) {
      sourceURL = sourceURL || "";
      if (sourceRoot) {
        if (sourceRoot[sourceRoot.length - 1] !== "/" && sourceURL[0] !== "/") {
          sourceRoot += "/";
        }
        sourceURL = sourceRoot + sourceURL;
      }
      if (sourceMapURL) {
        var parsed = urlParse(sourceMapURL);
        if (!parsed) {
          throw new Error("sourceMapURL could not be parsed");
        }
        if (parsed.path) {
          var index = parsed.path.lastIndexOf("/");
          if (index >= 0) {
            parsed.path = parsed.path.substring(0, index + 1);
          }
        }
        sourceURL = join(urlGenerate(parsed), sourceURL);
      }
      return normalize(sourceURL);
    }
    exports.computeSourceURL = computeSourceURL;
  })(util);
  return util;
}
var arraySet = {};
var hasRequiredArraySet;
function requireArraySet() {
  if (hasRequiredArraySet) return arraySet;
  hasRequiredArraySet = 1;
  var util2 = requireUtil();
  var has = Object.prototype.hasOwnProperty;
  var hasNativeMap = typeof Map !== "undefined";
  function ArraySet() {
    this._array = [];
    this._set = hasNativeMap ? /* @__PURE__ */ new Map() : /* @__PURE__ */ Object.create(null);
  }
  ArraySet.fromArray = function ArraySet_fromArray(aArray, aAllowDuplicates) {
    var set = new ArraySet();
    for (var i = 0, len = aArray.length; i < len; i++) {
      set.add(aArray[i], aAllowDuplicates);
    }
    return set;
  };
  ArraySet.prototype.size = function ArraySet_size() {
    return hasNativeMap ? this._set.size : Object.getOwnPropertyNames(this._set).length;
  };
  ArraySet.prototype.add = function ArraySet_add(aStr, aAllowDuplicates) {
    var sStr = hasNativeMap ? aStr : util2.toSetString(aStr);
    var isDuplicate = hasNativeMap ? this.has(aStr) : has.call(this._set, sStr);
    var idx = this._array.length;
    if (!isDuplicate || aAllowDuplicates) {
      this._array.push(aStr);
    }
    if (!isDuplicate) {
      if (hasNativeMap) {
        this._set.set(aStr, idx);
      } else {
        this._set[sStr] = idx;
      }
    }
  };
  ArraySet.prototype.has = function ArraySet_has(aStr) {
    if (hasNativeMap) {
      return this._set.has(aStr);
    } else {
      var sStr = util2.toSetString(aStr);
      return has.call(this._set, sStr);
    }
  };
  ArraySet.prototype.indexOf = function ArraySet_indexOf(aStr) {
    if (hasNativeMap) {
      var idx = this._set.get(aStr);
      if (idx >= 0) {
        return idx;
      }
    } else {
      var sStr = util2.toSetString(aStr);
      if (has.call(this._set, sStr)) {
        return this._set[sStr];
      }
    }
    throw new Error('"' + aStr + '" is not in the set.');
  };
  ArraySet.prototype.at = function ArraySet_at(aIdx) {
    if (aIdx >= 0 && aIdx < this._array.length) {
      return this._array[aIdx];
    }
    throw new Error("No element indexed by " + aIdx);
  };
  ArraySet.prototype.toArray = function ArraySet_toArray() {
    return this._array.slice();
  };
  arraySet.ArraySet = ArraySet;
  return arraySet;
}
var mappingList = {};
var hasRequiredMappingList;
function requireMappingList() {
  if (hasRequiredMappingList) return mappingList;
  hasRequiredMappingList = 1;
  var util2 = requireUtil();
  function generatedPositionAfter(mappingA, mappingB) {
    var lineA = mappingA.generatedLine;
    var lineB = mappingB.generatedLine;
    var columnA = mappingA.generatedColumn;
    var columnB = mappingB.generatedColumn;
    return lineB > lineA || lineB == lineA && columnB >= columnA || util2.compareByGeneratedPositionsInflated(mappingA, mappingB) <= 0;
  }
  function MappingList() {
    this._array = [];
    this._sorted = true;
    this._last = { generatedLine: -1, generatedColumn: 0 };
  }
  MappingList.prototype.unsortedForEach = function MappingList_forEach(aCallback, aThisArg) {
    this._array.forEach(aCallback, aThisArg);
  };
  MappingList.prototype.add = function MappingList_add(aMapping) {
    if (generatedPositionAfter(this._last, aMapping)) {
      this._last = aMapping;
      this._array.push(aMapping);
    } else {
      this._sorted = false;
      this._array.push(aMapping);
    }
  };
  MappingList.prototype.toArray = function MappingList_toArray() {
    if (!this._sorted) {
      this._array.sort(util2.compareByGeneratedPositionsInflated);
      this._sorted = true;
    }
    return this._array;
  };
  mappingList.MappingList = MappingList;
  return mappingList;
}
var hasRequiredSourceMapGenerator;
function requireSourceMapGenerator() {
  if (hasRequiredSourceMapGenerator) return sourceMapGenerator;
  hasRequiredSourceMapGenerator = 1;
  var base64VLQ = requireBase64Vlq();
  var util2 = requireUtil();
  var ArraySet = requireArraySet().ArraySet;
  var MappingList = requireMappingList().MappingList;
  function SourceMapGenerator(aArgs) {
    if (!aArgs) {
      aArgs = {};
    }
    this._file = util2.getArg(aArgs, "file", null);
    this._sourceRoot = util2.getArg(aArgs, "sourceRoot", null);
    this._skipValidation = util2.getArg(aArgs, "skipValidation", false);
    this._sources = new ArraySet();
    this._names = new ArraySet();
    this._mappings = new MappingList();
    this._sourcesContents = null;
  }
  SourceMapGenerator.prototype._version = 3;
  SourceMapGenerator.fromSourceMap = function SourceMapGenerator_fromSourceMap(aSourceMapConsumer) {
    var sourceRoot = aSourceMapConsumer.sourceRoot;
    var generator = new SourceMapGenerator({
      file: aSourceMapConsumer.file,
      sourceRoot
    });
    aSourceMapConsumer.eachMapping(function(mapping) {
      var newMapping = {
        generated: {
          line: mapping.generatedLine,
          column: mapping.generatedColumn
        }
      };
      if (mapping.source != null) {
        newMapping.source = mapping.source;
        if (sourceRoot != null) {
          newMapping.source = util2.relative(sourceRoot, newMapping.source);
        }
        newMapping.original = {
          line: mapping.originalLine,
          column: mapping.originalColumn
        };
        if (mapping.name != null) {
          newMapping.name = mapping.name;
        }
      }
      generator.addMapping(newMapping);
    });
    aSourceMapConsumer.sources.forEach(function(sourceFile) {
      var sourceRelative = sourceFile;
      if (sourceRoot !== null) {
        sourceRelative = util2.relative(sourceRoot, sourceFile);
      }
      if (!generator._sources.has(sourceRelative)) {
        generator._sources.add(sourceRelative);
      }
      var content = aSourceMapConsumer.sourceContentFor(sourceFile);
      if (content != null) {
        generator.setSourceContent(sourceFile, content);
      }
    });
    return generator;
  };
  SourceMapGenerator.prototype.addMapping = function SourceMapGenerator_addMapping(aArgs) {
    var generated = util2.getArg(aArgs, "generated");
    var original = util2.getArg(aArgs, "original", null);
    var source = util2.getArg(aArgs, "source", null);
    var name = util2.getArg(aArgs, "name", null);
    if (!this._skipValidation) {
      this._validateMapping(generated, original, source, name);
    }
    if (source != null) {
      source = String(source);
      if (!this._sources.has(source)) {
        this._sources.add(source);
      }
    }
    if (name != null) {
      name = String(name);
      if (!this._names.has(name)) {
        this._names.add(name);
      }
    }
    this._mappings.add({
      generatedLine: generated.line,
      generatedColumn: generated.column,
      originalLine: original != null && original.line,
      originalColumn: original != null && original.column,
      source,
      name
    });
  };
  SourceMapGenerator.prototype.setSourceContent = function SourceMapGenerator_setSourceContent(aSourceFile, aSourceContent) {
    var source = aSourceFile;
    if (this._sourceRoot != null) {
      source = util2.relative(this._sourceRoot, source);
    }
    if (aSourceContent != null) {
      if (!this._sourcesContents) {
        this._sourcesContents = /* @__PURE__ */ Object.create(null);
      }
      this._sourcesContents[util2.toSetString(source)] = aSourceContent;
    } else if (this._sourcesContents) {
      delete this._sourcesContents[util2.toSetString(source)];
      if (Object.keys(this._sourcesContents).length === 0) {
        this._sourcesContents = null;
      }
    }
  };
  SourceMapGenerator.prototype.applySourceMap = function SourceMapGenerator_applySourceMap(aSourceMapConsumer, aSourceFile, aSourceMapPath) {
    var sourceFile = aSourceFile;
    if (aSourceFile == null) {
      if (aSourceMapConsumer.file == null) {
        throw new Error(
          `SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`
        );
      }
      sourceFile = aSourceMapConsumer.file;
    }
    var sourceRoot = this._sourceRoot;
    if (sourceRoot != null) {
      sourceFile = util2.relative(sourceRoot, sourceFile);
    }
    var newSources = new ArraySet();
    var newNames = new ArraySet();
    this._mappings.unsortedForEach(function(mapping) {
      if (mapping.source === sourceFile && mapping.originalLine != null) {
        var original = aSourceMapConsumer.originalPositionFor({
          line: mapping.originalLine,
          column: mapping.originalColumn
        });
        if (original.source != null) {
          mapping.source = original.source;
          if (aSourceMapPath != null) {
            mapping.source = util2.join(aSourceMapPath, mapping.source);
          }
          if (sourceRoot != null) {
            mapping.source = util2.relative(sourceRoot, mapping.source);
          }
          mapping.originalLine = original.line;
          mapping.originalColumn = original.column;
          if (original.name != null) {
            mapping.name = original.name;
          }
        }
      }
      var source = mapping.source;
      if (source != null && !newSources.has(source)) {
        newSources.add(source);
      }
      var name = mapping.name;
      if (name != null && !newNames.has(name)) {
        newNames.add(name);
      }
    }, this);
    this._sources = newSources;
    this._names = newNames;
    aSourceMapConsumer.sources.forEach(function(sourceFile2) {
      var content = aSourceMapConsumer.sourceContentFor(sourceFile2);
      if (content != null) {
        if (aSourceMapPath != null) {
          sourceFile2 = util2.join(aSourceMapPath, sourceFile2);
        }
        if (sourceRoot != null) {
          sourceFile2 = util2.relative(sourceRoot, sourceFile2);
        }
        this.setSourceContent(sourceFile2, content);
      }
    }, this);
  };
  SourceMapGenerator.prototype._validateMapping = function SourceMapGenerator_validateMapping(aGenerated, aOriginal, aSource, aName) {
    if (aOriginal && typeof aOriginal.line !== "number" && typeof aOriginal.column !== "number") {
      throw new Error(
        "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values."
      );
    }
    if (aGenerated && "line" in aGenerated && "column" in aGenerated && aGenerated.line > 0 && aGenerated.column >= 0 && !aOriginal && !aSource && !aName) {
      return;
    } else if (aGenerated && "line" in aGenerated && "column" in aGenerated && aOriginal && "line" in aOriginal && "column" in aOriginal && aGenerated.line > 0 && aGenerated.column >= 0 && aOriginal.line > 0 && aOriginal.column >= 0 && aSource) {
      return;
    } else {
      throw new Error("Invalid mapping: " + JSON.stringify({
        generated: aGenerated,
        source: aSource,
        original: aOriginal,
        name: aName
      }));
    }
  };
  SourceMapGenerator.prototype._serializeMappings = function SourceMapGenerator_serializeMappings() {
    var previousGeneratedColumn = 0;
    var previousGeneratedLine = 1;
    var previousOriginalColumn = 0;
    var previousOriginalLine = 0;
    var previousName = 0;
    var previousSource = 0;
    var result = "";
    var next;
    var mapping;
    var nameIdx;
    var sourceIdx;
    var mappings = this._mappings.toArray();
    for (var i = 0, len = mappings.length; i < len; i++) {
      mapping = mappings[i];
      next = "";
      if (mapping.generatedLine !== previousGeneratedLine) {
        previousGeneratedColumn = 0;
        while (mapping.generatedLine !== previousGeneratedLine) {
          next += ";";
          previousGeneratedLine++;
        }
      } else {
        if (i > 0) {
          if (!util2.compareByGeneratedPositionsInflated(mapping, mappings[i - 1])) {
            continue;
          }
          next += ",";
        }
      }
      next += base64VLQ.encode(mapping.generatedColumn - previousGeneratedColumn);
      previousGeneratedColumn = mapping.generatedColumn;
      if (mapping.source != null) {
        sourceIdx = this._sources.indexOf(mapping.source);
        next += base64VLQ.encode(sourceIdx - previousSource);
        previousSource = sourceIdx;
        next += base64VLQ.encode(mapping.originalLine - 1 - previousOriginalLine);
        previousOriginalLine = mapping.originalLine - 1;
        next += base64VLQ.encode(mapping.originalColumn - previousOriginalColumn);
        previousOriginalColumn = mapping.originalColumn;
        if (mapping.name != null) {
          nameIdx = this._names.indexOf(mapping.name);
          next += base64VLQ.encode(nameIdx - previousName);
          previousName = nameIdx;
        }
      }
      result += next;
    }
    return result;
  };
  SourceMapGenerator.prototype._generateSourcesContent = function SourceMapGenerator_generateSourcesContent(aSources, aSourceRoot) {
    return aSources.map(function(source) {
      if (!this._sourcesContents) {
        return null;
      }
      if (aSourceRoot != null) {
        source = util2.relative(aSourceRoot, source);
      }
      var key = util2.toSetString(source);
      return Object.prototype.hasOwnProperty.call(this._sourcesContents, key) ? this._sourcesContents[key] : null;
    }, this);
  };
  SourceMapGenerator.prototype.toJSON = function SourceMapGenerator_toJSON() {
    var map = {
      version: this._version,
      sources: this._sources.toArray(),
      names: this._names.toArray(),
      mappings: this._serializeMappings()
    };
    if (this._file != null) {
      map.file = this._file;
    }
    if (this._sourceRoot != null) {
      map.sourceRoot = this._sourceRoot;
    }
    if (this._sourcesContents) {
      map.sourcesContent = this._generateSourcesContent(map.sources, map.sourceRoot);
    }
    return map;
  };
  SourceMapGenerator.prototype.toString = function SourceMapGenerator_toString() {
    return JSON.stringify(this.toJSON());
  };
  sourceMapGenerator.SourceMapGenerator = SourceMapGenerator;
  return sourceMapGenerator;
}
var sourceMapConsumer = {};
var binarySearch = {};
var hasRequiredBinarySearch;
function requireBinarySearch() {
  if (hasRequiredBinarySearch) return binarySearch;
  hasRequiredBinarySearch = 1;
  (function(exports) {
    exports.GREATEST_LOWER_BOUND = 1;
    exports.LEAST_UPPER_BOUND = 2;
    function recursiveSearch(aLow, aHigh, aNeedle, aHaystack, aCompare, aBias) {
      var mid = Math.floor((aHigh - aLow) / 2) + aLow;
      var cmp = aCompare(aNeedle, aHaystack[mid], true);
      if (cmp === 0) {
        return mid;
      } else if (cmp > 0) {
        if (aHigh - mid > 1) {
          return recursiveSearch(mid, aHigh, aNeedle, aHaystack, aCompare, aBias);
        }
        if (aBias == exports.LEAST_UPPER_BOUND) {
          return aHigh < aHaystack.length ? aHigh : -1;
        } else {
          return mid;
        }
      } else {
        if (mid - aLow > 1) {
          return recursiveSearch(aLow, mid, aNeedle, aHaystack, aCompare, aBias);
        }
        if (aBias == exports.LEAST_UPPER_BOUND) {
          return mid;
        } else {
          return aLow < 0 ? -1 : aLow;
        }
      }
    }
    exports.search = function search(aNeedle, aHaystack, aCompare, aBias) {
      if (aHaystack.length === 0) {
        return -1;
      }
      var index = recursiveSearch(
        -1,
        aHaystack.length,
        aNeedle,
        aHaystack,
        aCompare,
        aBias || exports.GREATEST_LOWER_BOUND
      );
      if (index < 0) {
        return -1;
      }
      while (index - 1 >= 0) {
        if (aCompare(aHaystack[index], aHaystack[index - 1], true) !== 0) {
          break;
        }
        --index;
      }
      return index;
    };
  })(binarySearch);
  return binarySearch;
}
var quickSort = {};
var hasRequiredQuickSort;
function requireQuickSort() {
  if (hasRequiredQuickSort) return quickSort;
  hasRequiredQuickSort = 1;
  function swap(ary, x, y) {
    var temp = ary[x];
    ary[x] = ary[y];
    ary[y] = temp;
  }
  function randomIntInRange(low, high) {
    return Math.round(low + Math.random() * (high - low));
  }
  function doQuickSort(ary, comparator, p, r) {
    if (p < r) {
      var pivotIndex = randomIntInRange(p, r);
      var i = p - 1;
      swap(ary, pivotIndex, r);
      var pivot = ary[r];
      for (var j = p; j < r; j++) {
        if (comparator(ary[j], pivot) <= 0) {
          i += 1;
          swap(ary, i, j);
        }
      }
      swap(ary, i + 1, j);
      var q = i + 1;
      doQuickSort(ary, comparator, p, q - 1);
      doQuickSort(ary, comparator, q + 1, r);
    }
  }
  quickSort.quickSort = function(ary, comparator) {
    doQuickSort(ary, comparator, 0, ary.length - 1);
  };
  return quickSort;
}
var hasRequiredSourceMapConsumer;
function requireSourceMapConsumer() {
  if (hasRequiredSourceMapConsumer) return sourceMapConsumer;
  hasRequiredSourceMapConsumer = 1;
  var util2 = requireUtil();
  var binarySearch2 = requireBinarySearch();
  var ArraySet = requireArraySet().ArraySet;
  var base64VLQ = requireBase64Vlq();
  var quickSort2 = requireQuickSort().quickSort;
  function SourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap2 = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap2 = util2.parseSourceMapInput(aSourceMap);
    }
    return sourceMap2.sections != null ? new IndexedSourceMapConsumer(sourceMap2, aSourceMapURL) : new BasicSourceMapConsumer(sourceMap2, aSourceMapURL);
  }
  SourceMapConsumer.fromSourceMap = function(aSourceMap, aSourceMapURL) {
    return BasicSourceMapConsumer.fromSourceMap(aSourceMap, aSourceMapURL);
  };
  SourceMapConsumer.prototype._version = 3;
  SourceMapConsumer.prototype.__generatedMappings = null;
  Object.defineProperty(SourceMapConsumer.prototype, "_generatedMappings", {
    configurable: true,
    enumerable: true,
    get: function() {
      if (!this.__generatedMappings) {
        this._parseMappings(this._mappings, this.sourceRoot);
      }
      return this.__generatedMappings;
    }
  });
  SourceMapConsumer.prototype.__originalMappings = null;
  Object.defineProperty(SourceMapConsumer.prototype, "_originalMappings", {
    configurable: true,
    enumerable: true,
    get: function() {
      if (!this.__originalMappings) {
        this._parseMappings(this._mappings, this.sourceRoot);
      }
      return this.__originalMappings;
    }
  });
  SourceMapConsumer.prototype._charIsMappingSeparator = function SourceMapConsumer_charIsMappingSeparator(aStr, index) {
    var c = aStr.charAt(index);
    return c === ";" || c === ",";
  };
  SourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    throw new Error("Subclasses must implement _parseMappings");
  };
  SourceMapConsumer.GENERATED_ORDER = 1;
  SourceMapConsumer.ORIGINAL_ORDER = 2;
  SourceMapConsumer.GREATEST_LOWER_BOUND = 1;
  SourceMapConsumer.LEAST_UPPER_BOUND = 2;
  SourceMapConsumer.prototype.eachMapping = function SourceMapConsumer_eachMapping(aCallback, aContext, aOrder) {
    var context = aContext || null;
    var order = aOrder || SourceMapConsumer.GENERATED_ORDER;
    var mappings;
    switch (order) {
      case SourceMapConsumer.GENERATED_ORDER:
        mappings = this._generatedMappings;
        break;
      case SourceMapConsumer.ORIGINAL_ORDER:
        mappings = this._originalMappings;
        break;
      default:
        throw new Error("Unknown order of iteration.");
    }
    var sourceRoot = this.sourceRoot;
    mappings.map(function(mapping) {
      var source = mapping.source === null ? null : this._sources.at(mapping.source);
      source = util2.computeSourceURL(sourceRoot, source, this._sourceMapURL);
      return {
        source,
        generatedLine: mapping.generatedLine,
        generatedColumn: mapping.generatedColumn,
        originalLine: mapping.originalLine,
        originalColumn: mapping.originalColumn,
        name: mapping.name === null ? null : this._names.at(mapping.name)
      };
    }, this).forEach(aCallback, context);
  };
  SourceMapConsumer.prototype.allGeneratedPositionsFor = function SourceMapConsumer_allGeneratedPositionsFor(aArgs) {
    var line = util2.getArg(aArgs, "line");
    var needle = {
      source: util2.getArg(aArgs, "source"),
      originalLine: line,
      originalColumn: util2.getArg(aArgs, "column", 0)
    };
    needle.source = this._findSourceIndex(needle.source);
    if (needle.source < 0) {
      return [];
    }
    var mappings = [];
    var index = this._findMapping(
      needle,
      this._originalMappings,
      "originalLine",
      "originalColumn",
      util2.compareByOriginalPositions,
      binarySearch2.LEAST_UPPER_BOUND
    );
    if (index >= 0) {
      var mapping = this._originalMappings[index];
      if (aArgs.column === void 0) {
        var originalLine = mapping.originalLine;
        while (mapping && mapping.originalLine === originalLine) {
          mappings.push({
            line: util2.getArg(mapping, "generatedLine", null),
            column: util2.getArg(mapping, "generatedColumn", null),
            lastColumn: util2.getArg(mapping, "lastGeneratedColumn", null)
          });
          mapping = this._originalMappings[++index];
        }
      } else {
        var originalColumn = mapping.originalColumn;
        while (mapping && mapping.originalLine === line && mapping.originalColumn == originalColumn) {
          mappings.push({
            line: util2.getArg(mapping, "generatedLine", null),
            column: util2.getArg(mapping, "generatedColumn", null),
            lastColumn: util2.getArg(mapping, "lastGeneratedColumn", null)
          });
          mapping = this._originalMappings[++index];
        }
      }
    }
    return mappings;
  };
  sourceMapConsumer.SourceMapConsumer = SourceMapConsumer;
  function BasicSourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap2 = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap2 = util2.parseSourceMapInput(aSourceMap);
    }
    var version = util2.getArg(sourceMap2, "version");
    var sources = util2.getArg(sourceMap2, "sources");
    var names = util2.getArg(sourceMap2, "names", []);
    var sourceRoot = util2.getArg(sourceMap2, "sourceRoot", null);
    var sourcesContent = util2.getArg(sourceMap2, "sourcesContent", null);
    var mappings = util2.getArg(sourceMap2, "mappings");
    var file2 = util2.getArg(sourceMap2, "file", null);
    if (version != this._version) {
      throw new Error("Unsupported version: " + version);
    }
    if (sourceRoot) {
      sourceRoot = util2.normalize(sourceRoot);
    }
    sources = sources.map(String).map(util2.normalize).map(function(source) {
      return sourceRoot && util2.isAbsolute(sourceRoot) && util2.isAbsolute(source) ? util2.relative(sourceRoot, source) : source;
    });
    this._names = ArraySet.fromArray(names.map(String), true);
    this._sources = ArraySet.fromArray(sources, true);
    this._absoluteSources = this._sources.toArray().map(function(s) {
      return util2.computeSourceURL(sourceRoot, s, aSourceMapURL);
    });
    this.sourceRoot = sourceRoot;
    this.sourcesContent = sourcesContent;
    this._mappings = mappings;
    this._sourceMapURL = aSourceMapURL;
    this.file = file2;
  }
  BasicSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
  BasicSourceMapConsumer.prototype.consumer = SourceMapConsumer;
  BasicSourceMapConsumer.prototype._findSourceIndex = function(aSource) {
    var relativeSource = aSource;
    if (this.sourceRoot != null) {
      relativeSource = util2.relative(this.sourceRoot, relativeSource);
    }
    if (this._sources.has(relativeSource)) {
      return this._sources.indexOf(relativeSource);
    }
    var i;
    for (i = 0; i < this._absoluteSources.length; ++i) {
      if (this._absoluteSources[i] == aSource) {
        return i;
      }
    }
    return -1;
  };
  BasicSourceMapConsumer.fromSourceMap = function SourceMapConsumer_fromSourceMap(aSourceMap, aSourceMapURL) {
    var smc = Object.create(BasicSourceMapConsumer.prototype);
    var names = smc._names = ArraySet.fromArray(aSourceMap._names.toArray(), true);
    var sources = smc._sources = ArraySet.fromArray(aSourceMap._sources.toArray(), true);
    smc.sourceRoot = aSourceMap._sourceRoot;
    smc.sourcesContent = aSourceMap._generateSourcesContent(
      smc._sources.toArray(),
      smc.sourceRoot
    );
    smc.file = aSourceMap._file;
    smc._sourceMapURL = aSourceMapURL;
    smc._absoluteSources = smc._sources.toArray().map(function(s) {
      return util2.computeSourceURL(smc.sourceRoot, s, aSourceMapURL);
    });
    var generatedMappings = aSourceMap._mappings.toArray().slice();
    var destGeneratedMappings = smc.__generatedMappings = [];
    var destOriginalMappings = smc.__originalMappings = [];
    for (var i = 0, length = generatedMappings.length; i < length; i++) {
      var srcMapping = generatedMappings[i];
      var destMapping = new Mapping();
      destMapping.generatedLine = srcMapping.generatedLine;
      destMapping.generatedColumn = srcMapping.generatedColumn;
      if (srcMapping.source) {
        destMapping.source = sources.indexOf(srcMapping.source);
        destMapping.originalLine = srcMapping.originalLine;
        destMapping.originalColumn = srcMapping.originalColumn;
        if (srcMapping.name) {
          destMapping.name = names.indexOf(srcMapping.name);
        }
        destOriginalMappings.push(destMapping);
      }
      destGeneratedMappings.push(destMapping);
    }
    quickSort2(smc.__originalMappings, util2.compareByOriginalPositions);
    return smc;
  };
  BasicSourceMapConsumer.prototype._version = 3;
  Object.defineProperty(BasicSourceMapConsumer.prototype, "sources", {
    get: function() {
      return this._absoluteSources.slice();
    }
  });
  function Mapping() {
    this.generatedLine = 0;
    this.generatedColumn = 0;
    this.source = null;
    this.originalLine = null;
    this.originalColumn = null;
    this.name = null;
  }
  BasicSourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    var generatedLine = 1;
    var previousGeneratedColumn = 0;
    var previousOriginalLine = 0;
    var previousOriginalColumn = 0;
    var previousSource = 0;
    var previousName = 0;
    var length = aStr.length;
    var index = 0;
    var cachedSegments = {};
    var temp = {};
    var originalMappings = [];
    var generatedMappings = [];
    var mapping, str, segment, end, value;
    while (index < length) {
      if (aStr.charAt(index) === ";") {
        generatedLine++;
        index++;
        previousGeneratedColumn = 0;
      } else if (aStr.charAt(index) === ",") {
        index++;
      } else {
        mapping = new Mapping();
        mapping.generatedLine = generatedLine;
        for (end = index; end < length; end++) {
          if (this._charIsMappingSeparator(aStr, end)) {
            break;
          }
        }
        str = aStr.slice(index, end);
        segment = cachedSegments[str];
        if (segment) {
          index += str.length;
        } else {
          segment = [];
          while (index < end) {
            base64VLQ.decode(aStr, index, temp);
            value = temp.value;
            index = temp.rest;
            segment.push(value);
          }
          if (segment.length === 2) {
            throw new Error("Found a source, but no line and column");
          }
          if (segment.length === 3) {
            throw new Error("Found a source and line, but no column");
          }
          cachedSegments[str] = segment;
        }
        mapping.generatedColumn = previousGeneratedColumn + segment[0];
        previousGeneratedColumn = mapping.generatedColumn;
        if (segment.length > 1) {
          mapping.source = previousSource + segment[1];
          previousSource += segment[1];
          mapping.originalLine = previousOriginalLine + segment[2];
          previousOriginalLine = mapping.originalLine;
          mapping.originalLine += 1;
          mapping.originalColumn = previousOriginalColumn + segment[3];
          previousOriginalColumn = mapping.originalColumn;
          if (segment.length > 4) {
            mapping.name = previousName + segment[4];
            previousName += segment[4];
          }
        }
        generatedMappings.push(mapping);
        if (typeof mapping.originalLine === "number") {
          originalMappings.push(mapping);
        }
      }
    }
    quickSort2(generatedMappings, util2.compareByGeneratedPositionsDeflated);
    this.__generatedMappings = generatedMappings;
    quickSort2(originalMappings, util2.compareByOriginalPositions);
    this.__originalMappings = originalMappings;
  };
  BasicSourceMapConsumer.prototype._findMapping = function SourceMapConsumer_findMapping(aNeedle, aMappings, aLineName, aColumnName, aComparator, aBias) {
    if (aNeedle[aLineName] <= 0) {
      throw new TypeError("Line must be greater than or equal to 1, got " + aNeedle[aLineName]);
    }
    if (aNeedle[aColumnName] < 0) {
      throw new TypeError("Column must be greater than or equal to 0, got " + aNeedle[aColumnName]);
    }
    return binarySearch2.search(aNeedle, aMappings, aComparator, aBias);
  };
  BasicSourceMapConsumer.prototype.computeColumnSpans = function SourceMapConsumer_computeColumnSpans() {
    for (var index = 0; index < this._generatedMappings.length; ++index) {
      var mapping = this._generatedMappings[index];
      if (index + 1 < this._generatedMappings.length) {
        var nextMapping = this._generatedMappings[index + 1];
        if (mapping.generatedLine === nextMapping.generatedLine) {
          mapping.lastGeneratedColumn = nextMapping.generatedColumn - 1;
          continue;
        }
      }
      mapping.lastGeneratedColumn = Infinity;
    }
  };
  BasicSourceMapConsumer.prototype.originalPositionFor = function SourceMapConsumer_originalPositionFor(aArgs) {
    var needle = {
      generatedLine: util2.getArg(aArgs, "line"),
      generatedColumn: util2.getArg(aArgs, "column")
    };
    var index = this._findMapping(
      needle,
      this._generatedMappings,
      "generatedLine",
      "generatedColumn",
      util2.compareByGeneratedPositionsDeflated,
      util2.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND)
    );
    if (index >= 0) {
      var mapping = this._generatedMappings[index];
      if (mapping.generatedLine === needle.generatedLine) {
        var source = util2.getArg(mapping, "source", null);
        if (source !== null) {
          source = this._sources.at(source);
          source = util2.computeSourceURL(this.sourceRoot, source, this._sourceMapURL);
        }
        var name = util2.getArg(mapping, "name", null);
        if (name !== null) {
          name = this._names.at(name);
        }
        return {
          source,
          line: util2.getArg(mapping, "originalLine", null),
          column: util2.getArg(mapping, "originalColumn", null),
          name
        };
      }
    }
    return {
      source: null,
      line: null,
      column: null,
      name: null
    };
  };
  BasicSourceMapConsumer.prototype.hasContentsOfAllSources = function BasicSourceMapConsumer_hasContentsOfAllSources() {
    if (!this.sourcesContent) {
      return false;
    }
    return this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(sc) {
      return sc == null;
    });
  };
  BasicSourceMapConsumer.prototype.sourceContentFor = function SourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
    if (!this.sourcesContent) {
      return null;
    }
    var index = this._findSourceIndex(aSource);
    if (index >= 0) {
      return this.sourcesContent[index];
    }
    var relativeSource = aSource;
    if (this.sourceRoot != null) {
      relativeSource = util2.relative(this.sourceRoot, relativeSource);
    }
    var url;
    if (this.sourceRoot != null && (url = util2.urlParse(this.sourceRoot))) {
      var fileUriAbsPath = relativeSource.replace(/^file:\/\//, "");
      if (url.scheme == "file" && this._sources.has(fileUriAbsPath)) {
        return this.sourcesContent[this._sources.indexOf(fileUriAbsPath)];
      }
      if ((!url.path || url.path == "/") && this._sources.has("/" + relativeSource)) {
        return this.sourcesContent[this._sources.indexOf("/" + relativeSource)];
      }
    }
    if (nullOnMissing) {
      return null;
    } else {
      throw new Error('"' + relativeSource + '" is not in the SourceMap.');
    }
  };
  BasicSourceMapConsumer.prototype.generatedPositionFor = function SourceMapConsumer_generatedPositionFor(aArgs) {
    var source = util2.getArg(aArgs, "source");
    source = this._findSourceIndex(source);
    if (source < 0) {
      return {
        line: null,
        column: null,
        lastColumn: null
      };
    }
    var needle = {
      source,
      originalLine: util2.getArg(aArgs, "line"),
      originalColumn: util2.getArg(aArgs, "column")
    };
    var index = this._findMapping(
      needle,
      this._originalMappings,
      "originalLine",
      "originalColumn",
      util2.compareByOriginalPositions,
      util2.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND)
    );
    if (index >= 0) {
      var mapping = this._originalMappings[index];
      if (mapping.source === needle.source) {
        return {
          line: util2.getArg(mapping, "generatedLine", null),
          column: util2.getArg(mapping, "generatedColumn", null),
          lastColumn: util2.getArg(mapping, "lastGeneratedColumn", null)
        };
      }
    }
    return {
      line: null,
      column: null,
      lastColumn: null
    };
  };
  sourceMapConsumer.BasicSourceMapConsumer = BasicSourceMapConsumer;
  function IndexedSourceMapConsumer(aSourceMap, aSourceMapURL) {
    var sourceMap2 = aSourceMap;
    if (typeof aSourceMap === "string") {
      sourceMap2 = util2.parseSourceMapInput(aSourceMap);
    }
    var version = util2.getArg(sourceMap2, "version");
    var sections = util2.getArg(sourceMap2, "sections");
    if (version != this._version) {
      throw new Error("Unsupported version: " + version);
    }
    this._sources = new ArraySet();
    this._names = new ArraySet();
    var lastOffset = {
      line: -1,
      column: 0
    };
    this._sections = sections.map(function(s) {
      if (s.url) {
        throw new Error("Support for url field in sections not implemented.");
      }
      var offset = util2.getArg(s, "offset");
      var offsetLine = util2.getArg(offset, "line");
      var offsetColumn = util2.getArg(offset, "column");
      if (offsetLine < lastOffset.line || offsetLine === lastOffset.line && offsetColumn < lastOffset.column) {
        throw new Error("Section offsets must be ordered and non-overlapping.");
      }
      lastOffset = offset;
      return {
        generatedOffset: {
          // The offset fields are 0-based, but we use 1-based indices when
          // encoding/decoding from VLQ.
          generatedLine: offsetLine + 1,
          generatedColumn: offsetColumn + 1
        },
        consumer: new SourceMapConsumer(util2.getArg(s, "map"), aSourceMapURL)
      };
    });
  }
  IndexedSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
  IndexedSourceMapConsumer.prototype.constructor = SourceMapConsumer;
  IndexedSourceMapConsumer.prototype._version = 3;
  Object.defineProperty(IndexedSourceMapConsumer.prototype, "sources", {
    get: function() {
      var sources = [];
      for (var i = 0; i < this._sections.length; i++) {
        for (var j = 0; j < this._sections[i].consumer.sources.length; j++) {
          sources.push(this._sections[i].consumer.sources[j]);
        }
      }
      return sources;
    }
  });
  IndexedSourceMapConsumer.prototype.originalPositionFor = function IndexedSourceMapConsumer_originalPositionFor(aArgs) {
    var needle = {
      generatedLine: util2.getArg(aArgs, "line"),
      generatedColumn: util2.getArg(aArgs, "column")
    };
    var sectionIndex = binarySearch2.search(
      needle,
      this._sections,
      function(needle2, section2) {
        var cmp = needle2.generatedLine - section2.generatedOffset.generatedLine;
        if (cmp) {
          return cmp;
        }
        return needle2.generatedColumn - section2.generatedOffset.generatedColumn;
      }
    );
    var section = this._sections[sectionIndex];
    if (!section) {
      return {
        source: null,
        line: null,
        column: null,
        name: null
      };
    }
    return section.consumer.originalPositionFor({
      line: needle.generatedLine - (section.generatedOffset.generatedLine - 1),
      column: needle.generatedColumn - (section.generatedOffset.generatedLine === needle.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0),
      bias: aArgs.bias
    });
  };
  IndexedSourceMapConsumer.prototype.hasContentsOfAllSources = function IndexedSourceMapConsumer_hasContentsOfAllSources() {
    return this._sections.every(function(s) {
      return s.consumer.hasContentsOfAllSources();
    });
  };
  IndexedSourceMapConsumer.prototype.sourceContentFor = function IndexedSourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
    for (var i = 0; i < this._sections.length; i++) {
      var section = this._sections[i];
      var content = section.consumer.sourceContentFor(aSource, true);
      if (content) {
        return content;
      }
    }
    if (nullOnMissing) {
      return null;
    } else {
      throw new Error('"' + aSource + '" is not in the SourceMap.');
    }
  };
  IndexedSourceMapConsumer.prototype.generatedPositionFor = function IndexedSourceMapConsumer_generatedPositionFor(aArgs) {
    for (var i = 0; i < this._sections.length; i++) {
      var section = this._sections[i];
      if (section.consumer._findSourceIndex(util2.getArg(aArgs, "source")) === -1) {
        continue;
      }
      var generatedPosition = section.consumer.generatedPositionFor(aArgs);
      if (generatedPosition) {
        var ret = {
          line: generatedPosition.line + (section.generatedOffset.generatedLine - 1),
          column: generatedPosition.column + (section.generatedOffset.generatedLine === generatedPosition.line ? section.generatedOffset.generatedColumn - 1 : 0)
        };
        return ret;
      }
    }
    return {
      line: null,
      column: null
    };
  };
  IndexedSourceMapConsumer.prototype._parseMappings = function IndexedSourceMapConsumer_parseMappings(aStr, aSourceRoot) {
    this.__generatedMappings = [];
    this.__originalMappings = [];
    for (var i = 0; i < this._sections.length; i++) {
      var section = this._sections[i];
      var sectionMappings = section.consumer._generatedMappings;
      for (var j = 0; j < sectionMappings.length; j++) {
        var mapping = sectionMappings[j];
        var source = section.consumer._sources.at(mapping.source);
        source = util2.computeSourceURL(section.consumer.sourceRoot, source, this._sourceMapURL);
        this._sources.add(source);
        source = this._sources.indexOf(source);
        var name = null;
        if (mapping.name) {
          name = section.consumer._names.at(mapping.name);
          this._names.add(name);
          name = this._names.indexOf(name);
        }
        var adjustedMapping = {
          source,
          generatedLine: mapping.generatedLine + (section.generatedOffset.generatedLine - 1),
          generatedColumn: mapping.generatedColumn + (section.generatedOffset.generatedLine === mapping.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0),
          originalLine: mapping.originalLine,
          originalColumn: mapping.originalColumn,
          name
        };
        this.__generatedMappings.push(adjustedMapping);
        if (typeof adjustedMapping.originalLine === "number") {
          this.__originalMappings.push(adjustedMapping);
        }
      }
    }
    quickSort2(this.__generatedMappings, util2.compareByGeneratedPositionsDeflated);
    quickSort2(this.__originalMappings, util2.compareByOriginalPositions);
  };
  sourceMapConsumer.IndexedSourceMapConsumer = IndexedSourceMapConsumer;
  return sourceMapConsumer;
}
var sourceNode = {};
var hasRequiredSourceNode;
function requireSourceNode() {
  if (hasRequiredSourceNode) return sourceNode;
  hasRequiredSourceNode = 1;
  var SourceMapGenerator = requireSourceMapGenerator().SourceMapGenerator;
  var util2 = requireUtil();
  var REGEX_NEWLINE = /(\r?\n)/;
  var NEWLINE_CODE = 10;
  var isSourceNode = "$$$isSourceNode$$$";
  function SourceNode(aLine, aColumn, aSource, aChunks, aName) {
    this.children = [];
    this.sourceContents = {};
    this.line = aLine == null ? null : aLine;
    this.column = aColumn == null ? null : aColumn;
    this.source = aSource == null ? null : aSource;
    this.name = aName == null ? null : aName;
    this[isSourceNode] = true;
    if (aChunks != null) this.add(aChunks);
  }
  SourceNode.fromStringWithSourceMap = function SourceNode_fromStringWithSourceMap(aGeneratedCode, aSourceMapConsumer, aRelativePath) {
    var node = new SourceNode();
    var remainingLines = aGeneratedCode.split(REGEX_NEWLINE);
    var remainingLinesIndex = 0;
    var shiftNextLine = function() {
      var lineContents = getNextLine();
      var newLine = getNextLine() || "";
      return lineContents + newLine;
      function getNextLine() {
        return remainingLinesIndex < remainingLines.length ? remainingLines[remainingLinesIndex++] : void 0;
      }
    };
    var lastGeneratedLine = 1, lastGeneratedColumn = 0;
    var lastMapping = null;
    aSourceMapConsumer.eachMapping(function(mapping) {
      if (lastMapping !== null) {
        if (lastGeneratedLine < mapping.generatedLine) {
          addMappingWithCode(lastMapping, shiftNextLine());
          lastGeneratedLine++;
          lastGeneratedColumn = 0;
        } else {
          var nextLine = remainingLines[remainingLinesIndex] || "";
          var code = nextLine.substr(0, mapping.generatedColumn - lastGeneratedColumn);
          remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn - lastGeneratedColumn);
          lastGeneratedColumn = mapping.generatedColumn;
          addMappingWithCode(lastMapping, code);
          lastMapping = mapping;
          return;
        }
      }
      while (lastGeneratedLine < mapping.generatedLine) {
        node.add(shiftNextLine());
        lastGeneratedLine++;
      }
      if (lastGeneratedColumn < mapping.generatedColumn) {
        var nextLine = remainingLines[remainingLinesIndex] || "";
        node.add(nextLine.substr(0, mapping.generatedColumn));
        remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn);
        lastGeneratedColumn = mapping.generatedColumn;
      }
      lastMapping = mapping;
    }, this);
    if (remainingLinesIndex < remainingLines.length) {
      if (lastMapping) {
        addMappingWithCode(lastMapping, shiftNextLine());
      }
      node.add(remainingLines.splice(remainingLinesIndex).join(""));
    }
    aSourceMapConsumer.sources.forEach(function(sourceFile) {
      var content = aSourceMapConsumer.sourceContentFor(sourceFile);
      if (content != null) {
        if (aRelativePath != null) {
          sourceFile = util2.join(aRelativePath, sourceFile);
        }
        node.setSourceContent(sourceFile, content);
      }
    });
    return node;
    function addMappingWithCode(mapping, code) {
      if (mapping === null || mapping.source === void 0) {
        node.add(code);
      } else {
        var source = aRelativePath ? util2.join(aRelativePath, mapping.source) : mapping.source;
        node.add(new SourceNode(
          mapping.originalLine,
          mapping.originalColumn,
          source,
          code,
          mapping.name
        ));
      }
    }
  };
  SourceNode.prototype.add = function SourceNode_add(aChunk) {
    if (Array.isArray(aChunk)) {
      aChunk.forEach(function(chunk) {
        this.add(chunk);
      }, this);
    } else if (aChunk[isSourceNode] || typeof aChunk === "string") {
      if (aChunk) {
        this.children.push(aChunk);
      }
    } else {
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk
      );
    }
    return this;
  };
  SourceNode.prototype.prepend = function SourceNode_prepend(aChunk) {
    if (Array.isArray(aChunk)) {
      for (var i = aChunk.length - 1; i >= 0; i--) {
        this.prepend(aChunk[i]);
      }
    } else if (aChunk[isSourceNode] || typeof aChunk === "string") {
      this.children.unshift(aChunk);
    } else {
      throw new TypeError(
        "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk
      );
    }
    return this;
  };
  SourceNode.prototype.walk = function SourceNode_walk(aFn) {
    var chunk;
    for (var i = 0, len = this.children.length; i < len; i++) {
      chunk = this.children[i];
      if (chunk[isSourceNode]) {
        chunk.walk(aFn);
      } else {
        if (chunk !== "") {
          aFn(chunk, {
            source: this.source,
            line: this.line,
            column: this.column,
            name: this.name
          });
        }
      }
    }
  };
  SourceNode.prototype.join = function SourceNode_join(aSep) {
    var newChildren;
    var i;
    var len = this.children.length;
    if (len > 0) {
      newChildren = [];
      for (i = 0; i < len - 1; i++) {
        newChildren.push(this.children[i]);
        newChildren.push(aSep);
      }
      newChildren.push(this.children[i]);
      this.children = newChildren;
    }
    return this;
  };
  SourceNode.prototype.replaceRight = function SourceNode_replaceRight(aPattern, aReplacement) {
    var lastChild = this.children[this.children.length - 1];
    if (lastChild[isSourceNode]) {
      lastChild.replaceRight(aPattern, aReplacement);
    } else if (typeof lastChild === "string") {
      this.children[this.children.length - 1] = lastChild.replace(aPattern, aReplacement);
    } else {
      this.children.push("".replace(aPattern, aReplacement));
    }
    return this;
  };
  SourceNode.prototype.setSourceContent = function SourceNode_setSourceContent(aSourceFile, aSourceContent) {
    this.sourceContents[util2.toSetString(aSourceFile)] = aSourceContent;
  };
  SourceNode.prototype.walkSourceContents = function SourceNode_walkSourceContents(aFn) {
    for (var i = 0, len = this.children.length; i < len; i++) {
      if (this.children[i][isSourceNode]) {
        this.children[i].walkSourceContents(aFn);
      }
    }
    var sources = Object.keys(this.sourceContents);
    for (var i = 0, len = sources.length; i < len; i++) {
      aFn(util2.fromSetString(sources[i]), this.sourceContents[sources[i]]);
    }
  };
  SourceNode.prototype.toString = function SourceNode_toString() {
    var str = "";
    this.walk(function(chunk) {
      str += chunk;
    });
    return str;
  };
  SourceNode.prototype.toStringWithSourceMap = function SourceNode_toStringWithSourceMap(aArgs) {
    var generated = {
      code: "",
      line: 1,
      column: 0
    };
    var map = new SourceMapGenerator(aArgs);
    var sourceMappingActive = false;
    var lastOriginalSource = null;
    var lastOriginalLine = null;
    var lastOriginalColumn = null;
    var lastOriginalName = null;
    this.walk(function(chunk, original) {
      generated.code += chunk;
      if (original.source !== null && original.line !== null && original.column !== null) {
        if (lastOriginalSource !== original.source || lastOriginalLine !== original.line || lastOriginalColumn !== original.column || lastOriginalName !== original.name) {
          map.addMapping({
            source: original.source,
            original: {
              line: original.line,
              column: original.column
            },
            generated: {
              line: generated.line,
              column: generated.column
            },
            name: original.name
          });
        }
        lastOriginalSource = original.source;
        lastOriginalLine = original.line;
        lastOriginalColumn = original.column;
        lastOriginalName = original.name;
        sourceMappingActive = true;
      } else if (sourceMappingActive) {
        map.addMapping({
          generated: {
            line: generated.line,
            column: generated.column
          }
        });
        lastOriginalSource = null;
        sourceMappingActive = false;
      }
      for (var idx = 0, length = chunk.length; idx < length; idx++) {
        if (chunk.charCodeAt(idx) === NEWLINE_CODE) {
          generated.line++;
          generated.column = 0;
          if (idx + 1 === length) {
            lastOriginalSource = null;
            sourceMappingActive = false;
          } else if (sourceMappingActive) {
            map.addMapping({
              source: original.source,
              original: {
                line: original.line,
                column: original.column
              },
              generated: {
                line: generated.line,
                column: generated.column
              },
              name: original.name
            });
          }
        } else {
          generated.column++;
        }
      }
    });
    this.walkSourceContents(function(sourceFile, sourceContent) {
      map.setSourceContent(sourceFile, sourceContent);
    });
    return { code: generated.code, map };
  };
  sourceNode.SourceNode = SourceNode;
  return sourceNode;
}
var hasRequiredSourceMap;
function requireSourceMap() {
  if (hasRequiredSourceMap) return sourceMap;
  hasRequiredSourceMap = 1;
  sourceMap.SourceMapGenerator = requireSourceMapGenerator().SourceMapGenerator;
  sourceMap.SourceMapConsumer = requireSourceMapConsumer().SourceMapConsumer;
  sourceMap.SourceNode = requireSourceNode().SourceNode;
  return sourceMap;
}
var bufferFrom_1;
var hasRequiredBufferFrom;
function requireBufferFrom() {
  if (hasRequiredBufferFrom) return bufferFrom_1;
  hasRequiredBufferFrom = 1;
  var toString = Object.prototype.toString;
  var isModern = typeof Buffer !== "undefined" && typeof Buffer.alloc === "function" && typeof Buffer.allocUnsafe === "function" && typeof Buffer.from === "function";
  function isArrayBuffer(input) {
    return toString.call(input).slice(8, -1) === "ArrayBuffer";
  }
  function fromArrayBuffer(obj, byteOffset, length) {
    byteOffset >>>= 0;
    var maxLength = obj.byteLength - byteOffset;
    if (maxLength < 0) {
      throw new RangeError("'offset' is out of bounds");
    }
    if (length === void 0) {
      length = maxLength;
    } else {
      length >>>= 0;
      if (length > maxLength) {
        throw new RangeError("'length' is out of bounds");
      }
    }
    return isModern ? Buffer.from(obj.slice(byteOffset, byteOffset + length)) : new Buffer(new Uint8Array(obj.slice(byteOffset, byteOffset + length)));
  }
  function fromString(string, encoding) {
    if (typeof encoding !== "string" || encoding === "") {
      encoding = "utf8";
    }
    if (!Buffer.isEncoding(encoding)) {
      throw new TypeError('"encoding" must be a valid string encoding');
    }
    return isModern ? Buffer.from(string, encoding) : new Buffer(string, encoding);
  }
  function bufferFrom(value, encodingOrOffset, length) {
    if (typeof value === "number") {
      throw new TypeError('"value" argument must not be a number');
    }
    if (isArrayBuffer(value)) {
      return fromArrayBuffer(value, encodingOrOffset, length);
    }
    if (typeof value === "string") {
      return fromString(value, encodingOrOffset);
    }
    return isModern ? Buffer.from(value) : new Buffer(value);
  }
  bufferFrom_1 = bufferFrom;
  return bufferFrom_1;
}
sourceMapSupport.exports;
var hasRequiredSourceMapSupport;
function requireSourceMapSupport() {
  if (hasRequiredSourceMapSupport) return sourceMapSupport.exports;
  hasRequiredSourceMapSupport = 1;
  (function(module, exports) {
    var SourceMapConsumer = requireSourceMap().SourceMapConsumer;
    var path2 = path__default;
    var fs2;
    try {
      fs2 = require2("fs");
      if (!fs2.existsSync || !fs2.readFileSync) {
        fs2 = null;
      }
    } catch (err) {
    }
    var bufferFrom = requireBufferFrom();
    function dynamicRequire(mod, request) {
      return mod.require(request);
    }
    var errorFormatterInstalled = false;
    var uncaughtShimInstalled = false;
    var emptyCacheBetweenOperations = false;
    var environment = "auto";
    var fileContentsCache = {};
    var sourceMapCache = {};
    var reSourceMap = /^data:application\/json[^,]+base64,/;
    var retrieveFileHandlers = [];
    var retrieveMapHandlers = [];
    function isInBrowser() {
      if (environment === "browser")
        return true;
      if (environment === "node")
        return false;
      return typeof window !== "undefined" && typeof XMLHttpRequest === "function" && !(window.require && window.module && window.process && window.process.type === "renderer");
    }
    function hasGlobalProcessEventEmitter() {
      return typeof process === "object" && process !== null && typeof process.on === "function";
    }
    function globalProcessVersion() {
      if (typeof process === "object" && process !== null) {
        return process.version;
      } else {
        return "";
      }
    }
    function globalProcessStderr() {
      if (typeof process === "object" && process !== null) {
        return process.stderr;
      }
    }
    function globalProcessExit(code) {
      if (typeof process === "object" && process !== null && typeof process.exit === "function") {
        return process.exit(code);
      }
    }
    function handlerExec(list) {
      return function(arg) {
        for (var i = 0; i < list.length; i++) {
          var ret = list[i](arg);
          if (ret) {
            return ret;
          }
        }
        return null;
      };
    }
    var retrieveFile = handlerExec(retrieveFileHandlers);
    retrieveFileHandlers.push(function(path3) {
      path3 = path3.trim();
      if (/^file:/.test(path3)) {
        path3 = path3.replace(/file:\/\/\/(\w:)?/, function(protocol, drive) {
          return drive ? "" : (
            // file:///C:/dir/file -> C:/dir/file
            "/"
          );
        });
      }
      if (path3 in fileContentsCache) {
        return fileContentsCache[path3];
      }
      var contents = "";
      try {
        if (!fs2) {
          var xhr = new XMLHttpRequest();
          xhr.open(
            "GET",
            path3,
            /** async */
            false
          );
          xhr.send(null);
          if (xhr.readyState === 4 && xhr.status === 200) {
            contents = xhr.responseText;
          }
        } else if (fs2.existsSync(path3)) {
          contents = fs2.readFileSync(path3, "utf8");
        }
      } catch (er) {
      }
      return fileContentsCache[path3] = contents;
    });
    function supportRelativeURL(file2, url) {
      if (!file2) return url;
      var dir = path2.dirname(file2);
      var match = /^\w+:\/\/[^\/]*/.exec(dir);
      var protocol = match ? match[0] : "";
      var startPath = dir.slice(protocol.length);
      if (protocol && /^\/\w\:/.test(startPath)) {
        protocol += "/";
        return protocol + path2.resolve(dir.slice(protocol.length), url).replace(/\\/g, "/");
      }
      return protocol + path2.resolve(dir.slice(protocol.length), url);
    }
    function retrieveSourceMapURL(source) {
      var fileData;
      if (isInBrowser()) {
        try {
          var xhr = new XMLHttpRequest();
          xhr.open("GET", source, false);
          xhr.send(null);
          fileData = xhr.readyState === 4 ? xhr.responseText : null;
          var sourceMapHeader = xhr.getResponseHeader("SourceMap") || xhr.getResponseHeader("X-SourceMap");
          if (sourceMapHeader) {
            return sourceMapHeader;
          }
        } catch (e) {
        }
      }
      fileData = retrieveFile(source);
      var re = /(?:\/\/[@#][\s]*sourceMappingURL=([^\s'"]+)[\s]*$)|(?:\/\*[@#][\s]*sourceMappingURL=([^\s*'"]+)[\s]*(?:\*\/)[\s]*$)/mg;
      var lastMatch, match;
      while (match = re.exec(fileData)) lastMatch = match;
      if (!lastMatch) return null;
      return lastMatch[1];
    }
    var retrieveSourceMap = handlerExec(retrieveMapHandlers);
    retrieveMapHandlers.push(function(source) {
      var sourceMappingURL = retrieveSourceMapURL(source);
      if (!sourceMappingURL) return null;
      var sourceMapData;
      if (reSourceMap.test(sourceMappingURL)) {
        var rawData = sourceMappingURL.slice(sourceMappingURL.indexOf(",") + 1);
        sourceMapData = bufferFrom(rawData, "base64").toString();
        sourceMappingURL = source;
      } else {
        sourceMappingURL = supportRelativeURL(source, sourceMappingURL);
        sourceMapData = retrieveFile(sourceMappingURL);
      }
      if (!sourceMapData) {
        return null;
      }
      return {
        url: sourceMappingURL,
        map: sourceMapData
      };
    });
    function mapSourcePosition(position) {
      var sourceMap2 = sourceMapCache[position.source];
      if (!sourceMap2) {
        var urlAndMap = retrieveSourceMap(position.source);
        if (urlAndMap) {
          sourceMap2 = sourceMapCache[position.source] = {
            url: urlAndMap.url,
            map: new SourceMapConsumer(urlAndMap.map)
          };
          if (sourceMap2.map.sourcesContent) {
            sourceMap2.map.sources.forEach(function(source, i) {
              var contents = sourceMap2.map.sourcesContent[i];
              if (contents) {
                var url = supportRelativeURL(sourceMap2.url, source);
                fileContentsCache[url] = contents;
              }
            });
          }
        } else {
          sourceMap2 = sourceMapCache[position.source] = {
            url: null,
            map: null
          };
        }
      }
      if (sourceMap2 && sourceMap2.map && typeof sourceMap2.map.originalPositionFor === "function") {
        var originalPosition = sourceMap2.map.originalPositionFor(position);
        if (originalPosition.source !== null) {
          originalPosition.source = supportRelativeURL(
            sourceMap2.url,
            originalPosition.source
          );
          return originalPosition;
        }
      }
      return position;
    }
    function mapEvalOrigin(origin) {
      var match = /^eval at ([^(]+) \((.+):(\d+):(\d+)\)$/.exec(origin);
      if (match) {
        var position = mapSourcePosition({
          source: match[2],
          line: +match[3],
          column: match[4] - 1
        });
        return "eval at " + match[1] + " (" + position.source + ":" + position.line + ":" + (position.column + 1) + ")";
      }
      match = /^eval at ([^(]+) \((.+)\)$/.exec(origin);
      if (match) {
        return "eval at " + match[1] + " (" + mapEvalOrigin(match[2]) + ")";
      }
      return origin;
    }
    function CallSiteToString() {
      var fileName;
      var fileLocation = "";
      if (this.isNative()) {
        fileLocation = "native";
      } else {
        fileName = this.getScriptNameOrSourceURL();
        if (!fileName && this.isEval()) {
          fileLocation = this.getEvalOrigin();
          fileLocation += ", ";
        }
        if (fileName) {
          fileLocation += fileName;
        } else {
          fileLocation += "<anonymous>";
        }
        var lineNumber = this.getLineNumber();
        if (lineNumber != null) {
          fileLocation += ":" + lineNumber;
          var columnNumber = this.getColumnNumber();
          if (columnNumber) {
            fileLocation += ":" + columnNumber;
          }
        }
      }
      var line = "";
      var functionName = this.getFunctionName();
      var addSuffix = true;
      var isConstructor = this.isConstructor();
      var isMethodCall = !(this.isToplevel() || isConstructor);
      if (isMethodCall) {
        var typeName = this.getTypeName();
        if (typeName === "[object Object]") {
          typeName = "null";
        }
        var methodName = this.getMethodName();
        if (functionName) {
          if (typeName && functionName.indexOf(typeName) != 0) {
            line += typeName + ".";
          }
          line += functionName;
          if (methodName && functionName.indexOf("." + methodName) != functionName.length - methodName.length - 1) {
            line += " [as " + methodName + "]";
          }
        } else {
          line += typeName + "." + (methodName || "<anonymous>");
        }
      } else if (isConstructor) {
        line += "new " + (functionName || "<anonymous>");
      } else if (functionName) {
        line += functionName;
      } else {
        line += fileLocation;
        addSuffix = false;
      }
      if (addSuffix) {
        line += " (" + fileLocation + ")";
      }
      return line;
    }
    function cloneCallSite(frame) {
      var object = {};
      Object.getOwnPropertyNames(Object.getPrototypeOf(frame)).forEach(function(name) {
        object[name] = /^(?:is|get)/.test(name) ? function() {
          return frame[name].call(frame);
        } : frame[name];
      });
      object.toString = CallSiteToString;
      return object;
    }
    function wrapCallSite(frame, state) {
      if (state === void 0) {
        state = { nextPosition: null, curPosition: null };
      }
      if (frame.isNative()) {
        state.curPosition = null;
        return frame;
      }
      var source = frame.getFileName() || frame.getScriptNameOrSourceURL();
      if (source) {
        var line = frame.getLineNumber();
        var column = frame.getColumnNumber() - 1;
        var noHeader = /^v(10\.1[6-9]|10\.[2-9][0-9]|10\.[0-9]{3,}|1[2-9]\d*|[2-9]\d|\d{3,}|11\.11)/;
        var headerLength = noHeader.test(globalProcessVersion()) ? 0 : 62;
        if (line === 1 && column > headerLength && !isInBrowser() && !frame.isEval()) {
          column -= headerLength;
        }
        var position = mapSourcePosition({
          source,
          line,
          column
        });
        state.curPosition = position;
        frame = cloneCallSite(frame);
        var originalFunctionName = frame.getFunctionName;
        frame.getFunctionName = function() {
          if (state.nextPosition == null) {
            return originalFunctionName();
          }
          return state.nextPosition.name || originalFunctionName();
        };
        frame.getFileName = function() {
          return position.source;
        };
        frame.getLineNumber = function() {
          return position.line;
        };
        frame.getColumnNumber = function() {
          return position.column + 1;
        };
        frame.getScriptNameOrSourceURL = function() {
          return position.source;
        };
        return frame;
      }
      var origin = frame.isEval() && frame.getEvalOrigin();
      if (origin) {
        origin = mapEvalOrigin(origin);
        frame = cloneCallSite(frame);
        frame.getEvalOrigin = function() {
          return origin;
        };
        return frame;
      }
      return frame;
    }
    function prepareStackTrace(error, stack) {
      if (emptyCacheBetweenOperations) {
        fileContentsCache = {};
        sourceMapCache = {};
      }
      var name = error.name || "Error";
      var message = error.message || "";
      var errorString = name + ": " + message;
      var state = { nextPosition: null, curPosition: null };
      var processedStack = [];
      for (var i = stack.length - 1; i >= 0; i--) {
        processedStack.push("\n    at " + wrapCallSite(stack[i], state));
        state.nextPosition = state.curPosition;
      }
      state.curPosition = state.nextPosition = null;
      return errorString + processedStack.reverse().join("");
    }
    function getErrorSource(error) {
      var match = /\n    at [^(]+ \((.*):(\d+):(\d+)\)/.exec(error.stack);
      if (match) {
        var source = match[1];
        var line = +match[2];
        var column = +match[3];
        var contents = fileContentsCache[source];
        if (!contents && fs2 && fs2.existsSync(source)) {
          try {
            contents = fs2.readFileSync(source, "utf8");
          } catch (er) {
            contents = "";
          }
        }
        if (contents) {
          var code = contents.split(/(?:\r\n|\r|\n)/)[line - 1];
          if (code) {
            return source + ":" + line + "\n" + code + "\n" + new Array(column).join(" ") + "^";
          }
        }
      }
      return null;
    }
    function printErrorAndExit(error) {
      var source = getErrorSource(error);
      var stderr = globalProcessStderr();
      if (stderr && stderr._handle && stderr._handle.setBlocking) {
        stderr._handle.setBlocking(true);
      }
      if (source) {
        console.error();
        console.error(source);
      }
      console.error(error.stack);
      globalProcessExit(1);
    }
    function shimEmitUncaughtException() {
      var origEmit = process.emit;
      process.emit = function(type) {
        if (type === "uncaughtException") {
          var hasStack = arguments[1] && arguments[1].stack;
          var hasListeners = this.listeners(type).length > 0;
          if (hasStack && !hasListeners) {
            return printErrorAndExit(arguments[1]);
          }
        }
        return origEmit.apply(this, arguments);
      };
    }
    var originalRetrieveFileHandlers = retrieveFileHandlers.slice(0);
    var originalRetrieveMapHandlers = retrieveMapHandlers.slice(0);
    exports.wrapCallSite = wrapCallSite;
    exports.getErrorSource = getErrorSource;
    exports.mapSourcePosition = mapSourcePosition;
    exports.retrieveSourceMap = retrieveSourceMap;
    exports.install = function(options) {
      options = options || {};
      if (options.environment) {
        environment = options.environment;
        if (["node", "browser", "auto"].indexOf(environment) === -1) {
          throw new Error("environment " + environment + " was unknown. Available options are {auto, browser, node}");
        }
      }
      if (options.retrieveFile) {
        if (options.overrideRetrieveFile) {
          retrieveFileHandlers.length = 0;
        }
        retrieveFileHandlers.unshift(options.retrieveFile);
      }
      if (options.retrieveSourceMap) {
        if (options.overrideRetrieveSourceMap) {
          retrieveMapHandlers.length = 0;
        }
        retrieveMapHandlers.unshift(options.retrieveSourceMap);
      }
      if (options.hookRequire && !isInBrowser()) {
        var Module = dynamicRequire(module, "module");
        var $compile = Module.prototype._compile;
        if (!$compile.__sourceMapSupport) {
          Module.prototype._compile = function(content, filename) {
            fileContentsCache[filename] = content;
            sourceMapCache[filename] = void 0;
            return $compile.call(this, content, filename);
          };
          Module.prototype._compile.__sourceMapSupport = true;
        }
      }
      if (!emptyCacheBetweenOperations) {
        emptyCacheBetweenOperations = "emptyCacheBetweenOperations" in options ? options.emptyCacheBetweenOperations : false;
      }
      if (!errorFormatterInstalled) {
        errorFormatterInstalled = true;
        Error.prepareStackTrace = prepareStackTrace;
      }
      if (!uncaughtShimInstalled) {
        var installHandler = "handleUncaughtExceptions" in options ? options.handleUncaughtExceptions : true;
        try {
          var worker_threads = dynamicRequire(module, "worker_threads");
          if (worker_threads.isMainThread === false) {
            installHandler = false;
          }
        } catch (e) {
        }
        if (installHandler && hasGlobalProcessEventEmitter()) {
          uncaughtShimInstalled = true;
          shimEmitUncaughtException();
        }
      }
    };
    exports.resetRetrieveHandlers = function() {
      retrieveFileHandlers.length = 0;
      retrieveMapHandlers.length = 0;
      retrieveFileHandlers = originalRetrieveFileHandlers.slice(0);
      retrieveMapHandlers = originalRetrieveMapHandlers.slice(0);
      retrieveSourceMap = handlerExec(retrieveMapHandlers);
      retrieveFile = handlerExec(retrieveFileHandlers);
    };
  })(sourceMapSupport, sourceMapSupport.exports);
  return sourceMapSupport.exports;
}
var hasRequiredRegister;
function requireRegister() {
  if (hasRequiredRegister) return register;
  hasRequiredRegister = 1;
  requireSourceMapSupport().install();
  return register;
}
requireRegister();
const LOG_DIR_NAME = "crash-logs";
function getCrashLogDir() {
  const candidates = [];
  try {
    let exeDir = path.dirname(app.getPath("exe"));
    if (!app.isPackaged) {
      exeDir = process.cwd();
    }
    candidates.push(path.join(exeDir, LOG_DIR_NAME));
  } catch (e) {
  }
  try {
    candidates.push(path.join(app.getPath("userData"), LOG_DIR_NAME));
  } catch (e) {
  }
  try {
    candidates.push(path.join(os.tmpdir(), app.name || "electron-app", LOG_DIR_NAME));
  } catch (e) {
  }
  for (const dir of candidates) {
    try {
      if (!fs$2.existsSync(dir)) {
        fs$2.mkdirSync(dir, { recursive: true });
      }
      const testFile = path.join(dir, ".test-write");
      fs$2.writeFileSync(testFile, "test");
      fs$2.unlinkSync(testFile);
      return dir;
    } catch (e) {
      continue;
    }
  }
  return path.join(process.cwd(), LOG_DIR_NAME);
}
function getTimestampForFilename() {
  const now = /* @__PURE__ */ new Date();
  return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0") + "_" + String(now.getHours()).padStart(2, "0") + "-" + String(now.getMinutes()).padStart(2, "0") + "-" + String(now.getSeconds()).padStart(2, "0");
}
function getSystemInfo() {
  const info = [
    `操作系统: ${os.platform()} ${os.release()} (${os.arch()})`,
    `主机名: ${os.hostname()}`,
    `Node.js: ${process.version}`,
    `Electron: ${process.versions.electron || "未知"}`,
    `Chrome: ${process.versions.chrome || "未知"}`,
    `总内存: ${Math.round(os.totalmem() / 1024 / 1024 / 1024)} GB`,
    `可用内存: ${Math.round(os.freemem() / 1024 / 1024 / 1024)} GB`,
    `CPU 型号: ${os.cpus()[0]?.model || "未知"}`
  ];
  try {
    info.push(`应用版本: ${app.getVersion()}`);
    info.push(`是否打包: ${app.isPackaged ? "是" : "否"}`);
  } catch {
    info.push(`应用状态: App 尚未初始化完成`);
  }
  return info.join("\n");
}
function writeCrashLog(error, context = "未知错误上下文") {
  let finalLogPath = "";
  try {
    const logDir = getCrashLogDir();
    const timestamp = getTimestampForFilename();
    finalLogPath = path.join(logDir, `crash_${timestamp}.log`);
    let errorMessage = "";
    let errorStack = "";
    if (error instanceof Error) {
      errorMessage = error.message;
      errorStack = error.stack || "无堆栈";
    } else if (typeof error === "object") {
      try {
        errorMessage = JSON.stringify(error);
        errorStack = "非 Error 对象，无堆栈";
      } catch {
        errorMessage = String(error);
      }
    } else {
      errorMessage = String(error);
    }
    const logContent = `
================================================================================
                        应用崩溃报告 (Crash Report)
================================================================================
时间: ${(/* @__PURE__ */ new Date()).toLocaleString("zh-CN")}
上下文: ${context}
日志路径: ${finalLogPath}
--------------------------------------------------------------------------------
[错误信息 / Message]
${errorMessage}

--------------------------------------------------------------------------------
[错误堆栈 / Stack Trace]
${errorStack}

--------------------------------------------------------------------------------
[系统环境 / System Info]
${getSystemInfo()}

--------------------------------------------------------------------------------
[环境变量 / Env]
NODE_ENV: ${process.env.NODE_ENV}
USER_DATA: ${app.getPath("userData")}
EXE_PATH: ${app.getPath("exe")}
================================================================================
`;
    fs$2.writeFileSync(finalLogPath, logContent, "utf-8");
    console.error(`
🔴 严重错误！崩溃日志已保存至: ${finalLogPath}
`);
  } catch (writeError) {
    console.error("❌ 写入崩溃日志失败 (Write Failed):", writeError);
    console.error("原始错误 (Original Error):", error);
  }
  return finalLogPath;
}
function initGlobalCrashHandler() {
  process.on("uncaughtException", (error) => {
    writeCrashLog(error, "Main Process Uncaught Exception (主进程未捕获异常)");
  });
  process.on("unhandledRejection", (reason) => {
    writeCrashLog(reason, "Main Process Unhandled Rejection (主进程未处理 Promise)");
  });
}
const STATE_FILE_NAME = "gpu-fallback.json";
const STARTUP_GRACE_MS = 15e3;
const CRASH_REASONS = /* @__PURE__ */ new Set([
  "crashed",
  "abnormal-exit",
  "launch-failed",
  "integrity-failure"
]);
class GpuFallback {
  static instance = null;
  /** 本次启动是否因为之前的崩溃而关闭了 GPU */
  disabledState = null;
  /** 是否仍处于启动阶段 */
  watching = false;
  constructor() {
  }
  static getInstance() {
    if (!GpuFallback.instance) {
      GpuFallback.instance = new GpuFallback();
    }
    return GpuFallback.instance;
  }
  /**
   * 应用 GPU 设置并开始监听启动阶段的 GPU 崩溃
   * @description 必须在 app ready 之前调用
   */
  init() {
    this.disabledState = this.readState();
    if (this.disabledState) {
      app.disableHardwareAcceleration();
      app.commandLine.appendSwitch("disable-gpu");
      app.commandLine.appendSwitch("disable-software-rasterizer");
      console.warn(`⚠️ [GpuFallback] 之前启动时 GPU 崩溃过，本次已自动关闭 GPU 渲染`);
      return;
    }
    this.watching = true;
    app.on("child-process-gone", (_event, details) => this.handleProcessGone(details));
    app.on("before-quit", () => {
      this.watching = false;
    });
  }
  /** 主窗口加载完成后调用，观察一段时间没有崩溃就结束监听 */
  markWindowLoaded() {
    if (!this.watching) return;
    setTimeout(() => {
      this.watching = false;
    }, STARTUP_GRACE_MS);
  }
  /**
   * 本次启动关闭了 GPU 时，返回给用户看的说明；没有关闭则返回 null
   */
  getNotice() {
    if (!this.disabledState) return null;
    const { reason, exitCode, crashedAt } = this.disabledState;
    return `之前启动时 GPU 崩溃过（${new Date(crashedAt).toLocaleString("zh-CN")}，${reason}，退出码 ${exitCode}），已自动关闭 GPU 渲染。更新显卡驱动后如需重新开启，请删除 ${this.getStatePath()} 再重启软件`;
  }
  handleProcessGone(details) {
    if (!this.watching || details.type !== "GPU" || !CRASH_REASONS.has(details.reason)) return;
    this.watching = false;
    const state = {
      electronVersion: process.versions.electron,
      reason: details.reason,
      exitCode: details.exitCode,
      crashedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    try {
      const file2 = this.getStatePath();
      fs$2.mkdirSync(path.dirname(file2), { recursive: true });
      fs$2.writeFileSync(file2, JSON.stringify(state, null, 2), "utf-8");
      console.error(`❌ [GpuFallback] 启动时 GPU 崩溃（${details.reason}，退出码 ${details.exitCode}），下次启动将自动关闭 GPU 渲染`);
    } catch (error) {
      console.error("❌ [GpuFallback] 记录 GPU 崩溃失败:", error);
    }
    writeCrashLog(
      `GPU 进程退出: ${details.reason}，退出码 ${details.exitCode}`,
      "启动时 GPU 崩溃（下次启动将自动关闭 GPU 渲染）"
    );
  }
  /** 读取崩溃记录；没有记录、文件损坏或 Electron 已升级时返回 null */
  readState() {
    const file2 = this.getStatePath();
    try {
      if (!fs$2.existsSync(file2)) return null;
      const state = JSON.parse(fs$2.readFileSync(file2, "utf-8"));
      if (state.electronVersion === process.versions.electron) return state;
      console.log(`[GpuFallback] Electron 已从 ${state.electronVersion} 升级到 ${process.versions.electron}，重新尝试开启 GPU 渲染`);
      fs$2.unlinkSync(file2);
      return null;
    } catch (error) {
      console.error("❌ [GpuFallback] 读取 GPU 崩溃记录失败:", error);
      return null;
    }
  }
  getStatePath() {
    return path.join(app.getPath("userData"), STATE_FILE_NAME);
  }
}
const gpuFallback = GpuFallback.getInstance();
var lib = { exports: {} };
var fs$1 = {};
var universalify = {};
var hasRequiredUniversalify;
function requireUniversalify() {
  if (hasRequiredUniversalify) return universalify;
  hasRequiredUniversalify = 1;
  universalify.fromCallback = function(fn) {
    return Object.defineProperty(function() {
      if (typeof arguments[arguments.length - 1] === "function") fn.apply(this, arguments);
      else {
        return new Promise((resolve, reject) => {
          arguments[arguments.length] = (err, res) => {
            if (err) return reject(err);
            resolve(res);
          };
          arguments.length++;
          fn.apply(this, arguments);
        });
      }
    }, "name", { value: fn.name });
  };
  universalify.fromPromise = function(fn) {
    return Object.defineProperty(function() {
      const cb = arguments[arguments.length - 1];
      if (typeof cb !== "function") return fn.apply(this, arguments);
      else fn.apply(this, arguments).then((r) => cb(null, r), cb);
    }, "name", { value: fn.name });
  };
  return universalify;
}
var polyfills;
var hasRequiredPolyfills;
function requirePolyfills() {
  if (hasRequiredPolyfills) return polyfills;
  hasRequiredPolyfills = 1;
  var constants = require$$0;
  var origCwd = process.cwd;
  var cwd = null;
  var platform = process.env.GRACEFUL_FS_PLATFORM || process.platform;
  process.cwd = function() {
    if (!cwd)
      cwd = origCwd.call(process);
    return cwd;
  };
  try {
    process.cwd();
  } catch (er) {
  }
  if (typeof process.chdir === "function") {
    var chdir = process.chdir;
    process.chdir = function(d) {
      cwd = null;
      chdir.call(process, d);
    };
    if (Object.setPrototypeOf) Object.setPrototypeOf(process.chdir, chdir);
  }
  polyfills = patch;
  function patch(fs2) {
    if (constants.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./)) {
      patchLchmod(fs2);
    }
    if (!fs2.lutimes) {
      patchLutimes(fs2);
    }
    fs2.chown = chownFix(fs2.chown);
    fs2.fchown = chownFix(fs2.fchown);
    fs2.lchown = chownFix(fs2.lchown);
    fs2.chmod = chmodFix(fs2.chmod);
    fs2.fchmod = chmodFix(fs2.fchmod);
    fs2.lchmod = chmodFix(fs2.lchmod);
    fs2.chownSync = chownFixSync(fs2.chownSync);
    fs2.fchownSync = chownFixSync(fs2.fchownSync);
    fs2.lchownSync = chownFixSync(fs2.lchownSync);
    fs2.chmodSync = chmodFixSync(fs2.chmodSync);
    fs2.fchmodSync = chmodFixSync(fs2.fchmodSync);
    fs2.lchmodSync = chmodFixSync(fs2.lchmodSync);
    fs2.stat = statFix(fs2.stat);
    fs2.fstat = statFix(fs2.fstat);
    fs2.lstat = statFix(fs2.lstat);
    fs2.statSync = statFixSync(fs2.statSync);
    fs2.fstatSync = statFixSync(fs2.fstatSync);
    fs2.lstatSync = statFixSync(fs2.lstatSync);
    if (fs2.chmod && !fs2.lchmod) {
      fs2.lchmod = function(path2, mode, cb) {
        if (cb) process.nextTick(cb);
      };
      fs2.lchmodSync = function() {
      };
    }
    if (fs2.chown && !fs2.lchown) {
      fs2.lchown = function(path2, uid, gid, cb) {
        if (cb) process.nextTick(cb);
      };
      fs2.lchownSync = function() {
      };
    }
    if (platform === "win32") {
      fs2.rename = typeof fs2.rename !== "function" ? fs2.rename : (function(fs$rename) {
        function rename(from, to, cb) {
          var start = Date.now();
          var backoff = 0;
          fs$rename(from, to, function CB(er) {
            if (er && (er.code === "EACCES" || er.code === "EPERM" || er.code === "EBUSY") && Date.now() - start < 6e4) {
              setTimeout(function() {
                fs2.stat(to, function(stater, st) {
                  if (stater && stater.code === "ENOENT")
                    fs$rename(from, to, CB);
                  else
                    cb(er);
                });
              }, backoff);
              if (backoff < 100)
                backoff += 10;
              return;
            }
            if (cb) cb(er);
          });
        }
        if (Object.setPrototypeOf) Object.setPrototypeOf(rename, fs$rename);
        return rename;
      })(fs2.rename);
    }
    fs2.read = typeof fs2.read !== "function" ? fs2.read : (function(fs$read) {
      function read(fd, buffer2, offset, length, position, callback_) {
        var callback;
        if (callback_ && typeof callback_ === "function") {
          var eagCounter = 0;
          callback = function(er, _, __) {
            if (er && er.code === "EAGAIN" && eagCounter < 10) {
              eagCounter++;
              return fs$read.call(fs2, fd, buffer2, offset, length, position, callback);
            }
            callback_.apply(this, arguments);
          };
        }
        return fs$read.call(fs2, fd, buffer2, offset, length, position, callback);
      }
      if (Object.setPrototypeOf) Object.setPrototypeOf(read, fs$read);
      return read;
    })(fs2.read);
    fs2.readSync = typeof fs2.readSync !== "function" ? fs2.readSync : /* @__PURE__ */ (function(fs$readSync) {
      return function(fd, buffer2, offset, length, position) {
        var eagCounter = 0;
        while (true) {
          try {
            return fs$readSync.call(fs2, fd, buffer2, offset, length, position);
          } catch (er) {
            if (er.code === "EAGAIN" && eagCounter < 10) {
              eagCounter++;
              continue;
            }
            throw er;
          }
        }
      };
    })(fs2.readSync);
    function patchLchmod(fs22) {
      fs22.lchmod = function(path2, mode, callback) {
        fs22.open(
          path2,
          constants.O_WRONLY | constants.O_SYMLINK,
          mode,
          function(err, fd) {
            if (err) {
              if (callback) callback(err);
              return;
            }
            fs22.fchmod(fd, mode, function(err2) {
              fs22.close(fd, function(err22) {
                if (callback) callback(err2 || err22);
              });
            });
          }
        );
      };
      fs22.lchmodSync = function(path2, mode) {
        var fd = fs22.openSync(path2, constants.O_WRONLY | constants.O_SYMLINK, mode);
        var threw = true;
        var ret;
        try {
          ret = fs22.fchmodSync(fd, mode);
          threw = false;
        } finally {
          if (threw) {
            try {
              fs22.closeSync(fd);
            } catch (er) {
            }
          } else {
            fs22.closeSync(fd);
          }
        }
        return ret;
      };
    }
    function patchLutimes(fs22) {
      if (constants.hasOwnProperty("O_SYMLINK") && fs22.futimes) {
        fs22.lutimes = function(path2, at, mt, cb) {
          fs22.open(path2, constants.O_SYMLINK, function(er, fd) {
            if (er) {
              if (cb) cb(er);
              return;
            }
            fs22.futimes(fd, at, mt, function(er2) {
              fs22.close(fd, function(er22) {
                if (cb) cb(er2 || er22);
              });
            });
          });
        };
        fs22.lutimesSync = function(path2, at, mt) {
          var fd = fs22.openSync(path2, constants.O_SYMLINK);
          var ret;
          var threw = true;
          try {
            ret = fs22.futimesSync(fd, at, mt);
            threw = false;
          } finally {
            if (threw) {
              try {
                fs22.closeSync(fd);
              } catch (er) {
              }
            } else {
              fs22.closeSync(fd);
            }
          }
          return ret;
        };
      } else if (fs22.futimes) {
        fs22.lutimes = function(_a, _b, _c, cb) {
          if (cb) process.nextTick(cb);
        };
        fs22.lutimesSync = function() {
        };
      }
    }
    function chmodFix(orig) {
      if (!orig) return orig;
      return function(target, mode, cb) {
        return orig.call(fs2, target, mode, function(er) {
          if (chownErOk(er)) er = null;
          if (cb) cb.apply(this, arguments);
        });
      };
    }
    function chmodFixSync(orig) {
      if (!orig) return orig;
      return function(target, mode) {
        try {
          return orig.call(fs2, target, mode);
        } catch (er) {
          if (!chownErOk(er)) throw er;
        }
      };
    }
    function chownFix(orig) {
      if (!orig) return orig;
      return function(target, uid, gid, cb) {
        return orig.call(fs2, target, uid, gid, function(er) {
          if (chownErOk(er)) er = null;
          if (cb) cb.apply(this, arguments);
        });
      };
    }
    function chownFixSync(orig) {
      if (!orig) return orig;
      return function(target, uid, gid) {
        try {
          return orig.call(fs2, target, uid, gid);
        } catch (er) {
          if (!chownErOk(er)) throw er;
        }
      };
    }
    function statFix(orig) {
      if (!orig) return orig;
      return function(target, options, cb) {
        if (typeof options === "function") {
          cb = options;
          options = null;
        }
        function callback(er, stats) {
          if (stats) {
            if (stats.uid < 0) stats.uid += 4294967296;
            if (stats.gid < 0) stats.gid += 4294967296;
          }
          if (cb) cb.apply(this, arguments);
        }
        return options ? orig.call(fs2, target, options, callback) : orig.call(fs2, target, callback);
      };
    }
    function statFixSync(orig) {
      if (!orig) return orig;
      return function(target, options) {
        var stats = options ? orig.call(fs2, target, options) : orig.call(fs2, target);
        if (stats) {
          if (stats.uid < 0) stats.uid += 4294967296;
          if (stats.gid < 0) stats.gid += 4294967296;
        }
        return stats;
      };
    }
    function chownErOk(er) {
      if (!er)
        return true;
      if (er.code === "ENOSYS")
        return true;
      var nonroot = !process.getuid || process.getuid() !== 0;
      if (nonroot) {
        if (er.code === "EINVAL" || er.code === "EPERM")
          return true;
      }
      return false;
    }
  }
  return polyfills;
}
var legacyStreams;
var hasRequiredLegacyStreams;
function requireLegacyStreams() {
  if (hasRequiredLegacyStreams) return legacyStreams;
  hasRequiredLegacyStreams = 1;
  var Stream = require$$0$1.Stream;
  legacyStreams = legacy;
  function legacy(fs2) {
    return {
      ReadStream,
      WriteStream
    };
    function ReadStream(path2, options) {
      if (!(this instanceof ReadStream)) return new ReadStream(path2, options);
      Stream.call(this);
      var self2 = this;
      this.path = path2;
      this.fd = null;
      this.readable = true;
      this.paused = false;
      this.flags = "r";
      this.mode = 438;
      this.bufferSize = 64 * 1024;
      options = options || {};
      var keys = Object.keys(options);
      for (var index = 0, length = keys.length; index < length; index++) {
        var key = keys[index];
        this[key] = options[key];
      }
      if (this.encoding) this.setEncoding(this.encoding);
      if (this.start !== void 0) {
        if ("number" !== typeof this.start) {
          throw TypeError("start must be a Number");
        }
        if (this.end === void 0) {
          this.end = Infinity;
        } else if ("number" !== typeof this.end) {
          throw TypeError("end must be a Number");
        }
        if (this.start > this.end) {
          throw new Error("start must be <= end");
        }
        this.pos = this.start;
      }
      if (this.fd !== null) {
        process.nextTick(function() {
          self2._read();
        });
        return;
      }
      fs2.open(this.path, this.flags, this.mode, function(err, fd) {
        if (err) {
          self2.emit("error", err);
          self2.readable = false;
          return;
        }
        self2.fd = fd;
        self2.emit("open", fd);
        self2._read();
      });
    }
    function WriteStream(path2, options) {
      if (!(this instanceof WriteStream)) return new WriteStream(path2, options);
      Stream.call(this);
      this.path = path2;
      this.fd = null;
      this.writable = true;
      this.flags = "w";
      this.encoding = "binary";
      this.mode = 438;
      this.bytesWritten = 0;
      options = options || {};
      var keys = Object.keys(options);
      for (var index = 0, length = keys.length; index < length; index++) {
        var key = keys[index];
        this[key] = options[key];
      }
      if (this.start !== void 0) {
        if ("number" !== typeof this.start) {
          throw TypeError("start must be a Number");
        }
        if (this.start < 0) {
          throw new Error("start must be >= zero");
        }
        this.pos = this.start;
      }
      this.busy = false;
      this._queue = [];
      if (this.fd === null) {
        this._open = fs2.open;
        this._queue.push([this._open, this.path, this.flags, this.mode, void 0]);
        this.flush();
      }
    }
  }
  return legacyStreams;
}
var clone_1;
var hasRequiredClone;
function requireClone() {
  if (hasRequiredClone) return clone_1;
  hasRequiredClone = 1;
  clone_1 = clone;
  var getPrototypeOf = Object.getPrototypeOf || function(obj) {
    return obj.__proto__;
  };
  function clone(obj) {
    if (obj === null || typeof obj !== "object")
      return obj;
    if (obj instanceof Object)
      var copy2 = { __proto__: getPrototypeOf(obj) };
    else
      var copy2 = /* @__PURE__ */ Object.create(null);
    Object.getOwnPropertyNames(obj).forEach(function(key) {
      Object.defineProperty(copy2, key, Object.getOwnPropertyDescriptor(obj, key));
    });
    return copy2;
  }
  return clone_1;
}
var gracefulFs;
var hasRequiredGracefulFs;
function requireGracefulFs() {
  if (hasRequiredGracefulFs) return gracefulFs;
  hasRequiredGracefulFs = 1;
  var fs2 = fs__default;
  var polyfills2 = requirePolyfills();
  var legacy = requireLegacyStreams();
  var clone = requireClone();
  var util2 = require$$4;
  var gracefulQueue;
  var previousSymbol;
  if (typeof Symbol === "function" && typeof Symbol.for === "function") {
    gracefulQueue = Symbol.for("graceful-fs.queue");
    previousSymbol = Symbol.for("graceful-fs.previous");
  } else {
    gracefulQueue = "___graceful-fs.queue";
    previousSymbol = "___graceful-fs.previous";
  }
  function noop() {
  }
  function publishQueue(context, queue2) {
    Object.defineProperty(context, gracefulQueue, {
      get: function() {
        return queue2;
      }
    });
  }
  var debug = noop;
  if (util2.debuglog)
    debug = util2.debuglog("gfs4");
  else if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || ""))
    debug = function() {
      var m = util2.format.apply(util2, arguments);
      m = "GFS4: " + m.split(/\n/).join("\nGFS4: ");
      console.error(m);
    };
  if (!fs2[gracefulQueue]) {
    var queue = commonjsGlobal[gracefulQueue] || [];
    publishQueue(fs2, queue);
    fs2.close = (function(fs$close) {
      function close(fd, cb) {
        return fs$close.call(fs2, fd, function(err) {
          if (!err) {
            resetQueue();
          }
          if (typeof cb === "function")
            cb.apply(this, arguments);
        });
      }
      Object.defineProperty(close, previousSymbol, {
        value: fs$close
      });
      return close;
    })(fs2.close);
    fs2.closeSync = (function(fs$closeSync) {
      function closeSync(fd) {
        fs$closeSync.apply(fs2, arguments);
        resetQueue();
      }
      Object.defineProperty(closeSync, previousSymbol, {
        value: fs$closeSync
      });
      return closeSync;
    })(fs2.closeSync);
    if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) {
      process.on("exit", function() {
        debug(fs2[gracefulQueue]);
        require$$5.equal(fs2[gracefulQueue].length, 0);
      });
    }
  }
  if (!commonjsGlobal[gracefulQueue]) {
    publishQueue(commonjsGlobal, fs2[gracefulQueue]);
  }
  gracefulFs = patch(clone(fs2));
  if (process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !fs2.__patched) {
    gracefulFs = patch(fs2);
    fs2.__patched = true;
  }
  function patch(fs22) {
    polyfills2(fs22);
    fs22.gracefulify = patch;
    fs22.createReadStream = createReadStream;
    fs22.createWriteStream = createWriteStream;
    var fs$readFile = fs22.readFile;
    fs22.readFile = readFile;
    function readFile(path2, options, cb) {
      if (typeof options === "function")
        cb = options, options = null;
      return go$readFile(path2, options, cb);
      function go$readFile(path22, options2, cb2, startTime) {
        return fs$readFile(path22, options2, function(err) {
          if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
            enqueue([go$readFile, [path22, options2, cb2], err, startTime || Date.now(), Date.now()]);
          else {
            if (typeof cb2 === "function")
              cb2.apply(this, arguments);
          }
        });
      }
    }
    var fs$writeFile = fs22.writeFile;
    fs22.writeFile = writeFile;
    function writeFile(path2, data, options, cb) {
      if (typeof options === "function")
        cb = options, options = null;
      return go$writeFile(path2, data, options, cb);
      function go$writeFile(path22, data2, options2, cb2, startTime) {
        return fs$writeFile(path22, data2, options2, function(err) {
          if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
            enqueue([go$writeFile, [path22, data2, options2, cb2], err, startTime || Date.now(), Date.now()]);
          else {
            if (typeof cb2 === "function")
              cb2.apply(this, arguments);
          }
        });
      }
    }
    var fs$appendFile = fs22.appendFile;
    if (fs$appendFile)
      fs22.appendFile = appendFile;
    function appendFile(path2, data, options, cb) {
      if (typeof options === "function")
        cb = options, options = null;
      return go$appendFile(path2, data, options, cb);
      function go$appendFile(path22, data2, options2, cb2, startTime) {
        return fs$appendFile(path22, data2, options2, function(err) {
          if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
            enqueue([go$appendFile, [path22, data2, options2, cb2], err, startTime || Date.now(), Date.now()]);
          else {
            if (typeof cb2 === "function")
              cb2.apply(this, arguments);
          }
        });
      }
    }
    var fs$copyFile = fs22.copyFile;
    if (fs$copyFile)
      fs22.copyFile = copyFile;
    function copyFile(src, dest, flags, cb) {
      if (typeof flags === "function") {
        cb = flags;
        flags = 0;
      }
      return go$copyFile(src, dest, flags, cb);
      function go$copyFile(src2, dest2, flags2, cb2, startTime) {
        return fs$copyFile(src2, dest2, flags2, function(err) {
          if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
            enqueue([go$copyFile, [src2, dest2, flags2, cb2], err, startTime || Date.now(), Date.now()]);
          else {
            if (typeof cb2 === "function")
              cb2.apply(this, arguments);
          }
        });
      }
    }
    var fs$readdir = fs22.readdir;
    fs22.readdir = readdir;
    var noReaddirOptionVersions = /^v[0-5]\./;
    function readdir(path2, options, cb) {
      if (typeof options === "function")
        cb = options, options = null;
      var go$readdir = noReaddirOptionVersions.test(process.version) ? function go$readdir2(path22, options2, cb2, startTime) {
        return fs$readdir(path22, fs$readdirCallback(
          path22,
          options2,
          cb2,
          startTime
        ));
      } : function go$readdir2(path22, options2, cb2, startTime) {
        return fs$readdir(path22, options2, fs$readdirCallback(
          path22,
          options2,
          cb2,
          startTime
        ));
      };
      return go$readdir(path2, options, cb);
      function fs$readdirCallback(path22, options2, cb2, startTime) {
        return function(err, files) {
          if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
            enqueue([
              go$readdir,
              [path22, options2, cb2],
              err,
              startTime || Date.now(),
              Date.now()
            ]);
          else {
            if (files && files.sort)
              files.sort();
            if (typeof cb2 === "function")
              cb2.call(this, err, files);
          }
        };
      }
    }
    if (process.version.substr(0, 4) === "v0.8") {
      var legStreams = legacy(fs22);
      ReadStream = legStreams.ReadStream;
      WriteStream = legStreams.WriteStream;
    }
    var fs$ReadStream = fs22.ReadStream;
    if (fs$ReadStream) {
      ReadStream.prototype = Object.create(fs$ReadStream.prototype);
      ReadStream.prototype.open = ReadStream$open;
    }
    var fs$WriteStream = fs22.WriteStream;
    if (fs$WriteStream) {
      WriteStream.prototype = Object.create(fs$WriteStream.prototype);
      WriteStream.prototype.open = WriteStream$open;
    }
    Object.defineProperty(fs22, "ReadStream", {
      get: function() {
        return ReadStream;
      },
      set: function(val) {
        ReadStream = val;
      },
      enumerable: true,
      configurable: true
    });
    Object.defineProperty(fs22, "WriteStream", {
      get: function() {
        return WriteStream;
      },
      set: function(val) {
        WriteStream = val;
      },
      enumerable: true,
      configurable: true
    });
    var FileReadStream = ReadStream;
    Object.defineProperty(fs22, "FileReadStream", {
      get: function() {
        return FileReadStream;
      },
      set: function(val) {
        FileReadStream = val;
      },
      enumerable: true,
      configurable: true
    });
    var FileWriteStream = WriteStream;
    Object.defineProperty(fs22, "FileWriteStream", {
      get: function() {
        return FileWriteStream;
      },
      set: function(val) {
        FileWriteStream = val;
      },
      enumerable: true,
      configurable: true
    });
    function ReadStream(path2, options) {
      if (this instanceof ReadStream)
        return fs$ReadStream.apply(this, arguments), this;
      else
        return ReadStream.apply(Object.create(ReadStream.prototype), arguments);
    }
    function ReadStream$open() {
      var that = this;
      open(that.path, that.flags, that.mode, function(err, fd) {
        if (err) {
          if (that.autoClose)
            that.destroy();
          that.emit("error", err);
        } else {
          that.fd = fd;
          that.emit("open", fd);
          that.read();
        }
      });
    }
    function WriteStream(path2, options) {
      if (this instanceof WriteStream)
        return fs$WriteStream.apply(this, arguments), this;
      else
        return WriteStream.apply(Object.create(WriteStream.prototype), arguments);
    }
    function WriteStream$open() {
      var that = this;
      open(that.path, that.flags, that.mode, function(err, fd) {
        if (err) {
          that.destroy();
          that.emit("error", err);
        } else {
          that.fd = fd;
          that.emit("open", fd);
        }
      });
    }
    function createReadStream(path2, options) {
      return new fs22.ReadStream(path2, options);
    }
    function createWriteStream(path2, options) {
      return new fs22.WriteStream(path2, options);
    }
    var fs$open = fs22.open;
    fs22.open = open;
    function open(path2, flags, mode, cb) {
      if (typeof mode === "function")
        cb = mode, mode = null;
      return go$open(path2, flags, mode, cb);
      function go$open(path22, flags2, mode2, cb2, startTime) {
        return fs$open(path22, flags2, mode2, function(err, fd) {
          if (err && (err.code === "EMFILE" || err.code === "ENFILE"))
            enqueue([go$open, [path22, flags2, mode2, cb2], err, startTime || Date.now(), Date.now()]);
          else {
            if (typeof cb2 === "function")
              cb2.apply(this, arguments);
          }
        });
      }
    }
    return fs22;
  }
  function enqueue(elem) {
    debug("ENQUEUE", elem[0].name, elem[1]);
    fs2[gracefulQueue].push(elem);
    retry();
  }
  var retryTimer;
  function resetQueue() {
    var now = Date.now();
    for (var i = 0; i < fs2[gracefulQueue].length; ++i) {
      if (fs2[gracefulQueue][i].length > 2) {
        fs2[gracefulQueue][i][3] = now;
        fs2[gracefulQueue][i][4] = now;
      }
    }
    retry();
  }
  function retry() {
    clearTimeout(retryTimer);
    retryTimer = void 0;
    if (fs2[gracefulQueue].length === 0)
      return;
    var elem = fs2[gracefulQueue].shift();
    var fn = elem[0];
    var args = elem[1];
    var err = elem[2];
    var startTime = elem[3];
    var lastTime = elem[4];
    if (startTime === void 0) {
      debug("RETRY", fn.name, args);
      fn.apply(null, args);
    } else if (Date.now() - startTime >= 6e4) {
      debug("TIMEOUT", fn.name, args);
      var cb = args.pop();
      if (typeof cb === "function")
        cb.call(null, err);
    } else {
      var sinceAttempt = Date.now() - lastTime;
      var sinceStart = Math.max(lastTime - startTime, 1);
      var desiredDelay = Math.min(sinceStart * 1.2, 100);
      if (sinceAttempt >= desiredDelay) {
        debug("RETRY", fn.name, args);
        fn.apply(null, args.concat([startTime]));
      } else {
        fs2[gracefulQueue].push(elem);
      }
    }
    if (retryTimer === void 0) {
      retryTimer = setTimeout(retry, 0);
    }
  }
  return gracefulFs;
}
var hasRequiredFs;
function requireFs() {
  if (hasRequiredFs) return fs$1;
  hasRequiredFs = 1;
  (function(exports) {
    const u = requireUniversalify().fromCallback;
    const fs2 = requireGracefulFs();
    const api = [
      "access",
      "appendFile",
      "chmod",
      "chown",
      "close",
      "copyFile",
      "fchmod",
      "fchown",
      "fdatasync",
      "fstat",
      "fsync",
      "ftruncate",
      "futimes",
      "lchown",
      "lchmod",
      "link",
      "lstat",
      "mkdir",
      "mkdtemp",
      "open",
      "readFile",
      "readdir",
      "readlink",
      "realpath",
      "rename",
      "rmdir",
      "stat",
      "symlink",
      "truncate",
      "unlink",
      "utimes",
      "writeFile"
    ].filter((key) => {
      return typeof fs2[key] === "function";
    });
    Object.keys(fs2).forEach((key) => {
      if (key === "promises") {
        return;
      }
      exports[key] = fs2[key];
    });
    api.forEach((method) => {
      exports[method] = u(fs2[method]);
    });
    exports.exists = function(filename, callback) {
      if (typeof callback === "function") {
        return fs2.exists(filename, callback);
      }
      return new Promise((resolve) => {
        return fs2.exists(filename, resolve);
      });
    };
    exports.read = function(fd, buffer2, offset, length, position, callback) {
      if (typeof callback === "function") {
        return fs2.read(fd, buffer2, offset, length, position, callback);
      }
      return new Promise((resolve, reject) => {
        fs2.read(fd, buffer2, offset, length, position, (err, bytesRead, buffer3) => {
          if (err) return reject(err);
          resolve({ bytesRead, buffer: buffer3 });
        });
      });
    };
    exports.write = function(fd, buffer2, ...args) {
      if (typeof args[args.length - 1] === "function") {
        return fs2.write(fd, buffer2, ...args);
      }
      return new Promise((resolve, reject) => {
        fs2.write(fd, buffer2, ...args, (err, bytesWritten, buffer3) => {
          if (err) return reject(err);
          resolve({ bytesWritten, buffer: buffer3 });
        });
      });
    };
    if (typeof fs2.realpath.native === "function") {
      exports.realpath.native = u(fs2.realpath.native);
    }
  })(fs$1);
  return fs$1;
}
var win32;
var hasRequiredWin32;
function requireWin32() {
  if (hasRequiredWin32) return win32;
  hasRequiredWin32 = 1;
  const path2 = path__default;
  function getRootPath(p) {
    p = path2.normalize(path2.resolve(p)).split(path2.sep);
    if (p.length > 0) return p[0];
    return null;
  }
  const INVALID_PATH_CHARS = /[<>:"|?*]/;
  function invalidWin32Path(p) {
    const rp = getRootPath(p);
    p = p.replace(rp, "");
    return INVALID_PATH_CHARS.test(p);
  }
  win32 = {
    getRootPath,
    invalidWin32Path
  };
  return win32;
}
var mkdirs_1$1;
var hasRequiredMkdirs$1;
function requireMkdirs$1() {
  if (hasRequiredMkdirs$1) return mkdirs_1$1;
  hasRequiredMkdirs$1 = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const invalidWin32Path = requireWin32().invalidWin32Path;
  const o777 = parseInt("0777", 8);
  function mkdirs(p, opts, callback, made) {
    if (typeof opts === "function") {
      callback = opts;
      opts = {};
    } else if (!opts || typeof opts !== "object") {
      opts = { mode: opts };
    }
    if (process.platform === "win32" && invalidWin32Path(p)) {
      const errInval = new Error(p + " contains invalid WIN32 path characters.");
      errInval.code = "EINVAL";
      return callback(errInval);
    }
    let mode = opts.mode;
    const xfs = opts.fs || fs2;
    if (mode === void 0) {
      mode = o777 & ~process.umask();
    }
    if (!made) made = null;
    callback = callback || function() {
    };
    p = path2.resolve(p);
    xfs.mkdir(p, mode, (er) => {
      if (!er) {
        made = made || p;
        return callback(null, made);
      }
      switch (er.code) {
        case "ENOENT":
          if (path2.dirname(p) === p) return callback(er);
          mkdirs(path2.dirname(p), opts, (er2, made2) => {
            if (er2) callback(er2, made2);
            else mkdirs(p, opts, callback, made2);
          });
          break;
        // In the case of any other error, just see if there's a dir
        // there already.  If so, then hooray!  If not, then something
        // is borked.
        default:
          xfs.stat(p, (er2, stat2) => {
            if (er2 || !stat2.isDirectory()) callback(er, made);
            else callback(null, made);
          });
          break;
      }
    });
  }
  mkdirs_1$1 = mkdirs;
  return mkdirs_1$1;
}
var mkdirsSync_1;
var hasRequiredMkdirsSync;
function requireMkdirsSync() {
  if (hasRequiredMkdirsSync) return mkdirsSync_1;
  hasRequiredMkdirsSync = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const invalidWin32Path = requireWin32().invalidWin32Path;
  const o777 = parseInt("0777", 8);
  function mkdirsSync(p, opts, made) {
    if (!opts || typeof opts !== "object") {
      opts = { mode: opts };
    }
    let mode = opts.mode;
    const xfs = opts.fs || fs2;
    if (process.platform === "win32" && invalidWin32Path(p)) {
      const errInval = new Error(p + " contains invalid WIN32 path characters.");
      errInval.code = "EINVAL";
      throw errInval;
    }
    if (mode === void 0) {
      mode = o777 & ~process.umask();
    }
    if (!made) made = null;
    p = path2.resolve(p);
    try {
      xfs.mkdirSync(p, mode);
      made = made || p;
    } catch (err0) {
      if (err0.code === "ENOENT") {
        if (path2.dirname(p) === p) throw err0;
        made = mkdirsSync(path2.dirname(p), opts, made);
        mkdirsSync(p, opts, made);
      } else {
        let stat2;
        try {
          stat2 = xfs.statSync(p);
        } catch (err1) {
          throw err0;
        }
        if (!stat2.isDirectory()) throw err0;
      }
    }
    return made;
  }
  mkdirsSync_1 = mkdirsSync;
  return mkdirsSync_1;
}
var mkdirs_1;
var hasRequiredMkdirs;
function requireMkdirs() {
  if (hasRequiredMkdirs) return mkdirs_1;
  hasRequiredMkdirs = 1;
  const u = requireUniversalify().fromCallback;
  const mkdirs = u(requireMkdirs$1());
  const mkdirsSync = requireMkdirsSync();
  mkdirs_1 = {
    mkdirs,
    mkdirsSync,
    // alias
    mkdirp: mkdirs,
    mkdirpSync: mkdirsSync,
    ensureDir: mkdirs,
    ensureDirSync: mkdirsSync
  };
  return mkdirs_1;
}
var utimes;
var hasRequiredUtimes;
function requireUtimes() {
  if (hasRequiredUtimes) return utimes;
  hasRequiredUtimes = 1;
  const fs2 = requireGracefulFs();
  const os2 = os__default;
  const path2 = path__default;
  function hasMillisResSync() {
    let tmpfile = path2.join("millis-test-sync" + Date.now().toString() + Math.random().toString().slice(2));
    tmpfile = path2.join(os2.tmpdir(), tmpfile);
    const d = /* @__PURE__ */ new Date(1435410243862);
    fs2.writeFileSync(tmpfile, "https://github.com/jprichardson/node-fs-extra/pull/141");
    const fd = fs2.openSync(tmpfile, "r+");
    fs2.futimesSync(fd, d, d);
    fs2.closeSync(fd);
    return fs2.statSync(tmpfile).mtime > 1435410243e3;
  }
  function hasMillisRes(callback) {
    let tmpfile = path2.join("millis-test" + Date.now().toString() + Math.random().toString().slice(2));
    tmpfile = path2.join(os2.tmpdir(), tmpfile);
    const d = /* @__PURE__ */ new Date(1435410243862);
    fs2.writeFile(tmpfile, "https://github.com/jprichardson/node-fs-extra/pull/141", (err) => {
      if (err) return callback(err);
      fs2.open(tmpfile, "r+", (err2, fd) => {
        if (err2) return callback(err2);
        fs2.futimes(fd, d, d, (err3) => {
          if (err3) return callback(err3);
          fs2.close(fd, (err4) => {
            if (err4) return callback(err4);
            fs2.stat(tmpfile, (err5, stats) => {
              if (err5) return callback(err5);
              callback(null, stats.mtime > 1435410243e3);
            });
          });
        });
      });
    });
  }
  function timeRemoveMillis(timestamp) {
    if (typeof timestamp === "number") {
      return Math.floor(timestamp / 1e3) * 1e3;
    } else if (timestamp instanceof Date) {
      return new Date(Math.floor(timestamp.getTime() / 1e3) * 1e3);
    } else {
      throw new Error("fs-extra: timeRemoveMillis() unknown parameter type");
    }
  }
  function utimesMillis(path3, atime, mtime, callback) {
    fs2.open(path3, "r+", (err, fd) => {
      if (err) return callback(err);
      fs2.futimes(fd, atime, mtime, (futimesErr) => {
        fs2.close(fd, (closeErr) => {
          if (callback) callback(futimesErr || closeErr);
        });
      });
    });
  }
  function utimesMillisSync(path3, atime, mtime) {
    const fd = fs2.openSync(path3, "r+");
    fs2.futimesSync(fd, atime, mtime);
    return fs2.closeSync(fd);
  }
  utimes = {
    hasMillisRes,
    hasMillisResSync,
    timeRemoveMillis,
    utimesMillis,
    utimesMillisSync
  };
  return utimes;
}
var stat;
var hasRequiredStat;
function requireStat() {
  if (hasRequiredStat) return stat;
  hasRequiredStat = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const NODE_VERSION_MAJOR_WITH_BIGINT = 10;
  const NODE_VERSION_MINOR_WITH_BIGINT = 5;
  const NODE_VERSION_PATCH_WITH_BIGINT = 0;
  const nodeVersion = process.versions.node.split(".");
  const nodeVersionMajor = Number.parseInt(nodeVersion[0], 10);
  const nodeVersionMinor = Number.parseInt(nodeVersion[1], 10);
  const nodeVersionPatch = Number.parseInt(nodeVersion[2], 10);
  function nodeSupportsBigInt() {
    if (nodeVersionMajor > NODE_VERSION_MAJOR_WITH_BIGINT) {
      return true;
    } else if (nodeVersionMajor === NODE_VERSION_MAJOR_WITH_BIGINT) {
      if (nodeVersionMinor > NODE_VERSION_MINOR_WITH_BIGINT) {
        return true;
      } else if (nodeVersionMinor === NODE_VERSION_MINOR_WITH_BIGINT) {
        if (nodeVersionPatch >= NODE_VERSION_PATCH_WITH_BIGINT) {
          return true;
        }
      }
    }
    return false;
  }
  function getStats(src, dest, cb) {
    if (nodeSupportsBigInt()) {
      fs2.stat(src, { bigint: true }, (err, srcStat) => {
        if (err) return cb(err);
        fs2.stat(dest, { bigint: true }, (err2, destStat) => {
          if (err2) {
            if (err2.code === "ENOENT") return cb(null, { srcStat, destStat: null });
            return cb(err2);
          }
          return cb(null, { srcStat, destStat });
        });
      });
    } else {
      fs2.stat(src, (err, srcStat) => {
        if (err) return cb(err);
        fs2.stat(dest, (err2, destStat) => {
          if (err2) {
            if (err2.code === "ENOENT") return cb(null, { srcStat, destStat: null });
            return cb(err2);
          }
          return cb(null, { srcStat, destStat });
        });
      });
    }
  }
  function getStatsSync(src, dest) {
    let srcStat, destStat;
    if (nodeSupportsBigInt()) {
      srcStat = fs2.statSync(src, { bigint: true });
    } else {
      srcStat = fs2.statSync(src);
    }
    try {
      if (nodeSupportsBigInt()) {
        destStat = fs2.statSync(dest, { bigint: true });
      } else {
        destStat = fs2.statSync(dest);
      }
    } catch (err) {
      if (err.code === "ENOENT") return { srcStat, destStat: null };
      throw err;
    }
    return { srcStat, destStat };
  }
  function checkPaths(src, dest, funcName, cb) {
    getStats(src, dest, (err, stats) => {
      if (err) return cb(err);
      const { srcStat, destStat } = stats;
      if (destStat && destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
        return cb(new Error("Source and destination must not be the same."));
      }
      if (srcStat.isDirectory() && isSrcSubdir(src, dest)) {
        return cb(new Error(errMsg(src, dest, funcName)));
      }
      return cb(null, { srcStat, destStat });
    });
  }
  function checkPathsSync(src, dest, funcName) {
    const { srcStat, destStat } = getStatsSync(src, dest);
    if (destStat && destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
      throw new Error("Source and destination must not be the same.");
    }
    if (srcStat.isDirectory() && isSrcSubdir(src, dest)) {
      throw new Error(errMsg(src, dest, funcName));
    }
    return { srcStat, destStat };
  }
  function checkParentPaths(src, srcStat, dest, funcName, cb) {
    const srcParent = path2.resolve(path2.dirname(src));
    const destParent = path2.resolve(path2.dirname(dest));
    if (destParent === srcParent || destParent === path2.parse(destParent).root) return cb();
    if (nodeSupportsBigInt()) {
      fs2.stat(destParent, { bigint: true }, (err, destStat) => {
        if (err) {
          if (err.code === "ENOENT") return cb();
          return cb(err);
        }
        if (destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
          return cb(new Error(errMsg(src, dest, funcName)));
        }
        return checkParentPaths(src, srcStat, destParent, funcName, cb);
      });
    } else {
      fs2.stat(destParent, (err, destStat) => {
        if (err) {
          if (err.code === "ENOENT") return cb();
          return cb(err);
        }
        if (destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
          return cb(new Error(errMsg(src, dest, funcName)));
        }
        return checkParentPaths(src, srcStat, destParent, funcName, cb);
      });
    }
  }
  function checkParentPathsSync(src, srcStat, dest, funcName) {
    const srcParent = path2.resolve(path2.dirname(src));
    const destParent = path2.resolve(path2.dirname(dest));
    if (destParent === srcParent || destParent === path2.parse(destParent).root) return;
    let destStat;
    try {
      if (nodeSupportsBigInt()) {
        destStat = fs2.statSync(destParent, { bigint: true });
      } else {
        destStat = fs2.statSync(destParent);
      }
    } catch (err) {
      if (err.code === "ENOENT") return;
      throw err;
    }
    if (destStat.ino && destStat.dev && destStat.ino === srcStat.ino && destStat.dev === srcStat.dev) {
      throw new Error(errMsg(src, dest, funcName));
    }
    return checkParentPathsSync(src, srcStat, destParent, funcName);
  }
  function isSrcSubdir(src, dest) {
    const srcArr = path2.resolve(src).split(path2.sep).filter((i) => i);
    const destArr = path2.resolve(dest).split(path2.sep).filter((i) => i);
    return srcArr.reduce((acc, cur, i) => acc && destArr[i] === cur, true);
  }
  function errMsg(src, dest, funcName) {
    return `Cannot ${funcName} '${src}' to a subdirectory of itself, '${dest}'.`;
  }
  stat = {
    checkPaths,
    checkPathsSync,
    checkParentPaths,
    checkParentPathsSync,
    isSrcSubdir
  };
  return stat;
}
var buffer;
var hasRequiredBuffer;
function requireBuffer() {
  if (hasRequiredBuffer) return buffer;
  hasRequiredBuffer = 1;
  buffer = function(size) {
    if (typeof Buffer.allocUnsafe === "function") {
      try {
        return Buffer.allocUnsafe(size);
      } catch (e) {
        return new Buffer(size);
      }
    }
    return new Buffer(size);
  };
  return buffer;
}
var copySync_1;
var hasRequiredCopySync$1;
function requireCopySync$1() {
  if (hasRequiredCopySync$1) return copySync_1;
  hasRequiredCopySync$1 = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const mkdirpSync = requireMkdirs().mkdirsSync;
  const utimesSync = requireUtimes().utimesMillisSync;
  const stat2 = requireStat();
  function copySync2(src, dest, opts) {
    if (typeof opts === "function") {
      opts = { filter: opts };
    }
    opts = opts || {};
    opts.clobber = "clobber" in opts ? !!opts.clobber : true;
    opts.overwrite = "overwrite" in opts ? !!opts.overwrite : opts.clobber;
    if (opts.preserveTimestamps && process.arch === "ia32") {
      console.warn(`fs-extra: Using the preserveTimestamps option in 32-bit node is not recommended;

    see https://github.com/jprichardson/node-fs-extra/issues/269`);
    }
    const { srcStat, destStat } = stat2.checkPathsSync(src, dest, "copy");
    stat2.checkParentPathsSync(src, srcStat, dest, "copy");
    return handleFilterAndCopy(destStat, src, dest, opts);
  }
  function handleFilterAndCopy(destStat, src, dest, opts) {
    if (opts.filter && !opts.filter(src, dest)) return;
    const destParent = path2.dirname(dest);
    if (!fs2.existsSync(destParent)) mkdirpSync(destParent);
    return startCopy(destStat, src, dest, opts);
  }
  function startCopy(destStat, src, dest, opts) {
    if (opts.filter && !opts.filter(src, dest)) return;
    return getStats(destStat, src, dest, opts);
  }
  function getStats(destStat, src, dest, opts) {
    const statSync = opts.dereference ? fs2.statSync : fs2.lstatSync;
    const srcStat = statSync(src);
    if (srcStat.isDirectory()) return onDir(srcStat, destStat, src, dest, opts);
    else if (srcStat.isFile() || srcStat.isCharacterDevice() || srcStat.isBlockDevice()) return onFile(srcStat, destStat, src, dest, opts);
    else if (srcStat.isSymbolicLink()) return onLink(destStat, src, dest, opts);
  }
  function onFile(srcStat, destStat, src, dest, opts) {
    if (!destStat) return copyFile(srcStat, src, dest, opts);
    return mayCopyFile(srcStat, src, dest, opts);
  }
  function mayCopyFile(srcStat, src, dest, opts) {
    if (opts.overwrite) {
      fs2.unlinkSync(dest);
      return copyFile(srcStat, src, dest, opts);
    } else if (opts.errorOnExist) {
      throw new Error(`'${dest}' already exists`);
    }
  }
  function copyFile(srcStat, src, dest, opts) {
    if (typeof fs2.copyFileSync === "function") {
      fs2.copyFileSync(src, dest);
      fs2.chmodSync(dest, srcStat.mode);
      if (opts.preserveTimestamps) {
        return utimesSync(dest, srcStat.atime, srcStat.mtime);
      }
      return;
    }
    return copyFileFallback(srcStat, src, dest, opts);
  }
  function copyFileFallback(srcStat, src, dest, opts) {
    const BUF_LENGTH = 64 * 1024;
    const _buff = requireBuffer()(BUF_LENGTH);
    const fdr = fs2.openSync(src, "r");
    const fdw = fs2.openSync(dest, "w", srcStat.mode);
    let pos = 0;
    while (pos < srcStat.size) {
      const bytesRead = fs2.readSync(fdr, _buff, 0, BUF_LENGTH, pos);
      fs2.writeSync(fdw, _buff, 0, bytesRead);
      pos += bytesRead;
    }
    if (opts.preserveTimestamps) fs2.futimesSync(fdw, srcStat.atime, srcStat.mtime);
    fs2.closeSync(fdr);
    fs2.closeSync(fdw);
  }
  function onDir(srcStat, destStat, src, dest, opts) {
    if (!destStat) return mkDirAndCopy(srcStat, src, dest, opts);
    if (destStat && !destStat.isDirectory()) {
      throw new Error(`Cannot overwrite non-directory '${dest}' with directory '${src}'.`);
    }
    return copyDir(src, dest, opts);
  }
  function mkDirAndCopy(srcStat, src, dest, opts) {
    fs2.mkdirSync(dest);
    copyDir(src, dest, opts);
    return fs2.chmodSync(dest, srcStat.mode);
  }
  function copyDir(src, dest, opts) {
    fs2.readdirSync(src).forEach((item) => copyDirItem(item, src, dest, opts));
  }
  function copyDirItem(item, src, dest, opts) {
    const srcItem = path2.join(src, item);
    const destItem = path2.join(dest, item);
    const { destStat } = stat2.checkPathsSync(srcItem, destItem, "copy");
    return startCopy(destStat, srcItem, destItem, opts);
  }
  function onLink(destStat, src, dest, opts) {
    let resolvedSrc = fs2.readlinkSync(src);
    if (opts.dereference) {
      resolvedSrc = path2.resolve(process.cwd(), resolvedSrc);
    }
    if (!destStat) {
      return fs2.symlinkSync(resolvedSrc, dest);
    } else {
      let resolvedDest;
      try {
        resolvedDest = fs2.readlinkSync(dest);
      } catch (err) {
        if (err.code === "EINVAL" || err.code === "UNKNOWN") return fs2.symlinkSync(resolvedSrc, dest);
        throw err;
      }
      if (opts.dereference) {
        resolvedDest = path2.resolve(process.cwd(), resolvedDest);
      }
      if (stat2.isSrcSubdir(resolvedSrc, resolvedDest)) {
        throw new Error(`Cannot copy '${resolvedSrc}' to a subdirectory of itself, '${resolvedDest}'.`);
      }
      if (fs2.statSync(dest).isDirectory() && stat2.isSrcSubdir(resolvedDest, resolvedSrc)) {
        throw new Error(`Cannot overwrite '${resolvedDest}' with '${resolvedSrc}'.`);
      }
      return copyLink(resolvedSrc, dest);
    }
  }
  function copyLink(resolvedSrc, dest) {
    fs2.unlinkSync(dest);
    return fs2.symlinkSync(resolvedSrc, dest);
  }
  copySync_1 = copySync2;
  return copySync_1;
}
var copySync;
var hasRequiredCopySync;
function requireCopySync() {
  if (hasRequiredCopySync) return copySync;
  hasRequiredCopySync = 1;
  copySync = {
    copySync: requireCopySync$1()
  };
  return copySync;
}
var pathExists_1;
var hasRequiredPathExists;
function requirePathExists() {
  if (hasRequiredPathExists) return pathExists_1;
  hasRequiredPathExists = 1;
  const u = requireUniversalify().fromPromise;
  const fs2 = requireFs();
  function pathExists(path2) {
    return fs2.access(path2).then(() => true).catch(() => false);
  }
  pathExists_1 = {
    pathExists: u(pathExists),
    pathExistsSync: fs2.existsSync
  };
  return pathExists_1;
}
var copy_1;
var hasRequiredCopy$1;
function requireCopy$1() {
  if (hasRequiredCopy$1) return copy_1;
  hasRequiredCopy$1 = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const mkdirp = requireMkdirs().mkdirs;
  const pathExists = requirePathExists().pathExists;
  const utimes2 = requireUtimes().utimesMillis;
  const stat2 = requireStat();
  function copy2(src, dest, opts, cb) {
    if (typeof opts === "function" && !cb) {
      cb = opts;
      opts = {};
    } else if (typeof opts === "function") {
      opts = { filter: opts };
    }
    cb = cb || function() {
    };
    opts = opts || {};
    opts.clobber = "clobber" in opts ? !!opts.clobber : true;
    opts.overwrite = "overwrite" in opts ? !!opts.overwrite : opts.clobber;
    if (opts.preserveTimestamps && process.arch === "ia32") {
      console.warn(`fs-extra: Using the preserveTimestamps option in 32-bit node is not recommended;

    see https://github.com/jprichardson/node-fs-extra/issues/269`);
    }
    stat2.checkPaths(src, dest, "copy", (err, stats) => {
      if (err) return cb(err);
      const { srcStat, destStat } = stats;
      stat2.checkParentPaths(src, srcStat, dest, "copy", (err2) => {
        if (err2) return cb(err2);
        if (opts.filter) return handleFilter(checkParentDir, destStat, src, dest, opts, cb);
        return checkParentDir(destStat, src, dest, opts, cb);
      });
    });
  }
  function checkParentDir(destStat, src, dest, opts, cb) {
    const destParent = path2.dirname(dest);
    pathExists(destParent, (err, dirExists) => {
      if (err) return cb(err);
      if (dirExists) return startCopy(destStat, src, dest, opts, cb);
      mkdirp(destParent, (err2) => {
        if (err2) return cb(err2);
        return startCopy(destStat, src, dest, opts, cb);
      });
    });
  }
  function handleFilter(onInclude, destStat, src, dest, opts, cb) {
    Promise.resolve(opts.filter(src, dest)).then((include) => {
      if (include) return onInclude(destStat, src, dest, opts, cb);
      return cb();
    }, (error) => cb(error));
  }
  function startCopy(destStat, src, dest, opts, cb) {
    if (opts.filter) return handleFilter(getStats, destStat, src, dest, opts, cb);
    return getStats(destStat, src, dest, opts, cb);
  }
  function getStats(destStat, src, dest, opts, cb) {
    const stat3 = opts.dereference ? fs2.stat : fs2.lstat;
    stat3(src, (err, srcStat) => {
      if (err) return cb(err);
      if (srcStat.isDirectory()) return onDir(srcStat, destStat, src, dest, opts, cb);
      else if (srcStat.isFile() || srcStat.isCharacterDevice() || srcStat.isBlockDevice()) return onFile(srcStat, destStat, src, dest, opts, cb);
      else if (srcStat.isSymbolicLink()) return onLink(destStat, src, dest, opts, cb);
    });
  }
  function onFile(srcStat, destStat, src, dest, opts, cb) {
    if (!destStat) return copyFile(srcStat, src, dest, opts, cb);
    return mayCopyFile(srcStat, src, dest, opts, cb);
  }
  function mayCopyFile(srcStat, src, dest, opts, cb) {
    if (opts.overwrite) {
      fs2.unlink(dest, (err) => {
        if (err) return cb(err);
        return copyFile(srcStat, src, dest, opts, cb);
      });
    } else if (opts.errorOnExist) {
      return cb(new Error(`'${dest}' already exists`));
    } else return cb();
  }
  function copyFile(srcStat, src, dest, opts, cb) {
    if (typeof fs2.copyFile === "function") {
      return fs2.copyFile(src, dest, (err) => {
        if (err) return cb(err);
        return setDestModeAndTimestamps(srcStat, dest, opts, cb);
      });
    }
    return copyFileFallback(srcStat, src, dest, opts, cb);
  }
  function copyFileFallback(srcStat, src, dest, opts, cb) {
    const rs = fs2.createReadStream(src);
    rs.on("error", (err) => cb(err)).once("open", () => {
      const ws = fs2.createWriteStream(dest, { mode: srcStat.mode });
      ws.on("error", (err) => cb(err)).on("open", () => rs.pipe(ws)).once("close", () => setDestModeAndTimestamps(srcStat, dest, opts, cb));
    });
  }
  function setDestModeAndTimestamps(srcStat, dest, opts, cb) {
    fs2.chmod(dest, srcStat.mode, (err) => {
      if (err) return cb(err);
      if (opts.preserveTimestamps) {
        return utimes2(dest, srcStat.atime, srcStat.mtime, cb);
      }
      return cb();
    });
  }
  function onDir(srcStat, destStat, src, dest, opts, cb) {
    if (!destStat) return mkDirAndCopy(srcStat, src, dest, opts, cb);
    if (destStat && !destStat.isDirectory()) {
      return cb(new Error(`Cannot overwrite non-directory '${dest}' with directory '${src}'.`));
    }
    return copyDir(src, dest, opts, cb);
  }
  function mkDirAndCopy(srcStat, src, dest, opts, cb) {
    fs2.mkdir(dest, (err) => {
      if (err) return cb(err);
      copyDir(src, dest, opts, (err2) => {
        if (err2) return cb(err2);
        return fs2.chmod(dest, srcStat.mode, cb);
      });
    });
  }
  function copyDir(src, dest, opts, cb) {
    fs2.readdir(src, (err, items) => {
      if (err) return cb(err);
      return copyDirItems(items, src, dest, opts, cb);
    });
  }
  function copyDirItems(items, src, dest, opts, cb) {
    const item = items.pop();
    if (!item) return cb();
    return copyDirItem(items, item, src, dest, opts, cb);
  }
  function copyDirItem(items, item, src, dest, opts, cb) {
    const srcItem = path2.join(src, item);
    const destItem = path2.join(dest, item);
    stat2.checkPaths(srcItem, destItem, "copy", (err, stats) => {
      if (err) return cb(err);
      const { destStat } = stats;
      startCopy(destStat, srcItem, destItem, opts, (err2) => {
        if (err2) return cb(err2);
        return copyDirItems(items, src, dest, opts, cb);
      });
    });
  }
  function onLink(destStat, src, dest, opts, cb) {
    fs2.readlink(src, (err, resolvedSrc) => {
      if (err) return cb(err);
      if (opts.dereference) {
        resolvedSrc = path2.resolve(process.cwd(), resolvedSrc);
      }
      if (!destStat) {
        return fs2.symlink(resolvedSrc, dest, cb);
      } else {
        fs2.readlink(dest, (err2, resolvedDest) => {
          if (err2) {
            if (err2.code === "EINVAL" || err2.code === "UNKNOWN") return fs2.symlink(resolvedSrc, dest, cb);
            return cb(err2);
          }
          if (opts.dereference) {
            resolvedDest = path2.resolve(process.cwd(), resolvedDest);
          }
          if (stat2.isSrcSubdir(resolvedSrc, resolvedDest)) {
            return cb(new Error(`Cannot copy '${resolvedSrc}' to a subdirectory of itself, '${resolvedDest}'.`));
          }
          if (destStat.isDirectory() && stat2.isSrcSubdir(resolvedDest, resolvedSrc)) {
            return cb(new Error(`Cannot overwrite '${resolvedDest}' with '${resolvedSrc}'.`));
          }
          return copyLink(resolvedSrc, dest, cb);
        });
      }
    });
  }
  function copyLink(resolvedSrc, dest, cb) {
    fs2.unlink(dest, (err) => {
      if (err) return cb(err);
      return fs2.symlink(resolvedSrc, dest, cb);
    });
  }
  copy_1 = copy2;
  return copy_1;
}
var copy;
var hasRequiredCopy;
function requireCopy() {
  if (hasRequiredCopy) return copy;
  hasRequiredCopy = 1;
  const u = requireUniversalify().fromCallback;
  copy = {
    copy: u(requireCopy$1())
  };
  return copy;
}
var rimraf_1;
var hasRequiredRimraf;
function requireRimraf() {
  if (hasRequiredRimraf) return rimraf_1;
  hasRequiredRimraf = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const assert = require$$5;
  const isWindows = process.platform === "win32";
  function defaults(options) {
    const methods = [
      "unlink",
      "chmod",
      "stat",
      "lstat",
      "rmdir",
      "readdir"
    ];
    methods.forEach((m) => {
      options[m] = options[m] || fs2[m];
      m = m + "Sync";
      options[m] = options[m] || fs2[m];
    });
    options.maxBusyTries = options.maxBusyTries || 3;
  }
  function rimraf(p, options, cb) {
    let busyTries = 0;
    if (typeof options === "function") {
      cb = options;
      options = {};
    }
    assert(p, "rimraf: missing path");
    assert.strictEqual(typeof p, "string", "rimraf: path should be a string");
    assert.strictEqual(typeof cb, "function", "rimraf: callback function required");
    assert(options, "rimraf: invalid options argument provided");
    assert.strictEqual(typeof options, "object", "rimraf: options should be object");
    defaults(options);
    rimraf_(p, options, function CB(er) {
      if (er) {
        if ((er.code === "EBUSY" || er.code === "ENOTEMPTY" || er.code === "EPERM") && busyTries < options.maxBusyTries) {
          busyTries++;
          const time = busyTries * 100;
          return setTimeout(() => rimraf_(p, options, CB), time);
        }
        if (er.code === "ENOENT") er = null;
      }
      cb(er);
    });
  }
  function rimraf_(p, options, cb) {
    assert(p);
    assert(options);
    assert(typeof cb === "function");
    options.lstat(p, (er, st) => {
      if (er && er.code === "ENOENT") {
        return cb(null);
      }
      if (er && er.code === "EPERM" && isWindows) {
        return fixWinEPERM(p, options, er, cb);
      }
      if (st && st.isDirectory()) {
        return rmdir(p, options, er, cb);
      }
      options.unlink(p, (er2) => {
        if (er2) {
          if (er2.code === "ENOENT") {
            return cb(null);
          }
          if (er2.code === "EPERM") {
            return isWindows ? fixWinEPERM(p, options, er2, cb) : rmdir(p, options, er2, cb);
          }
          if (er2.code === "EISDIR") {
            return rmdir(p, options, er2, cb);
          }
        }
        return cb(er2);
      });
    });
  }
  function fixWinEPERM(p, options, er, cb) {
    assert(p);
    assert(options);
    assert(typeof cb === "function");
    if (er) {
      assert(er instanceof Error);
    }
    options.chmod(p, 438, (er2) => {
      if (er2) {
        cb(er2.code === "ENOENT" ? null : er);
      } else {
        options.stat(p, (er3, stats) => {
          if (er3) {
            cb(er3.code === "ENOENT" ? null : er);
          } else if (stats.isDirectory()) {
            rmdir(p, options, er, cb);
          } else {
            options.unlink(p, cb);
          }
        });
      }
    });
  }
  function fixWinEPERMSync(p, options, er) {
    let stats;
    assert(p);
    assert(options);
    if (er) {
      assert(er instanceof Error);
    }
    try {
      options.chmodSync(p, 438);
    } catch (er2) {
      if (er2.code === "ENOENT") {
        return;
      } else {
        throw er;
      }
    }
    try {
      stats = options.statSync(p);
    } catch (er3) {
      if (er3.code === "ENOENT") {
        return;
      } else {
        throw er;
      }
    }
    if (stats.isDirectory()) {
      rmdirSync(p, options, er);
    } else {
      options.unlinkSync(p);
    }
  }
  function rmdir(p, options, originalEr, cb) {
    assert(p);
    assert(options);
    if (originalEr) {
      assert(originalEr instanceof Error);
    }
    assert(typeof cb === "function");
    options.rmdir(p, (er) => {
      if (er && (er.code === "ENOTEMPTY" || er.code === "EEXIST" || er.code === "EPERM")) {
        rmkids(p, options, cb);
      } else if (er && er.code === "ENOTDIR") {
        cb(originalEr);
      } else {
        cb(er);
      }
    });
  }
  function rmkids(p, options, cb) {
    assert(p);
    assert(options);
    assert(typeof cb === "function");
    options.readdir(p, (er, files) => {
      if (er) return cb(er);
      let n = files.length;
      let errState;
      if (n === 0) return options.rmdir(p, cb);
      files.forEach((f) => {
        rimraf(path2.join(p, f), options, (er2) => {
          if (errState) {
            return;
          }
          if (er2) return cb(errState = er2);
          if (--n === 0) {
            options.rmdir(p, cb);
          }
        });
      });
    });
  }
  function rimrafSync(p, options) {
    let st;
    options = options || {};
    defaults(options);
    assert(p, "rimraf: missing path");
    assert.strictEqual(typeof p, "string", "rimraf: path should be a string");
    assert(options, "rimraf: missing options");
    assert.strictEqual(typeof options, "object", "rimraf: options should be object");
    try {
      st = options.lstatSync(p);
    } catch (er) {
      if (er.code === "ENOENT") {
        return;
      }
      if (er.code === "EPERM" && isWindows) {
        fixWinEPERMSync(p, options, er);
      }
    }
    try {
      if (st && st.isDirectory()) {
        rmdirSync(p, options, null);
      } else {
        options.unlinkSync(p);
      }
    } catch (er) {
      if (er.code === "ENOENT") {
        return;
      } else if (er.code === "EPERM") {
        return isWindows ? fixWinEPERMSync(p, options, er) : rmdirSync(p, options, er);
      } else if (er.code !== "EISDIR") {
        throw er;
      }
      rmdirSync(p, options, er);
    }
  }
  function rmdirSync(p, options, originalEr) {
    assert(p);
    assert(options);
    if (originalEr) {
      assert(originalEr instanceof Error);
    }
    try {
      options.rmdirSync(p);
    } catch (er) {
      if (er.code === "ENOTDIR") {
        throw originalEr;
      } else if (er.code === "ENOTEMPTY" || er.code === "EEXIST" || er.code === "EPERM") {
        rmkidsSync(p, options);
      } else if (er.code !== "ENOENT") {
        throw er;
      }
    }
  }
  function rmkidsSync(p, options) {
    assert(p);
    assert(options);
    options.readdirSync(p).forEach((f) => rimrafSync(path2.join(p, f), options));
    if (isWindows) {
      const startTime = Date.now();
      do {
        try {
          const ret = options.rmdirSync(p, options);
          return ret;
        } catch (er) {
        }
      } while (Date.now() - startTime < 500);
    } else {
      const ret = options.rmdirSync(p, options);
      return ret;
    }
  }
  rimraf_1 = rimraf;
  rimraf.sync = rimrafSync;
  return rimraf_1;
}
var remove;
var hasRequiredRemove;
function requireRemove() {
  if (hasRequiredRemove) return remove;
  hasRequiredRemove = 1;
  const u = requireUniversalify().fromCallback;
  const rimraf = requireRimraf();
  remove = {
    remove: u(rimraf),
    removeSync: rimraf.sync
  };
  return remove;
}
var empty;
var hasRequiredEmpty;
function requireEmpty() {
  if (hasRequiredEmpty) return empty;
  hasRequiredEmpty = 1;
  const u = requireUniversalify().fromCallback;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const mkdir = requireMkdirs();
  const remove2 = requireRemove();
  const emptyDir = u(function emptyDir2(dir, callback) {
    callback = callback || function() {
    };
    fs2.readdir(dir, (err, items) => {
      if (err) return mkdir.mkdirs(dir, callback);
      items = items.map((item) => path2.join(dir, item));
      deleteItem();
      function deleteItem() {
        const item = items.pop();
        if (!item) return callback();
        remove2.remove(item, (err2) => {
          if (err2) return callback(err2);
          deleteItem();
        });
      }
    });
  });
  function emptyDirSync(dir) {
    let items;
    try {
      items = fs2.readdirSync(dir);
    } catch (err) {
      return mkdir.mkdirsSync(dir);
    }
    items.forEach((item) => {
      item = path2.join(dir, item);
      remove2.removeSync(item);
    });
  }
  empty = {
    emptyDirSync,
    emptydirSync: emptyDirSync,
    emptyDir,
    emptydir: emptyDir
  };
  return empty;
}
var file;
var hasRequiredFile;
function requireFile() {
  if (hasRequiredFile) return file;
  hasRequiredFile = 1;
  const u = requireUniversalify().fromCallback;
  const path2 = path__default;
  const fs2 = requireGracefulFs();
  const mkdir = requireMkdirs();
  const pathExists = requirePathExists().pathExists;
  function createFile(file2, callback) {
    function makeFile() {
      fs2.writeFile(file2, "", (err) => {
        if (err) return callback(err);
        callback();
      });
    }
    fs2.stat(file2, (err, stats) => {
      if (!err && stats.isFile()) return callback();
      const dir = path2.dirname(file2);
      pathExists(dir, (err2, dirExists) => {
        if (err2) return callback(err2);
        if (dirExists) return makeFile();
        mkdir.mkdirs(dir, (err3) => {
          if (err3) return callback(err3);
          makeFile();
        });
      });
    });
  }
  function createFileSync(file2) {
    let stats;
    try {
      stats = fs2.statSync(file2);
    } catch (e) {
    }
    if (stats && stats.isFile()) return;
    const dir = path2.dirname(file2);
    if (!fs2.existsSync(dir)) {
      mkdir.mkdirsSync(dir);
    }
    fs2.writeFileSync(file2, "");
  }
  file = {
    createFile: u(createFile),
    createFileSync
  };
  return file;
}
var link;
var hasRequiredLink;
function requireLink() {
  if (hasRequiredLink) return link;
  hasRequiredLink = 1;
  const u = requireUniversalify().fromCallback;
  const path2 = path__default;
  const fs2 = requireGracefulFs();
  const mkdir = requireMkdirs();
  const pathExists = requirePathExists().pathExists;
  function createLink(srcpath, dstpath, callback) {
    function makeLink(srcpath2, dstpath2) {
      fs2.link(srcpath2, dstpath2, (err) => {
        if (err) return callback(err);
        callback(null);
      });
    }
    pathExists(dstpath, (err, destinationExists) => {
      if (err) return callback(err);
      if (destinationExists) return callback(null);
      fs2.lstat(srcpath, (err2) => {
        if (err2) {
          err2.message = err2.message.replace("lstat", "ensureLink");
          return callback(err2);
        }
        const dir = path2.dirname(dstpath);
        pathExists(dir, (err3, dirExists) => {
          if (err3) return callback(err3);
          if (dirExists) return makeLink(srcpath, dstpath);
          mkdir.mkdirs(dir, (err4) => {
            if (err4) return callback(err4);
            makeLink(srcpath, dstpath);
          });
        });
      });
    });
  }
  function createLinkSync(srcpath, dstpath) {
    const destinationExists = fs2.existsSync(dstpath);
    if (destinationExists) return void 0;
    try {
      fs2.lstatSync(srcpath);
    } catch (err) {
      err.message = err.message.replace("lstat", "ensureLink");
      throw err;
    }
    const dir = path2.dirname(dstpath);
    const dirExists = fs2.existsSync(dir);
    if (dirExists) return fs2.linkSync(srcpath, dstpath);
    mkdir.mkdirsSync(dir);
    return fs2.linkSync(srcpath, dstpath);
  }
  link = {
    createLink: u(createLink),
    createLinkSync
  };
  return link;
}
var symlinkPaths_1;
var hasRequiredSymlinkPaths;
function requireSymlinkPaths() {
  if (hasRequiredSymlinkPaths) return symlinkPaths_1;
  hasRequiredSymlinkPaths = 1;
  const path2 = path__default;
  const fs2 = requireGracefulFs();
  const pathExists = requirePathExists().pathExists;
  function symlinkPaths(srcpath, dstpath, callback) {
    if (path2.isAbsolute(srcpath)) {
      return fs2.lstat(srcpath, (err) => {
        if (err) {
          err.message = err.message.replace("lstat", "ensureSymlink");
          return callback(err);
        }
        return callback(null, {
          "toCwd": srcpath,
          "toDst": srcpath
        });
      });
    } else {
      const dstdir = path2.dirname(dstpath);
      const relativeToDst = path2.join(dstdir, srcpath);
      return pathExists(relativeToDst, (err, exists) => {
        if (err) return callback(err);
        if (exists) {
          return callback(null, {
            "toCwd": relativeToDst,
            "toDst": srcpath
          });
        } else {
          return fs2.lstat(srcpath, (err2) => {
            if (err2) {
              err2.message = err2.message.replace("lstat", "ensureSymlink");
              return callback(err2);
            }
            return callback(null, {
              "toCwd": srcpath,
              "toDst": path2.relative(dstdir, srcpath)
            });
          });
        }
      });
    }
  }
  function symlinkPathsSync(srcpath, dstpath) {
    let exists;
    if (path2.isAbsolute(srcpath)) {
      exists = fs2.existsSync(srcpath);
      if (!exists) throw new Error("absolute srcpath does not exist");
      return {
        "toCwd": srcpath,
        "toDst": srcpath
      };
    } else {
      const dstdir = path2.dirname(dstpath);
      const relativeToDst = path2.join(dstdir, srcpath);
      exists = fs2.existsSync(relativeToDst);
      if (exists) {
        return {
          "toCwd": relativeToDst,
          "toDst": srcpath
        };
      } else {
        exists = fs2.existsSync(srcpath);
        if (!exists) throw new Error("relative srcpath does not exist");
        return {
          "toCwd": srcpath,
          "toDst": path2.relative(dstdir, srcpath)
        };
      }
    }
  }
  symlinkPaths_1 = {
    symlinkPaths,
    symlinkPathsSync
  };
  return symlinkPaths_1;
}
var symlinkType_1;
var hasRequiredSymlinkType;
function requireSymlinkType() {
  if (hasRequiredSymlinkType) return symlinkType_1;
  hasRequiredSymlinkType = 1;
  const fs2 = requireGracefulFs();
  function symlinkType(srcpath, type, callback) {
    callback = typeof type === "function" ? type : callback;
    type = typeof type === "function" ? false : type;
    if (type) return callback(null, type);
    fs2.lstat(srcpath, (err, stats) => {
      if (err) return callback(null, "file");
      type = stats && stats.isDirectory() ? "dir" : "file";
      callback(null, type);
    });
  }
  function symlinkTypeSync(srcpath, type) {
    let stats;
    if (type) return type;
    try {
      stats = fs2.lstatSync(srcpath);
    } catch (e) {
      return "file";
    }
    return stats && stats.isDirectory() ? "dir" : "file";
  }
  symlinkType_1 = {
    symlinkType,
    symlinkTypeSync
  };
  return symlinkType_1;
}
var symlink;
var hasRequiredSymlink;
function requireSymlink() {
  if (hasRequiredSymlink) return symlink;
  hasRequiredSymlink = 1;
  const u = requireUniversalify().fromCallback;
  const path2 = path__default;
  const fs2 = requireGracefulFs();
  const _mkdirs = requireMkdirs();
  const mkdirs = _mkdirs.mkdirs;
  const mkdirsSync = _mkdirs.mkdirsSync;
  const _symlinkPaths = requireSymlinkPaths();
  const symlinkPaths = _symlinkPaths.symlinkPaths;
  const symlinkPathsSync = _symlinkPaths.symlinkPathsSync;
  const _symlinkType = requireSymlinkType();
  const symlinkType = _symlinkType.symlinkType;
  const symlinkTypeSync = _symlinkType.symlinkTypeSync;
  const pathExists = requirePathExists().pathExists;
  function createSymlink(srcpath, dstpath, type, callback) {
    callback = typeof type === "function" ? type : callback;
    type = typeof type === "function" ? false : type;
    pathExists(dstpath, (err, destinationExists) => {
      if (err) return callback(err);
      if (destinationExists) return callback(null);
      symlinkPaths(srcpath, dstpath, (err2, relative) => {
        if (err2) return callback(err2);
        srcpath = relative.toDst;
        symlinkType(relative.toCwd, type, (err3, type2) => {
          if (err3) return callback(err3);
          const dir = path2.dirname(dstpath);
          pathExists(dir, (err4, dirExists) => {
            if (err4) return callback(err4);
            if (dirExists) return fs2.symlink(srcpath, dstpath, type2, callback);
            mkdirs(dir, (err5) => {
              if (err5) return callback(err5);
              fs2.symlink(srcpath, dstpath, type2, callback);
            });
          });
        });
      });
    });
  }
  function createSymlinkSync(srcpath, dstpath, type) {
    const destinationExists = fs2.existsSync(dstpath);
    if (destinationExists) return void 0;
    const relative = symlinkPathsSync(srcpath, dstpath);
    srcpath = relative.toDst;
    type = symlinkTypeSync(relative.toCwd, type);
    const dir = path2.dirname(dstpath);
    const exists = fs2.existsSync(dir);
    if (exists) return fs2.symlinkSync(srcpath, dstpath, type);
    mkdirsSync(dir);
    return fs2.symlinkSync(srcpath, dstpath, type);
  }
  symlink = {
    createSymlink: u(createSymlink),
    createSymlinkSync
  };
  return symlink;
}
var ensure;
var hasRequiredEnsure;
function requireEnsure() {
  if (hasRequiredEnsure) return ensure;
  hasRequiredEnsure = 1;
  const file2 = requireFile();
  const link2 = requireLink();
  const symlink2 = requireSymlink();
  ensure = {
    // file
    createFile: file2.createFile,
    createFileSync: file2.createFileSync,
    ensureFile: file2.createFile,
    ensureFileSync: file2.createFileSync,
    // link
    createLink: link2.createLink,
    createLinkSync: link2.createLinkSync,
    ensureLink: link2.createLink,
    ensureLinkSync: link2.createLinkSync,
    // symlink
    createSymlink: symlink2.createSymlink,
    createSymlinkSync: symlink2.createSymlinkSync,
    ensureSymlink: symlink2.createSymlink,
    ensureSymlinkSync: symlink2.createSymlinkSync
  };
  return ensure;
}
var jsonfile_1;
var hasRequiredJsonfile$1;
function requireJsonfile$1() {
  if (hasRequiredJsonfile$1) return jsonfile_1;
  hasRequiredJsonfile$1 = 1;
  var _fs;
  try {
    _fs = requireGracefulFs();
  } catch (_) {
    _fs = fs__default;
  }
  function readFile(file2, options, callback) {
    if (callback == null) {
      callback = options;
      options = {};
    }
    if (typeof options === "string") {
      options = { encoding: options };
    }
    options = options || {};
    var fs2 = options.fs || _fs;
    var shouldThrow = true;
    if ("throws" in options) {
      shouldThrow = options.throws;
    }
    fs2.readFile(file2, options, function(err, data) {
      if (err) return callback(err);
      data = stripBom(data);
      var obj;
      try {
        obj = JSON.parse(data, options ? options.reviver : null);
      } catch (err2) {
        if (shouldThrow) {
          err2.message = file2 + ": " + err2.message;
          return callback(err2);
        } else {
          return callback(null, null);
        }
      }
      callback(null, obj);
    });
  }
  function readFileSync(file2, options) {
    options = options || {};
    if (typeof options === "string") {
      options = { encoding: options };
    }
    var fs2 = options.fs || _fs;
    var shouldThrow = true;
    if ("throws" in options) {
      shouldThrow = options.throws;
    }
    try {
      var content = fs2.readFileSync(file2, options);
      content = stripBom(content);
      return JSON.parse(content, options.reviver);
    } catch (err) {
      if (shouldThrow) {
        err.message = file2 + ": " + err.message;
        throw err;
      } else {
        return null;
      }
    }
  }
  function stringify(obj, options) {
    var spaces;
    var EOL = "\n";
    if (typeof options === "object" && options !== null) {
      if (options.spaces) {
        spaces = options.spaces;
      }
      if (options.EOL) {
        EOL = options.EOL;
      }
    }
    var str = JSON.stringify(obj, options ? options.replacer : null, spaces);
    return str.replace(/\n/g, EOL) + EOL;
  }
  function writeFile(file2, obj, options, callback) {
    if (callback == null) {
      callback = options;
      options = {};
    }
    options = options || {};
    var fs2 = options.fs || _fs;
    var str = "";
    try {
      str = stringify(obj, options);
    } catch (err) {
      if (callback) callback(err, null);
      return;
    }
    fs2.writeFile(file2, str, options, callback);
  }
  function writeFileSync(file2, obj, options) {
    options = options || {};
    var fs2 = options.fs || _fs;
    var str = stringify(obj, options);
    return fs2.writeFileSync(file2, str, options);
  }
  function stripBom(content) {
    if (Buffer.isBuffer(content)) content = content.toString("utf8");
    content = content.replace(/^\uFEFF/, "");
    return content;
  }
  var jsonfile2 = {
    readFile,
    readFileSync,
    writeFile,
    writeFileSync
  };
  jsonfile_1 = jsonfile2;
  return jsonfile_1;
}
var jsonfile;
var hasRequiredJsonfile;
function requireJsonfile() {
  if (hasRequiredJsonfile) return jsonfile;
  hasRequiredJsonfile = 1;
  const u = requireUniversalify().fromCallback;
  const jsonFile = requireJsonfile$1();
  jsonfile = {
    // jsonfile exports
    readJson: u(jsonFile.readFile),
    readJsonSync: jsonFile.readFileSync,
    writeJson: u(jsonFile.writeFile),
    writeJsonSync: jsonFile.writeFileSync
  };
  return jsonfile;
}
var outputJson_1;
var hasRequiredOutputJson;
function requireOutputJson() {
  if (hasRequiredOutputJson) return outputJson_1;
  hasRequiredOutputJson = 1;
  const path2 = path__default;
  const mkdir = requireMkdirs();
  const pathExists = requirePathExists().pathExists;
  const jsonFile = requireJsonfile();
  function outputJson(file2, data, options, callback) {
    if (typeof options === "function") {
      callback = options;
      options = {};
    }
    const dir = path2.dirname(file2);
    pathExists(dir, (err, itDoes) => {
      if (err) return callback(err);
      if (itDoes) return jsonFile.writeJson(file2, data, options, callback);
      mkdir.mkdirs(dir, (err2) => {
        if (err2) return callback(err2);
        jsonFile.writeJson(file2, data, options, callback);
      });
    });
  }
  outputJson_1 = outputJson;
  return outputJson_1;
}
var outputJsonSync_1;
var hasRequiredOutputJsonSync;
function requireOutputJsonSync() {
  if (hasRequiredOutputJsonSync) return outputJsonSync_1;
  hasRequiredOutputJsonSync = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const mkdir = requireMkdirs();
  const jsonFile = requireJsonfile();
  function outputJsonSync(file2, data, options) {
    const dir = path2.dirname(file2);
    if (!fs2.existsSync(dir)) {
      mkdir.mkdirsSync(dir);
    }
    jsonFile.writeJsonSync(file2, data, options);
  }
  outputJsonSync_1 = outputJsonSync;
  return outputJsonSync_1;
}
var json;
var hasRequiredJson;
function requireJson() {
  if (hasRequiredJson) return json;
  hasRequiredJson = 1;
  const u = requireUniversalify().fromCallback;
  const jsonFile = requireJsonfile();
  jsonFile.outputJson = u(requireOutputJson());
  jsonFile.outputJsonSync = requireOutputJsonSync();
  jsonFile.outputJSON = jsonFile.outputJson;
  jsonFile.outputJSONSync = jsonFile.outputJsonSync;
  jsonFile.writeJSON = jsonFile.writeJson;
  jsonFile.writeJSONSync = jsonFile.writeJsonSync;
  jsonFile.readJSON = jsonFile.readJson;
  jsonFile.readJSONSync = jsonFile.readJsonSync;
  json = jsonFile;
  return json;
}
var moveSync_1;
var hasRequiredMoveSync$1;
function requireMoveSync$1() {
  if (hasRequiredMoveSync$1) return moveSync_1;
  hasRequiredMoveSync$1 = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const copySync2 = requireCopySync().copySync;
  const removeSync = requireRemove().removeSync;
  const mkdirpSync = requireMkdirs().mkdirpSync;
  const stat2 = requireStat();
  function moveSync2(src, dest, opts) {
    opts = opts || {};
    const overwrite = opts.overwrite || opts.clobber || false;
    const { srcStat } = stat2.checkPathsSync(src, dest, "move");
    stat2.checkParentPathsSync(src, srcStat, dest, "move");
    mkdirpSync(path2.dirname(dest));
    return doRename(src, dest, overwrite);
  }
  function doRename(src, dest, overwrite) {
    if (overwrite) {
      removeSync(dest);
      return rename(src, dest, overwrite);
    }
    if (fs2.existsSync(dest)) throw new Error("dest already exists.");
    return rename(src, dest, overwrite);
  }
  function rename(src, dest, overwrite) {
    try {
      fs2.renameSync(src, dest);
    } catch (err) {
      if (err.code !== "EXDEV") throw err;
      return moveAcrossDevice(src, dest, overwrite);
    }
  }
  function moveAcrossDevice(src, dest, overwrite) {
    const opts = {
      overwrite,
      errorOnExist: true
    };
    copySync2(src, dest, opts);
    return removeSync(src);
  }
  moveSync_1 = moveSync2;
  return moveSync_1;
}
var moveSync;
var hasRequiredMoveSync;
function requireMoveSync() {
  if (hasRequiredMoveSync) return moveSync;
  hasRequiredMoveSync = 1;
  moveSync = {
    moveSync: requireMoveSync$1()
  };
  return moveSync;
}
var move_1;
var hasRequiredMove$1;
function requireMove$1() {
  if (hasRequiredMove$1) return move_1;
  hasRequiredMove$1 = 1;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const copy2 = requireCopy().copy;
  const remove2 = requireRemove().remove;
  const mkdirp = requireMkdirs().mkdirp;
  const pathExists = requirePathExists().pathExists;
  const stat2 = requireStat();
  function move2(src, dest, opts, cb) {
    if (typeof opts === "function") {
      cb = opts;
      opts = {};
    }
    const overwrite = opts.overwrite || opts.clobber || false;
    stat2.checkPaths(src, dest, "move", (err, stats) => {
      if (err) return cb(err);
      const { srcStat } = stats;
      stat2.checkParentPaths(src, srcStat, dest, "move", (err2) => {
        if (err2) return cb(err2);
        mkdirp(path2.dirname(dest), (err3) => {
          if (err3) return cb(err3);
          return doRename(src, dest, overwrite, cb);
        });
      });
    });
  }
  function doRename(src, dest, overwrite, cb) {
    if (overwrite) {
      return remove2(dest, (err) => {
        if (err) return cb(err);
        return rename(src, dest, overwrite, cb);
      });
    }
    pathExists(dest, (err, destExists) => {
      if (err) return cb(err);
      if (destExists) return cb(new Error("dest already exists."));
      return rename(src, dest, overwrite, cb);
    });
  }
  function rename(src, dest, overwrite, cb) {
    fs2.rename(src, dest, (err) => {
      if (!err) return cb();
      if (err.code !== "EXDEV") return cb(err);
      return moveAcrossDevice(src, dest, overwrite, cb);
    });
  }
  function moveAcrossDevice(src, dest, overwrite, cb) {
    const opts = {
      overwrite,
      errorOnExist: true
    };
    copy2(src, dest, opts, (err) => {
      if (err) return cb(err);
      return remove2(src, cb);
    });
  }
  move_1 = move2;
  return move_1;
}
var move;
var hasRequiredMove;
function requireMove() {
  if (hasRequiredMove) return move;
  hasRequiredMove = 1;
  const u = requireUniversalify().fromCallback;
  move = {
    move: u(requireMove$1())
  };
  return move;
}
var output;
var hasRequiredOutput;
function requireOutput() {
  if (hasRequiredOutput) return output;
  hasRequiredOutput = 1;
  const u = requireUniversalify().fromCallback;
  const fs2 = requireGracefulFs();
  const path2 = path__default;
  const mkdir = requireMkdirs();
  const pathExists = requirePathExists().pathExists;
  function outputFile(file2, data, encoding, callback) {
    if (typeof encoding === "function") {
      callback = encoding;
      encoding = "utf8";
    }
    const dir = path2.dirname(file2);
    pathExists(dir, (err, itDoes) => {
      if (err) return callback(err);
      if (itDoes) return fs2.writeFile(file2, data, encoding, callback);
      mkdir.mkdirs(dir, (err2) => {
        if (err2) return callback(err2);
        fs2.writeFile(file2, data, encoding, callback);
      });
    });
  }
  function outputFileSync(file2, ...args) {
    const dir = path2.dirname(file2);
    if (fs2.existsSync(dir)) {
      return fs2.writeFileSync(file2, ...args);
    }
    mkdir.mkdirsSync(dir);
    fs2.writeFileSync(file2, ...args);
  }
  output = {
    outputFile: u(outputFile),
    outputFileSync
  };
  return output;
}
var hasRequiredLib;
function requireLib() {
  if (hasRequiredLib) return lib.exports;
  hasRequiredLib = 1;
  (function(module) {
    module.exports = Object.assign(
      {},
      // Export promiseified graceful-fs:
      requireFs(),
      // Export extra methods:
      requireCopySync(),
      requireCopy(),
      requireEmpty(),
      requireEnsure(),
      requireJson(),
      requireMkdirs(),
      requireMoveSync(),
      requireMove(),
      requireOutput(),
      requirePathExists(),
      requireRemove()
    );
    const fs2 = fs__default;
    if (Object.getOwnPropertyDescriptor(fs2, "promises")) {
      Object.defineProperty(module.exports, "promises", {
        get() {
          return fs2.promises;
        }
      });
    }
  })(lib);
  return lib.exports;
}
var libExports = requireLib();
const fs = /* @__PURE__ */ getDefaultExportFromCjs(libExports);
const LOG_LEVEL_PRIORITY = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
};
const LOG_LEVEL_COLORS = {
  debug: "\x1B[36m",
  // 青色
  info: "\x1B[32m",
  // 绿色
  warn: "\x1B[33m",
  // 黄色
  error: "\x1B[31m"
  // 红色
};
const COLOR_RESET = "\x1B[0m";
class Logger {
  static instance = null;
  window;
  /** 当前日志级别，低于此级别的日志不会输出 */
  minLevel = "debug";
  /** 是否启用时间戳 */
  enableTimestamp = true;
  /**
   * 获取 Logger 单例
   */
  static getInstance() {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }
  constructor() {
  }
  /**
   * 初始化 Logger
   * @param window Electron BrowserWindow 实例，用于向前端推送日志
   */
  init(window2) {
    this.window = window2;
  }
  /**
   * 设置最低日志级别
   * @param level 日志级别
   */
  setMinLevel(level) {
    this.minLevel = level;
  }
  /**
   * 设置是否启用时间戳
   * @param enable 是否启用
   */
  setTimestampEnabled(enable) {
    this.enableTimestamp = enable;
  }
  /**
   * 格式化时间戳
   * @returns 格式化的时间字符串 [HH:MM:SS.mmm]
   */
  getTimestamp() {
    if (!this.enableTimestamp) return "";
    const now = /* @__PURE__ */ new Date();
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const seconds = now.getSeconds().toString().padStart(2, "0");
    const ms = now.getMilliseconds().toString().padStart(3, "0");
    return `[${hours}:${minutes}:${seconds}.${ms}]`;
  }
  /**
   * 检查日志级别是否应该输出
   * @param level 要检查的日志级别
   */
  shouldLog(level) {
    return LOG_LEVEL_PRIORITY[level] >= LOG_LEVEL_PRIORITY[this.minLevel];
  }
  /**
   * 输出 debug 级别日志
   * @param message 日志消息
   */
  debug(message) {
    this.log(message, "debug");
  }
  /**
   * 输出 info 级别日志
   * @param message 日志消息
   */
  info(message) {
    this.log(message, "info");
  }
  /**
   * 输出 warn 级别日志
   * @param message 日志消息
   * @param verboseOnly 是否仅在详细模式（debug 级别）下显示，默认 false
   *                    设为 true 时，只有当 minLevel 为 debug 时才会输出
   *                    用于那些"技术上是警告，但频繁出现会刷屏"的日志
   */
  warn(message, verboseOnly = false) {
    if (verboseOnly && this.minLevel !== "debug") {
      return;
    }
    this.log(message, "warn");
  }
  /**
   * 输出 error 级别日志
   * @param message 日志消息或 Error 对象
   */
  error(message) {
    const msg = message instanceof Error ? message.message : message;
    this.log(msg, "error");
    if (message instanceof Error && message.stack) {
      console.error(message.stack);
    }
  }
  /**
   * 核心日志方法
   * @param message 日志消息
   * @param level 日志级别
   */
  log(message, level) {
    if (!this.shouldLog(level)) return;
    const timestamp = this.getTimestamp();
    const color = LOG_LEVEL_COLORS[level];
    const levelTag = `[${level.toUpperCase()}]`.padEnd(7);
    console.log(`${color}${timestamp}${levelTag}${COLOR_RESET} ${message}`);
    this.sendLogToFrontend(`${timestamp}${levelTag} ${message}`, level);
  }
  /**
   * 向前端发送日志
   * @param message 日志消息
   * @param level 日志级别
   */
  sendLogToFrontend(message, level) {
    if (this.window) {
      this.window.webContents.send("log-message", { message, level });
    }
  }
}
const logger = Logger.getInstance();
const exec = require$$4.promisify(cp.exec);
class ClientNotFoundError extends Error {
  constructor() {
    super("无法找到英雄联盟客户端进程！");
  }
}
class ClientElevatedPermsError extends Error {
  constructor() {
    super("软件没有在管理员模式下运行！");
  }
}
class LCUConnector extends EventEmitter {
  isMonitoring = false;
  pollInterval = 1e3;
  checkTimer = null;
  /**
   * 启动连接器，开始轮询查找客户端进程
   */
  start() {
    if (this.isMonitoring) return;
    this.isMonitoring = true;
    console.info("[LCUConnector] 开始监听 LOL 客户端进程...");
    this.monitor();
  }
  /**
   * 停止连接器
   */
  stop() {
    this.isMonitoring = false;
    if (this.checkTimer) {
      clearTimeout(this.checkTimer);
      this.checkTimer = null;
    }
    console.info("[LCUConnector] 停止监听 LOL 客户端进程");
  }
  /**
   * 轮询监控逻辑
   */
  async monitor() {
    if (!this.isMonitoring) return;
    try {
      const info = await this.authenticate();
      console.info(`[LCUConnector] 成功获取客户端信息: PID=${info.pid}, Port=${info.port}`);
      this.emit("connect", info);
      this.isMonitoring = false;
    } catch (err) {
      if (err instanceof ClientNotFoundError) {
        logger.error("未检测到LOL客户端，一秒后将再次检查...");
      } else if (err instanceof ClientElevatedPermsError) {
        logger.warn("[LCUConnector] 检测到客户端以管理员权限运行，获取进程信息失败。请以管理员身份运行海克斯科技助手！");
      } else {
        logger.error(`[LCUConnector] 查找客户端时发生未知错误: ${err}`);
      }
      if (this.isMonitoring) {
        this.checkTimer = setTimeout(() => this.monitor(), this.pollInterval);
      }
    }
  }
  /**
   * 核心认证逻辑，参考 league-connect 实现
   */
  async authenticate() {
    const name = "LeagueClientUx";
    const isWindows = process.platform === "win32";
    const portRegex = /--app-port=([0-9]+)(?= *"| --)/;
    const passwordRegex = /--remoting-auth-token=(.+?)(?= *"| --)/;
    const pidRegex = /--app-pid=([0-9]+)(?= *"| --)/;
    const installDirRegexWin = /--install-directory=(.*?)"/;
    const installDirRegexMac = /--install-directory=(.+?)(?=\s+--|$)/;
    let command;
    let executionOptions = {};
    if (!isWindows) {
      command = `ps x -o args | grep '${name}'`;
    } else {
      command = `Get-CimInstance -Query "SELECT * from Win32_Process WHERE name LIKE '${name}.exe'" | Select-Object -ExpandProperty CommandLine`;
      executionOptions = { shell: "powershell" };
    }
    try {
      const { stdout: rawStdout } = await exec(command, executionOptions);
      const stdout = rawStdout.replace(/\n|\r/g, "");
      const portMatch = stdout.match(portRegex);
      const passwordMatch = stdout.match(passwordRegex);
      const pidMatch = stdout.match(pidRegex);
      if (!portMatch || !passwordMatch || !pidMatch) {
        throw new ClientNotFoundError();
      }
      let installDir = "";
      const installDirMatch = stdout.match(installDirRegexWin) || stdout.match(installDirRegexMac);
      if (installDirMatch) {
        installDir = installDirMatch[1].trim();
      }
      return {
        port: Number(portMatch[1]),
        pid: Number(pidMatch[1]),
        token: passwordMatch[1],
        installDirectory: installDir ? path$1.dirname(installDir) : ""
        // 返回父目录作为安装目录
      };
    } catch (err) {
      if (isWindows && executionOptions["shell"] === "powershell") {
        try {
          const checkAdminCmd = `if ((Get-Process -Name ${name} -ErrorAction SilentlyContinue | Where-Object {!$_.Handle -and !$_.Path})) {Write-Output "True"} else {Write-Output "False"}`;
          const { stdout: isAdmin } = await exec(checkAdminCmd, executionOptions);
          if (isAdmin.includes("True")) {
            throw new ClientElevatedPermsError();
          }
        } catch (ignore) {
        }
      }
      throw new ClientNotFoundError();
    }
  }
  /**
   * @static
   * @description 检查给定的路径是否是一个有效的英雄联盟客户端路径
   * @param {string} dirPath - 目录路径
   * @returns {boolean}
   */
  static isValidLCUPath(dirPath) {
    if (!dirPath) return false;
    const IS_MAC = process.platform === "darwin";
    const lcuClientApp = IS_MAC ? "LeagueClient.app" : "LeagueClient.exe";
    const common = fs.existsSync(path$1.join(dirPath, lcuClientApp)) && fs.existsSync(path$1.join(dirPath, "Config"));
    const isGlobal = common && fs.existsSync(path$1.join(dirPath, "RADS"));
    const isCN = common && fs.existsSync(path$1.join(dirPath, "TQM"));
    const isGarena = common;
    return isGlobal || isCN || isGarena;
  }
}
var LcuEventUri = /* @__PURE__ */ ((LcuEventUri2) => {
  LcuEventUri2["READY_CHECK"] = "/lol-matchmaking/v1/ready-check";
  LcuEventUri2["GAMEFLOW_PHASE"] = "/lol-gameflow/v1/session";
  LcuEventUri2["CHAMP_SELECT"] = "/lol-champ-select/v1/session";
  LcuEventUri2["TFT_BATTLE_PASS"] = "/lol-tft-pass/v1/battle-pass";
  return LcuEventUri2;
})(LcuEventUri || {});
class LCUManager extends EventEmitter {
  port;
  token;
  httpsAgent;
  api;
  // 我们将拥有一个专属的 axios 实例
  ws = null;
  isConnected = false;
  // --- 单例模式核心 ---
  static instance = null;
  static init(details) {
    if (!LCUManager.instance) {
      LCUManager.instance = new LCUManager(details);
    }
    return LCUManager.instance;
  }
  static getInstance() {
    if (!LCUManager.instance) {
      console.error("[LCUManager] 尚未初始化，无法获取实例。");
      return null;
    }
    return LCUManager.instance;
  }
  /**
   * 全新的启动方法，它会先确认 REST API 就绪，再连接 WebSocket
   */
  async start() {
    console.log("🚀 [LCUManager] 开始启动，正在确认 API 服务状态...");
    try {
      await this.confirmApiReady();
      this.connectWebSocket();
    } catch (e) {
      console.error("❌ [LCUManager] 启动过程中发生错误:", e);
    }
  }
  // 构造函数是私有的，这确保了外部不能用 new 来创建实例
  constructor(details) {
    super();
    this.port = details.port;
    this.token = details.token;
    this.httpsAgent = new https.Agent({
      rejectUnauthorized: false
      // LCU 使用的是自签名证书，我们必须忽略它
    });
    this.api = axios.create({
      baseURL: `https://127.0.0.1:${this.port}`,
      httpsAgent: this.httpsAgent,
      // 把我们的"通行证"交给 axios
      proxy: false,
      // ← 关键：禁止任何系统/环境变量代理!!!这里debug找了一万年才发现是这个问题。
      auth: {
        username: "riot",
        password: this.token
      },
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      }
    });
    console.log(`🔌 [LCUManager] 准备就绪，目标端口: ${this.port}`);
  }
  /**
   * 连接到 LCU WebSocket
   */
  connectWebSocket() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) return;
    const wsUrl = `wss://127.0.0.1:${this.port}`;
    this.ws = new WebSocket(wsUrl, {
      headers: { Authorization: "Basic " + Buffer.from(`riot:${this.token}`).toString("base64") },
      agent: this.httpsAgent
    });
    this.ws.on("open", () => {
      this.isConnected = true;
      console.log("✅ [LCUManager] WebSocket 连接成功！");
      this.emit("connect");
      this.subscribe("OnJsonApiEvent");
    });
    this.ws.on("message", (data) => {
      const messageString = data.toString();
      if (!messageString) return;
      try {
        const message = JSON.parse(messageString);
        if (message[0] === 8 && message[1] === "OnJsonApiEvent" && message[2]) {
          const eventData = message[2];
          const eventUri = eventData.uri;
          this.emit("lcu-event", eventData);
          if (Object.values(LcuEventUri).includes(eventUri)) {
            this.emit(eventUri, eventData);
          }
        }
      } catch (e) {
        console.error("❌ [LCUManager] 解析 WebSocket 消息失败:", e);
      }
    });
    this.ws.on("close", () => {
      if (this.isConnected) {
        console.log("❌ [LCUManager] WebSocket 连接已断开。");
        this.isConnected = false;
        this.emit("disconnect");
        this.unsubscribe("OnJsonApiEvent");
        LCUManager.instance = null;
      }
    });
    this.ws.on("error", (err) => {
      console.error("❌ [LCUManager] WebSocket 发生错误:", err);
    });
  }
  /**
   * 发送一个 REST API 请求到 LCU
   * @param method 'GET', 'POST', 'PUT', 'DELETE', etc.
   * @param endpoint API 端点, e.g., '/lol-summoner/v1/current-summoner'
   * @param body 请求体 (可选)
   */
  async request(method, endpoint, body) {
    try {
      const fullUrl = `${this.api.defaults.baseURL}${endpoint}`;
      console.log(`➡️  [LCUManager] 准备发起请求: ${method} ${fullUrl}`);
      const response = await this.api.request({
        method,
        url: fullUrl,
        // axios 会自动拼接 baseURL
        data: body
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error(`❌ [LCUManager] Axios 请求失败: ${error.message}`);
        throw new Error(`LCU 请求失败:endpoint:${endpoint} state: ${error.response?.status} - ${error.response?.statusText}`);
      } else {
        console.error(`❌ [LCUManager] 未知请求错误:`, error);
        throw error;
      }
    }
  }
  /**
   * 订阅一个 WebSocket 事件
   * @param event 事件名, e.g., 'OnJsonApiEvent'
   */
  subscribe(event) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify([5, event]));
    }
  }
  /**
   * 取消订阅一个 WebSocket 事件
   * @param event 事件名
   */
  unsubscribe(event) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify([6, event]));
    }
  }
  /**
   * 关闭所有连接
   */
  close() {
    if (this.ws) {
      this.ws.close();
    }
  }
  /**
   * 确认 LCU API 服务就绪
   * @description 轮询检测 API 是否可用，带超时机制防止无限等待
   * @param timeoutMs 超时时间 (ms)，默认 30 秒
   * @throws 超时后抛出错误
   */
  async confirmApiReady(timeoutMs = 3e4) {
    const startTime = Date.now();
    const retryIntervalMs = 2e3;
    while (true) {
      if (Date.now() - startTime > timeoutMs) {
        throw new Error(
          `[LCUManager] API 服务在 ${timeoutMs / 1e3} 秒内未就绪，请检查客户端状态`
        );
      }
      try {
        await this.request("GET", "/riotclient/ux-state");
        console.log("✅ [LCUManager] API 服务已就绪！");
        return;
      } catch (error) {
        const elapsed = Math.round((Date.now() - startTime) / 1e3);
        console.log(`⏳ [LCUManager] API 服务尚未就绪 (已等待 ${elapsed}s)，${retryIntervalMs / 1e3}s 后重试...`);
        await new Promise((resolve) => setTimeout(resolve, retryIntervalMs));
      }
    }
  }
  //  一堆专注于后端使用的方法
  getSummonerInfo() {
    return this.request("GET", "/lol-summoner/v1/current-summoner");
  }
  createCustomLobby(config) {
    logger.info("📬 [LCUManager] 正在创建自定义房间...");
    return this.request("POST", "/lol-lobby/v2/lobby", config);
  }
  createLobbyByQueueId(queueId) {
    logger.info(`📬 [LCUManager] 正在创建房间 (队列ID: ${queueId})...`);
    return this.request("POST", "/lol-lobby/v2/lobby", { queueId });
  }
  getCurrentGamemodeInfo() {
    return this.request("GET", "/lol-lobby/v1/parties/gamemode");
  }
  startMatch() {
    logger.info("📬 [LCUManager] 正在开始匹配...");
    return this.request("POST", "/lol-lobby/v2/lobby/matchmaking/search");
  }
  stopMatch() {
    logger.info("📬 [LCUManager] 正在停止匹配...");
    return this.request("DELETE", "/lol-lobby/v2/lobby/matchmaking/search");
  }
  /**
   * 退出当前房间
   * @description 退出大厅房间，用于发条鸟模式下排队超时后重新开始
   * @returns Promise<any>
   */
  leaveLobby() {
    logger.info("📬 [LCUManager] 正在退出房间...");
    return this.request("DELETE", "/lol-lobby/v2/lobby");
  }
  async checkMatchState() {
    const result = await this.request("GET", "/lol-lobby/v2/lobby/matchmaking/search-state");
    return result.searchState;
  }
  getCustomGames() {
    return this.request("GET", "/lol-lobby/v1/custom-games");
  }
  getQueues() {
    return this.request("GET", "/lol-game-queues/v1/queues");
  }
  getChatConfig() {
    return this.request("GET", "/lol-game-queues/v1/queues");
  }
  getChampSelectSession() {
    return this.request("GET", "/lol-champ-select/v1/session");
  }
  getChatConversations() {
    return this.request("GET", "/lol-chat/v1/conversations");
  }
  getGameflowSession() {
    return this.request("GET", "/lol-gameflow/v1/session");
  }
  getExtraGameClientArgs() {
    return this.request("GET", "/lol-gameflow/v1/extra-game-client-args");
  }
  getLobby() {
    return this.request("GET", "/lol-lobby/v2/lobby");
  }
  //  接受对局
  acceptMatch() {
    return this.request("POST", "/lol-matchmaking/v1/ready-check/accept");
  }
  //  拒绝对局
  declineMatch() {
    return this.request("POST", "/lol-matchmaking/v1/ready-check/decline");
  }
  /**
   * 退出当前游戏（关闭游戏窗口）
   * @description 在 TFT 对局结束（玩家死亡）后调用，主动关闭游戏窗口
   *              调用后会触发 GAMEFLOW_PHASE 变为 "WaitingForStats"
   * @returns Promise<any>
   */
  quitGame() {
    logger.info("🚪 [LCUManager] 正在退出游戏...");
    return this.request("POST", "/lol-gameflow/v1/early-exit");
  }
  /**
   * 投降（提前结束对局）
   * @description 调用 LCU 隐藏接口，触发投降逻辑
   *              效果类似于在游戏内点击投降按钮
   * @returns Promise<any>
   */
  surrender() {
    logger.info("🏳️ [LCUManager] 正在发起投降...");
    return this.request("POST", "/lol-gameflow/v1/surrender");
  }
  /**
   * 强制杀掉游戏进程
   * @description 直接通过 taskkill 命令杀掉 "League of Legends.exe" 进程
   *              比调用 LCU API 或点击 UI 更快更可靠
   * @returns Promise<boolean> 是否成功杀掉进程
   */
  killGameProcess() {
    return new Promise((resolve) => {
      logger.info("🔪 [LCUManager] 正在强制杀掉游戏进程...");
      const command = 'taskkill /F /IM "League of Legends.exe"';
      cp.exec(command, (err, stdout, stderr) => {
        if (err) {
          if (stderr.includes("not found") || stderr.includes("没有找到")) {
            logger.info("[LCUManager] 游戏进程不存在，无需杀掉");
            resolve(true);
          } else {
            logger.warn(`[LCUManager] 杀掉游戏进程失败: ${err.message}`);
            resolve(false);
          }
          return;
        }
        logger.info(`[LCUManager] 游戏进程已被杀掉: ${stdout.trim()}`);
        resolve(true);
      });
    });
  }
}
const TFT_SAVED_DIR = path__default.join(process.env.LOCALAPPDATA || path__default.join(app.getPath("home"), "AppData", "Local"), "TFT", "Saved");
const BACKUP_ITEMS = [path__default.join("Config", "WindowsClient"), "SaveGames"];
const KEY_FILE = path__default.join("Config", "WindowsClient", "GameUserSettings.ini");
const TFT_PROCESS_EXE = "TFTTencentClient-Win64-Shipping.exe";
class GameConfigHelper {
  static instance;
  /** 主备份路径（软件根目录下） */
  primaryBackupPath;
  /** 备用备份路径（C盘 userData，作为兜底） */
  fallbackBackupPath;
  /** 当前实际使用的备份路径 */
  currentBackupPath;
  constructor() {
    if (app.isPackaged) {
      this.primaryBackupPath = path__default.join(process.resourcesPath, "GameConfig", "TFTUserConfig");
    } else {
      this.primaryBackupPath = path__default.join(app.getAppPath(), "public", "GameConfig", "TFTUserConfig");
    }
    this.fallbackBackupPath = path__default.join(app.getPath("userData"), "TFTConfigBackup");
    this.currentBackupPath = this.primaryBackupPath;
    logger.debug(`[ConfigHelper] 云顶之弈设置目录: ${TFT_SAVED_DIR}`);
    logger.debug(`[ConfigHelper] 备份主路径: ${this.primaryBackupPath}`);
    logger.debug(`[ConfigHelper] 备份兜底路径: ${this.fallbackBackupPath}`);
  }
  /**
   * 初始化（应用启动时调用一次）
   */
  static init() {
    if (GameConfigHelper.instance) {
      console.warn("[GameConfigHelper] GameConfigHelper 已被初始化过！");
      return;
    }
    GameConfigHelper.instance = new GameConfigHelper();
  }
  static getInstance() {
    if (!GameConfigHelper.instance) {
      console.error("[GameConfigHelper] GameConfigHelper 还没有被初始化！请先在程序入口调用 init() 方法。");
      return null;
    }
    return GameConfigHelper.instance;
  }
  // --- 核心功能方法 (Core Function Methods) ---
  /**
   * 备份当前的云顶之弈设置
   * @description 把设置文件拷贝到备份目录，优先使用软件根目录，失败则使用 C 盘 userData 作为兜底。
   *              客户端运行中也可以备份（备份的是客户端上次写回的设置）。
   * @returns true 表示备份成功, false 表示备份失败
   */
  static async backup() {
    const instance = GameConfigHelper.getInstance();
    if (!instance) return false;
    if (!await fs.pathExists(path__default.join(TFT_SAVED_DIR, KEY_FILE))) {
      logger.error(`备份失败！找不到云顶之弈设置文件：${path__default.join(TFT_SAVED_DIR, KEY_FILE)}（客户端至少要启动过一次）`);
      return false;
    }
    for (const target of [instance.primaryBackupPath, instance.fallbackBackupPath]) {
      try {
        await instance.copyItems(TFT_SAVED_DIR, target);
        instance.currentBackupPath = target;
        logger.info(`云顶之弈设置备份成功！路径: ${target}`);
        return true;
      } catch (err) {
        logger.warn(`备份路径写入失败: ${target}，原因: ${err}`);
      }
    }
    logger.error(`备份失败！主路径和兜底路径均不可用`);
    return false;
  }
  /**
   * 从备份恢复云顶之弈设置
   * @description 客户端运行中会拒绝恢复：它退出时会把内存里的设置写回文件，恢复的内容会被覆盖。
   *              会自动检测备份文件存在于哪个路径（当前路径、主路径或兜底路径）。
   * @returns true 表示恢复成功
   */
  static async restore() {
    const instance = GameConfigHelper.getInstance();
    if (!instance) return false;
    if (await GameConfigHelper.isTftClientRunning()) {
      logger.error(`恢复失败！云顶之弈客户端正在运行，请先关闭客户端再恢复设置（否则客户端退出时会覆盖恢复的设置）`);
      return false;
    }
    let backupPath = null;
    for (const candidate of [instance.currentBackupPath, instance.primaryBackupPath, instance.fallbackBackupPath]) {
      if (await fs.pathExists(path__default.join(candidate, KEY_FILE))) {
        backupPath = candidate;
        break;
      }
    }
    if (!backupPath) {
      logger.error(`恢复失败！找不到备份（已检查主路径和兜底路径），请先备份一次`);
      return false;
    }
    try {
      await instance.copyItems(backupPath, TFT_SAVED_DIR);
    } catch (err) {
      logger.error(`恢复失败！写入云顶之弈设置目录出错: ${err}`);
      return false;
    }
    const [backupHash, currentHash] = await Promise.all([
      instance.getFileHash(path__default.join(backupPath, KEY_FILE)),
      instance.getFileHash(path__default.join(TFT_SAVED_DIR, KEY_FILE))
    ]);
    if (backupHash !== currentHash) {
      logger.error(`恢复后校验失败！GameUserSettings.ini 与备份不一致`);
      return false;
    }
    logger.info(`云顶之弈设置恢复成功！来源: ${backupPath}`);
    return true;
  }
  /**
   * 云顶之弈客户端是否正在运行
   */
  static isTftClientRunning() {
    return new Promise((resolve) => {
      execFile("tasklist", ["/FI", `IMAGENAME eq ${TFT_PROCESS_EXE}`, "/FO", "CSV", "/NH"], { windowsHide: true }, (err, stdout) => {
        resolve(!err && stdout.toLowerCase().includes(TFT_PROCESS_EXE.toLowerCase()));
      });
    });
  }
  /**
   * 把 BACKUP_ITEMS 中存在的子目录从 fromRoot 拷贝到 toRoot（保持相对路径）
   */
  async copyItems(fromRoot, toRoot) {
    for (const item of BACKUP_ITEMS) {
      const source = path__default.join(fromRoot, item);
      if (!await fs.pathExists(source)) continue;
      const target = path__default.join(toRoot, item);
      await fs.ensureDir(target);
      await fs.copy(source, target, { overwrite: true });
    }
  }
  /**
   * 计算文件的 MD5 哈希值
   * @param filePath 文件路径
   * @returns 文件的 MD5 哈希字符串
   */
  async getFileHash(filePath) {
    const content = await fs.readFile(filePath);
    return crypto.createHash("md5").update(content).digest("hex");
  }
}
var IpcChannel = /* @__PURE__ */ ((IpcChannel2) => {
  IpcChannel2["CONFIG_BACKUP"] = "config-backup";
  IpcChannel2["CONFIG_RESTORE"] = "config-restore";
  IpcChannel2["LCU_REQUEST"] = "lcu-request";
  IpcChannel2["LCU_CONNECT"] = "lcu-connect";
  IpcChannel2["LCU_DISCONNECT"] = "lcu-disconnect";
  IpcChannel2["LCU_GET_CONNECTION_STATUS"] = "lcu-get-connection-status";
  IpcChannel2["HEX_START"] = "hex-start";
  IpcChannel2["HEX_STOP"] = "hex-stop";
  IpcChannel2["HEX_GET_STATUS"] = "hex-get-status";
  IpcChannel2["HEX_TOGGLE_TRIGGERED"] = "hex-toggle-triggered";
  IpcChannel2["TFT_BUY_AT_SLOT"] = "tft-buy-at-slot";
  IpcChannel2["TFT_GET_SHOP_INFO"] = "tft-get-shop-info";
  IpcChannel2["TFT_GET_EQUIP_INFO"] = "tft-get-equip-info";
  IpcChannel2["TFT_GET_BENCH_INFO"] = "tft-get-bench-info";
  IpcChannel2["TFT_GET_FIGHT_BOARD_INFO"] = "tft-get-fight-board-info";
  IpcChannel2["TFT_SET_DEBUG_CLOCKWORK"] = "tft-set-debug-clockwork";
  IpcChannel2["TFT_SURRENDER"] = "tft-surrender";
  IpcChannel2["TFT_EQUIP_RANDOM_FOR_DEBUG"] = "tft-equip-random-for-debug";
  IpcChannel2["TFT_GET_LEVEL_INFO"] = "tft-get-level-info";
  IpcChannel2["TFT_GET_COIN_COUNT"] = "tft-get-coin-count";
  IpcChannel2["TFT_GET_LOOT_ORBS"] = "tft-get-loot-orbs";
  IpcChannel2["TFT_GET_STAGE_INFO"] = "tft-get-stage-info";
  IpcChannel2["TFT_SAVE_STAGE_SNAPSHOTS"] = "tft-save-stage-snapshots";
  IpcChannel2["TFT_TEST_SAVE_BENCH_SLOT_SNAPSHOT"] = "tft-test-save-bench-slot-snapshot";
  IpcChannel2["TFT_TEST_SAVE_FIGHT_BOARD_SLOT_SNAPSHOT"] = "tft-test-save-fight-board-slot-snapshot";
  IpcChannel2["TFT_TEST_SAVE_QUIT_BUTTON_SNAPSHOT"] = "tft-test-save-quit-button-snapshot";
  IpcChannel2["LINEUP_GET_ALL"] = "lineup-get-all";
  IpcChannel2["LINEUP_GET_BY_ID"] = "lineup-get-by-id";
  IpcChannel2["LINEUP_GET_SELECTED_IDS"] = "lineup-get-selected-ids";
  IpcChannel2["LINEUP_SET_SELECTED_IDS"] = "lineup-set-selected-ids";
  IpcChannel2["LINEUP_SAVE"] = "lineup-save";
  IpcChannel2["LINEUP_DELETE"] = "lineup-delete";
  IpcChannel2["TFT_GET_CHAMPION_CN_TO_EN_MAP"] = "tft-get-champion-cn-to-en-map";
  IpcChannel2["TFT_GET_MODE"] = "tft-get-mode";
  IpcChannel2["TFT_SET_MODE"] = "tft-set-mode";
  IpcChannel2["LOG_GET_MODE"] = "log-get-mode";
  IpcChannel2["LOG_SET_MODE"] = "log-set-mode";
  IpcChannel2["LOG_GET_AUTO_CLEAN_THRESHOLD"] = "log-get-auto-clean-threshold";
  IpcChannel2["LOG_SET_AUTO_CLEAN_THRESHOLD"] = "log-set-auto-clean-threshold";
  IpcChannel2["LCU_KILL_GAME_PROCESS"] = "lcu-kill-game-process";
  IpcChannel2["SHOW_TOAST"] = "show-toast";
  IpcChannel2["HOTKEY_GET_TOGGLE"] = "hotkey-get-toggle";
  IpcChannel2["HOTKEY_SET_TOGGLE"] = "hotkey-set-toggle";
  IpcChannel2["HOTKEY_GET_STOP_AFTER_GAME"] = "hotkey-get-stop-after-game";
  IpcChannel2["HOTKEY_SET_STOP_AFTER_GAME"] = "hotkey-set-stop-after-game";
  IpcChannel2["HEX_STOP_AFTER_GAME_TRIGGERED"] = "hex-stop-after-game-triggered";
  IpcChannel2["HEX_GET_STOP_AFTER_GAME"] = "hex-get-stop-after-game";
  IpcChannel2["HEX_TOGGLE_STOP_AFTER_GAME"] = "hex-toggle-stop-after-game";
  IpcChannel2["SETTINGS_GET"] = "settings-get";
  IpcChannel2["SETTINGS_SET"] = "settings-set";
  IpcChannel2["UTIL_IS_ELEVATED"] = "util-is-elevated";
  IpcChannel2["STATS_GET"] = "stats-get";
  IpcChannel2["STATS_UPDATED"] = "stats-updated";
  IpcChannel2["HEX_SET_SCHEDULED_STOP"] = "hex-set-scheduled-stop";
  IpcChannel2["HEX_CLEAR_SCHEDULED_STOP"] = "hex-clear-scheduled-stop";
  IpcChannel2["HEX_GET_SCHEDULED_STOP"] = "hex-get-scheduled-stop";
  IpcChannel2["HEX_SCHEDULED_STOP_TRIGGERED"] = "hex-scheduled-stop-triggered";
  IpcChannel2["APP_GET_VERSION"] = "app-get-version";
  IpcChannel2["APP_CHECK_UPDATE"] = "app-check-update";
  IpcChannel2["OVERLAY_SHOW"] = "overlay-show";
  IpcChannel2["OVERLAY_CLOSE"] = "overlay-close";
  IpcChannel2["OVERLAY_UPDATE_PLAYERS"] = "overlay-update-players";
  IpcChannel2["DEBUG_SCREENSHOT_GET_STATE"] = "debug-screenshot-get-state";
  IpcChannel2["DEBUG_SCREENSHOT_SET_HOTKEY_ENABLED"] = "debug-screenshot-set-hotkey-enabled";
  IpcChannel2["DEBUG_SCREENSHOT_CAPTURE"] = "debug-screenshot-capture";
  IpcChannel2["DEBUG_SCREENSHOT_OPEN_DIR"] = "debug-screenshot-open-dir";
  IpcChannel2["DEBUG_SCREENSHOT_TAKEN"] = "debug-screenshot-taken";
  IpcChannel2["TFT_GET_WINDOW_MODE"] = "tft-get-window-mode";
  IpcChannel2["TFT_IS_CLIENT_OPEN"] = "tft-is-client-open";
  IpcChannel2["WINDOW_MINIMIZE"] = "window-minimize";
  IpcChannel2["WINDOW_TOGGLE_MAXIMIZE"] = "window-toggle-maximize";
  IpcChannel2["WINDOW_CLOSE"] = "window-close";
  IpcChannel2["WINDOW_IS_MAXIMIZED"] = "window-is-maximized";
  IpcChannel2["WINDOW_MAXIMIZED_CHANGED"] = "window-maximized-changed";
  return IpcChannel2;
})(IpcChannel || {});
const EARLIEST_SURRENDER = { stage: 3, round: 1 };
function clampSurrenderRound(stage, round) {
  if (!Number.isFinite(stage) || stage < EARLIEST_SURRENDER.stage) return { ...EARLIEST_SURRENDER };
  return {
    stage: Math.min(7, Math.floor(stage)),
    round: Math.max(1, Math.min(7, Math.floor(round) || 1))
  };
}
const specialEquip = {
  //  特殊类型的装备，比如装备拆卸器，强化果实等
  "强化果实": {
    name: "强化果实",
    englishName: "TFT_Item_PowerSnax",
    equipId: "-1",
    //  不知道装备ID
    formula: ""
  },
  "装备拆卸器": {
    name: "装备拆卸器",
    englishName: "TFT_Item_MagneticRemover",
    equipId: "-1",
    //  不知道装备ID
    formula: ""
  },
  "金质装备拆卸器": {
    name: "金质装备拆卸器",
    englishName: "TFT_Item_GoldenItemRemover",
    equipId: "-1",
    //  不知道装备ID
    formula: ""
  },
  "微型英雄复制器": {
    name: "微型英雄复制器",
    englishName: "TFT_Item_LesserChampionDuplicator",
    equipId: "-1",
    //  不知道装备ID
    formula: ""
  },
  "装备重铸器": {
    name: "装备重铸器",
    englishName: "TFT_Item_Reforger",
    equipId: "-1",
    //  不知道装备ID
    formula: ""
  }
};
const _TFT_16_EQUIP_DATA = {
  ...specialEquip,
  // ==========================================
  // Type 1: 基础散件 (Base Items)
  // S16沿用了S15的9大基础散件，但ID已更新。
  // ==========================================
  "暴风之剑": {
    name: "暴风之剑",
    englishName: "TFT_Item_BFSword",
    equipId: "91811",
    formula: ""
  },
  "反曲之弓": {
    name: "反曲之弓",
    englishName: "TFT_Item_RecurveBow",
    equipId: "91859",
    formula: ""
  },
  "无用大棒": {
    name: "无用大棒",
    englishName: "TFT_Item_NeedlesslyLargeRod",
    equipId: "91851",
    formula: ""
  },
  "女神之泪": {
    name: "女神之泪",
    englishName: "TFT_Item_TearOfTheGoddess",
    equipId: "91874",
    formula: ""
  },
  "锁子甲": {
    name: "锁子甲",
    englishName: "TFT_Item_ChainVest",
    equipId: "91817",
    formula: ""
  },
  "负极斗篷": {
    name: "负极斗篷",
    englishName: "TFT_Item_NegatronCloak",
    equipId: "91852",
    formula: ""
  },
  "巨人腰带": {
    name: "巨人腰带",
    englishName: "TFT_Item_GiantsBelt",
    equipId: "91838",
    formula: ""
  },
  "拳套": {
    name: "拳套",
    englishName: "TFT_Item_SparringGloves",
    equipId: "91865",
    formula: ""
  },
  "金铲铲": {
    name: "金铲铲",
    englishName: "TFT_Item_Spatula",
    equipId: "91866",
    formula: ""
  },
  "金锅锅": {
    name: "金锅锅",
    englishName: "TFT_Item_FryingPan",
    equipId: "91836",
    formula: ""
  },
  // ==========================================
  // Type 2: 标准合成装备 (Standard Completed Items)
  // 公式使用S16的新基础装备ID进行引用。
  // ==========================================
  "死亡之刃": {
    name: "死亡之刃",
    englishName: "TFT_Item_Deathblade",
    equipId: "91820",
    formula: "91811,91811"
  },
  "巨人杀手": {
    name: "巨人杀手",
    englishName: "TFT_Item_MadredsBloodrazor",
    equipId: "91848",
    formula: "91811,91859"
  },
  "海克斯科技枪刃": {
    name: "海克斯科技枪刃",
    englishName: "TFT_Item_HextechGunblade",
    equipId: "91841",
    formula: "91811,91851"
  },
  "朔极之矛": {
    name: "朔极之矛",
    englishName: "TFT_Item_SpearOfShojin",
    equipId: "91867",
    formula: "91811,91874"
  },
  "夜之锋刃": {
    name: "夜之锋刃",
    englishName: "TFT_Item_GuardianAngel",
    equipId: "91839",
    formula: "91811,91817"
  },
  "饮血剑": {
    name: "饮血剑",
    englishName: "TFT_Item_Bloodthirster",
    equipId: "91814",
    formula: "91811,91852"
  },
  "斯特拉克的挑战护手": {
    name: "斯特拉克的挑战护手",
    englishName: "TFT_Item_SteraksGage",
    equipId: "91870",
    formula: "91811,91838"
  },
  "无尽之刃": {
    name: "无尽之刃",
    englishName: "TFT_Item_InfinityEdge",
    equipId: "91842",
    formula: "91811,91865"
  },
  "鬼索的狂暴之刃": {
    name: "鬼索的狂暴之刃",
    englishName: "TFT_Item_GuinsoosRageblade",
    equipId: "91840",
    formula: "91859,91851"
  },
  "虚空之杖": {
    name: "虚空之杖",
    englishName: "TFT_Item_StatikkShiv",
    equipId: "91869",
    formula: "91859,91874"
  },
  "泰坦的坚决": {
    name: "泰坦的坚决",
    englishName: "TFT_Item_TitansResolve",
    equipId: "91877",
    formula: "91817,91859"
  },
  "海妖之怒": {
    name: "海妖之怒",
    englishName: "TFT_Item_RunaansHurricane",
    equipId: "91862",
    formula: "91852,91859"
  },
  "纳什之牙": {
    name: "纳什之牙",
    englishName: "TFT_Item_Leviathan",
    equipId: "91846",
    formula: "91859,91838"
  },
  "最后的轻语": {
    name: "最后的轻语",
    englishName: "TFT_Item_LastWhisper",
    equipId: "91845",
    formula: "91859,91865"
  },
  "灭世者的死亡之帽": {
    name: "灭世者的死亡之帽",
    englishName: "TFT_Item_RabadonsDeathcap",
    equipId: "91856",
    formula: "91851,91851"
  },
  "大天使之杖": {
    name: "大天使之杖",
    englishName: "TFT_Item_ArchangelsStaff",
    equipId: "91776",
    formula: "91851,91874"
  },
  "冕卫": {
    name: "冕卫",
    englishName: "TFT_Item_Crownguard",
    equipId: "91819",
    formula: "91851,91817"
  },
  "离子火花": {
    name: "离子火花",
    englishName: "TFT_Item_IonicSpark",
    equipId: "91843",
    formula: "91851,91852"
  },
  "莫雷洛秘典": {
    name: "莫雷洛秘典",
    englishName: "TFT_Item_Morellonomicon",
    equipId: "91850",
    formula: "91851,91838"
  },
  "珠光护手": {
    name: "珠光护手",
    englishName: "TFT_Item_JeweledGauntlet",
    equipId: "91844",
    formula: "91851,91865"
  },
  "蓝霸符": {
    name: "蓝霸符",
    englishName: "TFT_Item_BlueBuff",
    equipId: "91815",
    formula: "91874,91874"
  },
  "圣盾使的誓约": {
    name: "圣盾使的誓约",
    englishName: "TFT_Item_FrozenHeart",
    equipId: "91835",
    formula: "91874,91817"
  },
  "棘刺背心": {
    name: "棘刺背心",
    englishName: "TFT_Item_BrambleVest",
    equipId: "91816",
    formula: "91817,91817"
  },
  "石像鬼石板甲": {
    name: "石像鬼石板甲",
    englishName: "TFT_Item_GargoyleStoneplate",
    equipId: "91837",
    formula: "91817,91852"
  },
  "日炎斗篷": {
    name: "日炎斗篷",
    englishName: "TFT_Item_RedBuff",
    equipId: "91860",
    formula: "91817,91838"
  },
  "坚定之心": {
    name: "坚定之心",
    englishName: "TFT_Item_NightHarvester",
    equipId: "91853",
    formula: "91817,91865"
  },
  "巨龙之爪": {
    name: "巨龙之爪",
    englishName: "TFT_Item_DragonsClaw",
    equipId: "91831",
    formula: "91852,91852"
  },
  "适应性头盔": {
    name: "适应性头盔",
    englishName: "TFT_Item_AdaptiveHelm",
    equipId: "91774",
    formula: "91852,91874"
  },
  "薄暮法袍": {
    name: "薄暮法袍",
    englishName: "TFT_Item_SpectralGauntlet",
    equipId: "91868",
    formula: "91852,91838"
  },
  "水银": {
    name: "水银",
    englishName: "TFT_Item_Quicksilver",
    equipId: "91855",
    formula: "91865,91852"
  },
  "振奋盔甲": {
    name: "振奋盔甲",
    englishName: "TFT_Item_Redemption",
    equipId: "91861",
    formula: "91874,91838"
  },
  "狂徒铠甲": {
    name: "狂徒铠甲",
    englishName: "TFT_Item_WarmogsArmor",
    equipId: "91881",
    formula: "91838,91838"
  },
  "强袭者的链枷": {
    name: "强袭者的链枷",
    englishName: "TFT_Item_PowerGauntlet",
    equipId: "91854",
    formula: "91838,91865"
  },
  "正义之手": {
    name: "正义之手",
    englishName: "TFT_Item_UnstableConcoction",
    equipId: "91878",
    formula: "91874,91865"
  },
  "窃贼手套": {
    name: "窃贼手套",
    englishName: "TFT_Item_ThiefsGloves",
    equipId: "91875",
    formula: "91865,91865"
  },
  "红霸符": {
    name: "红霸符",
    englishName: "TFT_Item_RapidFireCannon",
    equipId: "91858",
    formula: "91859,91859"
  },
  // ==========================================
  // Type 2/5: S16 纹章 (Emblems)
  // ==========================================
  "金铲铲冠冕": {
    name: "金铲铲冠冕",
    englishName: "TFT_Item_ForceOfNature",
    equipId: "91834",
    formula: "91866,91866"
  },
  "金锅铲冠冕": {
    name: "金锅铲冠冕",
    englishName: "TFT_Item_TacticiansRing",
    equipId: "91872",
    formula: "91866,91836"
  },
  "金锅锅冠冕": {
    name: "金锅锅冠冕",
    englishName: "TFT_Item_TacticiansScepter",
    equipId: "91873",
    formula: "91836,91836"
  },
  "比尔吉沃特纹章": {
    name: "比尔吉沃特纹章",
    englishName: "TFT16_Item_BilgewaterEmblemItem",
    equipId: "91520",
    formula: "91866,91874"
  },
  "斗士纹章": {
    name: "斗士纹章",
    englishName: "TFT16_Item_BrawlerEmblemItem",
    equipId: "91557",
    formula: "91836,91838"
  },
  "护卫纹章": {
    name: "护卫纹章",
    englishName: "TFT16_Item_DefenderEmblemItem",
    equipId: "91558",
    formula: "91836,91817"
  },
  "德玛西亚纹章": {
    name: "德玛西亚纹章",
    englishName: "TFT16_Item_DemaciaEmblemItem",
    equipId: "91559",
    formula: "91866,91817"
  },
  "弗雷尔卓德纹章": {
    name: "弗雷尔卓德纹章",
    englishName: "TFT16_Item_FreljordEmblemItem",
    equipId: "91560",
    formula: "91866,91838"
  },
  "枪手纹章": {
    name: "枪手纹章",
    englishName: "TFT16_Item_GunslingerEmblemItem",
    equipId: "91561",
    formula: ""
  },
  "神谕者纹章": {
    name: "神谕者纹章",
    englishName: "TFT16_Item_InvokerEmblemItem",
    equipId: "91562",
    formula: "91836,91874"
  },
  "艾欧尼亚纹章": {
    name: "艾欧尼亚纹章",
    englishName: "TFT16_Item_IoniaEmblemItem",
    equipId: "91563",
    formula: "91866,91851"
  },
  "以绪塔尔纹章": {
    name: "以绪塔尔纹章",
    englishName: "TFT16_Item_IxtalEmblemItem",
    equipId: "91564",
    formula: ""
  },
  "主宰纹章": {
    name: "主宰纹章",
    englishName: "TFT16_Item_JuggernautEmblemItem",
    equipId: "91565",
    formula: "91836,91852"
  },
  "狙神纹章": {
    name: "狙神纹章",
    englishName: "TFT16_Item_LongshotEmblemItem",
    equipId: "91566",
    formula: ""
  },
  "耀光使纹章": {
    name: "耀光使纹章",
    englishName: "TFT16_Item_MagusEmblemItem",
    equipId: "91567",
    formula: ""
  },
  "诺克萨斯纹章": {
    name: "诺克萨斯纹章",
    englishName: "TFT16_Item_NoxusEmblemItem",
    equipId: "91568",
    formula: "91866,91811"
  },
  "皮尔特沃夫纹章": {
    name: "皮尔特沃夫纹章",
    englishName: "TFT16_Item_PiltoverEmblemItem",
    equipId: "91569",
    formula: ""
  },
  "迅击战士纹章": {
    name: "迅击战士纹章",
    englishName: "TFT16_Item_RapidfireEmblemItem",
    equipId: "91590",
    formula: "91836,91859"
  },
  "裁决战士纹章": {
    name: "裁决战士纹章",
    englishName: "TFT16_Item_SlayerEmblemItem",
    equipId: "91591",
    formula: "91836,91811"
  },
  "法师纹章": {
    name: "法师纹章",
    englishName: "TFT16_Item_SorcererEmblemItem",
    equipId: "91592",
    formula: "91836,91851"
  },
  "征服者纹章": {
    name: "征服者纹章",
    englishName: "TFT16_Item_VanquisherEmblemItem",
    equipId: "91593",
    formula: "91836,91865"
  },
  "虚空纹章": {
    name: "虚空纹章",
    englishName: "TFT16_Item_VoidEmblemItem",
    equipId: "91594",
    formula: "91866,91859"
  },
  "神盾使纹章": {
    name: "神盾使纹章",
    englishName: "TFT16_Item_WardenEmblemItem",
    equipId: "91595",
    formula: ""
  },
  "约德尔人纹章": {
    name: "约德尔人纹章",
    englishName: "TFT16_Item_YordleEmblemItem",
    equipId: "91596",
    formula: "91866,91852"
  },
  "祖安纹章": {
    name: "祖安纹章",
    englishName: "TFT16_Item_ZaunEmblemItem",
    equipId: "91597",
    formula: "91866,91865"
  },
  // ==========================================
  // Type 3: 光明装备 (Radiant Items)
  // ==========================================
  "光明版适应性头盔": {
    name: "光明版适应性头盔",
    englishName: "TFT5_Item_AdaptiveHelmRadiant",
    equipId: "91621",
    formula: ""
  },
  "光明版大天使之杖": {
    name: "光明版大天使之杖",
    englishName: "TFT5_Item_ArchangelsStaffRadiant",
    equipId: "91622",
    formula: ""
  },
  "光明版饮血剑": {
    name: "光明版饮血剑",
    englishName: "TFT5_Item_BloodthirsterRadiant",
    equipId: "91623",
    formula: ""
  },
  "光明版蓝霸符": {
    name: "光明版蓝霸符",
    englishName: "TFT5_Item_BlueBuffRadiant",
    equipId: "91624",
    formula: ""
  },
  "光明版棘刺背心": {
    name: "光明版棘刺背心",
    englishName: "TFT5_Item_BrambleVestRadiant",
    equipId: "91625",
    formula: ""
  },
  "光明版冕卫": {
    name: "光明版冕卫",
    englishName: "TFT5_Item_CrownguardRadiant",
    equipId: "91626",
    formula: ""
  },
  "光明版死亡之刃": {
    name: "光明版死亡之刃",
    englishName: "TFT5_Item_DeathbladeRadiant",
    equipId: "91627",
    formula: ""
  },
  "光明版巨龙之爪": {
    name: "光明版巨龙之爪",
    englishName: "TFT5_Item_DragonsClawRadiant",
    equipId: "91628",
    formula: ""
  },
  "光明版圣盾使的誓约": {
    name: "光明版圣盾使的誓约",
    englishName: "TFT5_Item_FrozenHeartRadiant",
    equipId: "91629",
    formula: ""
  },
  "光明版石像鬼石板甲": {
    name: "光明版石像鬼石板甲",
    englishName: "TFT5_Item_GargoyleStoneplateRadiant",
    equipId: "91630",
    formula: ""
  },
  "光明版巨人杀手": {
    name: "光明版巨人杀手",
    englishName: "TFT5_Item_GiantSlayerRadiant",
    equipId: "91631",
    formula: ""
  },
  "光明版夜之锋刃": {
    name: "光明版夜之锋刃",
    englishName: "TFT5_Item_GuardianAngelRadiant",
    equipId: "91632",
    formula: ""
  },
  "光明版鬼索的狂暴之刃": {
    name: "光明版鬼索的狂暴之刃",
    englishName: "TFT5_Item_GuinsoosRagebladeRadiant",
    equipId: "91633",
    formula: ""
  },
  "光明版正义之手": {
    name: "光明版正义之手",
    englishName: "TFT5_Item_HandOfJusticeRadiant",
    equipId: "91634",
    formula: ""
  },
  "光明版海克斯科技枪刃": {
    name: "光明版海克斯科技枪刃",
    englishName: "TFT5_Item_HextechGunbladeRadiant",
    equipId: "91635",
    formula: ""
  },
  "光明版无尽之刃": {
    name: "光明版无尽之刃",
    englishName: "TFT5_Item_InfinityEdgeRadiant",
    equipId: "91636",
    formula: ""
  },
  "光明版离子火花": {
    name: "光明版离子火花",
    englishName: "TFT5_Item_IonicSparkRadiant",
    equipId: "91637",
    formula: ""
  },
  "光明版珠光护手": {
    name: "光明版珠光护手",
    englishName: "TFT5_Item_JeweledGauntletRadiant",
    equipId: "91638",
    formula: ""
  },
  "光明版最后的轻语": {
    name: "光明版最后的轻语",
    englishName: "TFT5_Item_LastWhisperRadiant",
    equipId: "91639",
    formula: ""
  },
  "光明版纳什之牙": {
    name: "光明版纳什之牙",
    englishName: "TFT5_Item_LeviathanRadiant",
    equipId: "91640",
    formula: ""
  },
  "光明版莫雷洛秘典": {
    name: "光明版莫雷洛秘典",
    englishName: "TFT5_Item_MorellonomiconRadiant",
    equipId: "91641",
    formula: ""
  },
  "光明版坚定之心": {
    name: "光明版坚定之心",
    englishName: "TFT5_Item_NightHarvesterRadiant",
    equipId: "91642",
    formula: ""
  },
  "光明版水银": {
    name: "光明版水银",
    englishName: "TFT5_Item_QuicksilverRadiant",
    equipId: "91643",
    formula: ""
  },
  "光明版灭世者的死亡之帽": {
    name: "光明版灭世者的死亡之帽",
    englishName: "TFT5_Item_RabadonsDeathcapRadiant",
    equipId: "91644",
    formula: ""
  },
  "光明版红霸符": {
    name: "光明版红霸符",
    englishName: "TFT5_Item_RapidFirecannonRadiant",
    equipId: "91645",
    formula: ""
  },
  "光明版振奋盔甲": {
    name: "光明版振奋盔甲",
    englishName: "TFT5_Item_RedemptionRadiant",
    equipId: "91646",
    formula: ""
  },
  "光明版海妖之怒": {
    name: "光明版海妖之怒",
    englishName: "TFT5_Item_RunaansHurricaneRadiant",
    equipId: "91647",
    formula: ""
  },
  "光明版朔极之矛": {
    name: "光明版朔极之矛",
    englishName: "TFT5_Item_SpearOfShojinRadiant",
    equipId: "91648",
    formula: ""
  },
  "光明版薄暮法袍": {
    name: "光明版薄暮法袍",
    englishName: "TFT5_Item_SpectralGauntletRadiant",
    equipId: "91649",
    formula: ""
  },
  "光明版虚空之杖": {
    name: "光明版虚空之杖",
    englishName: "TFT5_Item_StatikkShivRadiant",
    equipId: "91650",
    formula: ""
  },
  "光明版斯特拉克的挑战护手": {
    name: "光明版斯特拉克的挑战护手",
    englishName: "TFT5_Item_SteraksGageRadiant",
    equipId: "91651",
    formula: ""
  },
  "光明版日炎斗篷": {
    name: "光明版日炎斗篷",
    englishName: "TFT5_Item_SunfireCapeRadiant",
    equipId: "91652",
    formula: ""
  },
  "光明版窃贼手套": {
    name: "光明版窃贼手套",
    englishName: "TFT5_Item_ThiefsGlovesRadiant",
    equipId: "91653",
    formula: ""
  },
  "光明版泰坦的坚决": {
    name: "光明版泰坦的坚决",
    englishName: "TFT5_Item_TitansResolveRadiant",
    equipId: "91654",
    formula: ""
  },
  "光明版强袭者的链枷": {
    name: "光明版强袭者的链枷",
    englishName: "TFT5_Item_TrapClawRadiant",
    equipId: "91655",
    formula: ""
  },
  "光明版狂徒铠甲": {
    name: "光明版狂徒铠甲",
    englishName: "TFT5_Item_WarmogsArmorRadiant",
    equipId: "91656",
    formula: ""
  },
  // ==========================================
  // Type 4: S16 特殊/羁绊装备 (Unique Trait Items)
  // ==========================================
  "残酷弯刀": {
    name: "残酷弯刀",
    englishName: "TFT16_Item_Bilgewater_BilgeratCutlass",
    equipId: "91537",
    formula: ""
  },
  "黑市炸药": {
    name: "黑市炸药",
    englishName: "TFT16_Item_Bilgewater_BlackmarketExplosives",
    equipId: "91538",
    formula: ""
  },
  "强盗的骰子": {
    name: "强盗的骰子",
    englishName: "TFT16_Item_Bilgewater_BrigandsDice",
    equipId: "91539",
    formula: ""
  },
  "船长的酿造品": {
    name: "船长的酿造品",
    englishName: "TFT16_Item_Bilgewater_CaptainsBrew",
    equipId: "91540",
    formula: ""
  },
  "亡者的短剑": {
    name: "亡者的短剑",
    englishName: "TFT16_Item_Bilgewater_DeadmansDagger",
    equipId: "91541",
    formula: ""
  },
  "震畏大炮": {
    name: "震畏大炮",
    englishName: "TFT16_Item_Bilgewater_DreadwayCannon",
    equipId: "91542",
    formula: ""
  },
  "大副的燧发枪": {
    name: "大副的燧发枪",
    englishName: "TFT16_Item_Bilgewater_FirstMatesFlintlock",
    equipId: "91547",
    formula: ""
  },
  "酒吧指虎": {
    name: "酒吧指虎",
    englishName: "TFT16_Item_Bilgewater_FreebootersFrock",
    equipId: "91548",
    formula: ""
  },
  "鬼影望远镜": {
    name: "鬼影望远镜",
    englishName: "TFT16_Item_Bilgewater_HauntedSpyglass",
    equipId: "91549",
    formula: ""
  },
  "船长的帽子": {
    name: "船长的帽子",
    englishName: "TFT16_Item_Bilgewater_JollyRoger",
    equipId: "91553",
    formula: ""
  },
  "幸运达布隆金币": {
    name: "幸运达布隆金币",
    englishName: "TFT16_Item_Bilgewater_LuckyEyepatch",
    equipId: "91554",
    formula: ""
  },
  "成堆柑橘": {
    name: "成堆柑橘",
    englishName: "TFT16_Item_Bilgewater_PileOCitrus",
    equipId: "91555",
    formula: ""
  },
  "黑市补货": {
    name: "黑市补货",
    englishName: "TFT16_Item_Bilgewater_ShopRefresh",
    equipId: "91556",
    formula: ""
  },
  "暗裔之盾": {
    name: "暗裔之盾",
    englishName: "TFT16_TheDarkinAegis",
    equipId: "91598",
    formula: ""
  },
  "暗裔之弓": {
    name: "暗裔之弓",
    englishName: "TFT16_TheDarkinBow",
    equipId: "91599",
    formula: ""
  },
  "暗裔之镰": {
    name: "暗裔之镰",
    englishName: "TFT16_TheDarkinScythe",
    equipId: "91600",
    formula: ""
  },
  "暗裔之杖": {
    name: "暗裔之杖",
    englishName: "TFT16_TheDarkinStaff",
    equipId: "91601",
    formula: ""
  },
  // ==========================================
  // Type 6: 奥恩神器 (Ornn Artifacts)
  // 列表中只保留了 S16 资料中标记为 isShow: "1" 的神器
  // ==========================================
  "死亡之蔑": {
    name: "死亡之蔑",
    englishName: "TFT4_Item_OrnnDeathsDefiance",
    equipId: "91613",
    formula: ""
  },
  "永恒凛冬": {
    name: "永恒凛冬",
    englishName: "TFT4_Item_OrnnEternalWinter",
    equipId: "91614",
    formula: ""
  },
  "三相之力": {
    name: "三相之力",
    englishName: "TFT4_Item_OrnnInfinityForce",
    equipId: "91615",
    formula: ""
  },
  "魔蕴": {
    name: "魔蕴",
    englishName: "TFT4_Item_OrnnMuramana",
    equipId: "91616",
    formula: ""
  },
  "黑曜石切割者": {
    name: "黑曜石切割者",
    englishName: "TFT4_Item_OrnnObsidianCleaver",
    equipId: "91617",
    formula: ""
  },
  "兰顿之兆": {
    name: "兰顿之兆",
    englishName: "TFT4_Item_OrnnRanduinsSanctum",
    equipId: "91618",
    formula: ""
  },
  "金币收集者": {
    name: "金币收集者",
    englishName: "TFT4_Item_OrnnTheCollector",
    equipId: "91619",
    formula: ""
  },
  "中娅悖论": {
    name: "中娅悖论",
    englishName: "TFT4_Item_OrnnZhonyasParadox",
    equipId: "91620",
    formula: ""
  },
  "冥火之拥": {
    name: "冥火之拥",
    englishName: "TFT9_Item_OrnnDeathfireGrasp",
    equipId: "91670",
    formula: ""
  },
  "狙击手的专注": {
    name: "狙击手的专注",
    englishName: "TFT9_Item_OrnnHorizonFocus",
    equipId: "91671",
    formula: ""
  },
  "碎舰者": {
    name: "碎舰者",
    englishName: "TFT9_Item_OrnnHullbreaker",
    equipId: "91672",
    formula: ""
  },
  "铁匠手套": {
    name: "铁匠手套",
    englishName: "TFT9_Item_OrnnPrototypeForge",
    equipId: "91673",
    formula: ""
  },
  "诡术师之镜": {
    name: "诡术师之镜",
    englishName: "TFT9_Item_OrnnTrickstersGlass",
    equipId: "91674",
    formula: ""
  },
  "神器锻造器": {
    name: "神器锻造器",
    englishName: "TFT_Assist_ItemArmoryOrnn",
    equipId: "91720",
    formula: ""
  },
  "神器装备": {
    name: "神器装备",
    englishName: "TFT_Assist_RandomOrnnItem",
    equipId: "91730",
    formula: ""
  },
  "黎明圣盾": {
    name: "黎明圣盾",
    englishName: "TFT_Item_Artifact_AegisOfDawn",
    equipId: "91777",
    formula: ""
  },
  "黄昏圣盾": {
    name: "黄昏圣盾",
    englishName: "TFT_Item_Artifact_AegisOfDusk",
    equipId: "91778",
    formula: ""
  },
  "枯萎珠宝": {
    name: "枯萎珠宝",
    englishName: "TFT_Item_Artifact_BlightingJewel",
    equipId: "91779",
    formula: ""
  },
  "帽子饮品": {
    name: "帽子饮品",
    englishName: "TFT_Item_Artifact_CappaJuice",
    equipId: "91780",
    formula: ""
  },
  "黑暗吸血鬼节杖": {
    name: "黑暗吸血鬼节杖",
    englishName: "TFT_Item_Artifact_CursedVampiricScepter",
    equipId: "91781",
    formula: ""
  },
  "黎明核心": {
    name: "黎明核心",
    englishName: "TFT_Item_Artifact_Dawncore",
    equipId: "91782",
    formula: ""
  },
  "永恒契约": {
    name: "永恒契约",
    englishName: "TFT_Item_Artifact_EternalPact",
    equipId: "91783",
    formula: ""
  },
  "鱼骨头": {
    name: "鱼骨头",
    englishName: "TFT_Item_Artifact_Fishbones",
    equipId: "91784",
    formula: ""
  },
  "禁忌雕像": {
    name: "禁忌雕像",
    englishName: "TFT_Item_Artifact_ForbiddenIdol",
    equipId: "91785",
    formula: ""
  },
  "恶火小斧": {
    name: "恶火小斧",
    englishName: "TFT_Item_Artifact_HellfireHatchet",
    equipId: "91786",
    formula: ""
  },
  "视界专注": {
    name: "视界专注",
    englishName: "TFT_Item_Artifact_HorizonFocus",
    equipId: "91787",
    formula: ""
  },
  "激发之匣": {
    name: "激发之匣",
    englishName: "TFT_Item_Artifact_InnervatingLocket",
    equipId: "91788",
    formula: ""
  },
  "次级镜像人格面具": {
    name: "次级镜像人格面具",
    englishName: "TFT_Item_Artifact_LesserMirroredPersona",
    equipId: "91789",
    formula: ""
  },
  "巫妖之祸": {
    name: "巫妖之祸",
    englishName: "TFT_Item_Artifact_LichBane",
    equipId: "91790",
    formula: ""
  },
  "光盾徽章": {
    name: "光盾徽章",
    englishName: "TFT_Item_Artifact_LightshieldCrest",
    equipId: "91791",
    formula: ""
  },
  "卢登的激荡": {
    name: "卢登的激荡",
    englishName: "TFT_Item_Artifact_LudensTempest",
    equipId: "91792",
    formula: ""
  },
  "修复型回响": {
    name: "修复型回响",
    englishName: "TFT_Item_Artifact_MendingEchoes",
    equipId: "91793",
    formula: ""
  },
  "镜像人格面具": {
    name: "镜像人格面具",
    englishName: "TFT_Item_Artifact_MirroredPersona",
    equipId: "91794",
    formula: ""
  },
  "连指手套": {
    name: "连指手套",
    englishName: "TFT_Item_Artifact_Mittens",
    equipId: "91795",
    formula: ""
  },
  "烁刃": {
    name: "烁刃",
    englishName: "TFT_Item_Artifact_NavoriFlickerblades",
    equipId: "91796",
    formula: ""
  },
  "暗行者之爪": {
    name: "暗行者之爪",
    englishName: "TFT_Item_Artifact_ProwlersClaw",
    equipId: "91797",
    formula: ""
  },
  "疾射火炮": {
    name: "疾射火炮",
    englishName: "TFT_Item_Artifact_RapidFirecannon",
    equipId: "91798",
    formula: ""
  },
  "探索者的护臂": {
    name: "探索者的护臂",
    englishName: "TFT_Item_Artifact_SeekersArmguard",
    equipId: "91799",
    formula: ""
  },
  "暗影木偶": {
    name: "暗影木偶",
    englishName: "TFT_Item_Artifact_ShadowPuppet",
    equipId: "91800",
    formula: ""
  },
  "密银黎明": {
    name: "密银黎明",
    englishName: "TFT_Item_Artifact_SilvermereDawn",
    equipId: "91801",
    formula: ""
  },
  "幽魂弯刀": {
    name: "幽魂弯刀",
    englishName: "TFT_Item_Artifact_SpectralCutlass",
    equipId: "91802",
    formula: ""
  },
  "斯塔缇克电刃": {
    name: "斯塔缇克电刃",
    englishName: "TFT_Item_Artifact_StatikkShiv",
    equipId: "91803",
    formula: ""
  },
  "迷离风衣": {
    name: "迷离风衣",
    englishName: "TFT_Item_Artifact_SuspiciousTrenchCoat",
    equipId: "91804",
    formula: ""
  },
  "飞升护符": {
    name: "飞升护符",
    englishName: "TFT_Item_Artifact_TalismanOfAscension",
    equipId: "91805",
    formula: ""
  },
  "顽强不屈": {
    name: "顽强不屈",
    englishName: "TFT_Item_Artifact_TheIndomitable",
    equipId: "91806",
    formula: ""
  },
  "巨型九头蛇": {
    name: "巨型九头蛇",
    englishName: "TFT_Item_Artifact_TitanicHydra",
    equipId: "91807",
    formula: ""
  },
  "无终恨意": {
    name: "无终恨意",
    englishName: "TFT_Item_Artifact_UnendingDespair",
    equipId: "91808",
    formula: ""
  },
  "虚空护手": {
    name: "虚空护手",
    englishName: "TFT_Item_Artifact_VoidGauntlet",
    equipId: "91809",
    formula: ""
  },
  "智慧末刃": {
    name: "智慧末刃",
    englishName: "TFT_Item_Artifact_WitsEnd",
    equipId: "91810",
    formula: ""
  },
  // ==========================================
  // Type 7: 金鳞龙装备 (Shimmerscale Items)
  // ==========================================
  "坚定投资器": {
    name: "坚定投资器",
    englishName: "TFT7_Item_ShimmerscaleDeterminedInvestor",
    equipId: "91659",
    formula: ""
  },
  "钻石之手": {
    name: "钻石之手",
    englishName: "TFT7_Item_ShimmerscaleDiamondHands",
    equipId: "91660",
    formula: ""
  },
  "投机者之刃": {
    name: "投机者之刃",
    englishName: "TFT7_Item_ShimmerscaleGamblersBlade",
    equipId: "91661",
    formula: ""
  },
  "无用大宝石": {
    name: "无用大宝石",
    englishName: "TFT7_Item_ShimmerscaleHeartOfGold",
    equipId: "91663",
    formula: ""
  },
  "大亨之铠": {
    name: "大亨之铠",
    englishName: "TFT7_Item_ShimmerscaleMogulsMail",
    equipId: "91665",
    formula: ""
  },
  "投机者之刃_HR": {
    name: "投机者之刃",
    englishName: "TFT7_Item_ShimmerscaleGamblersBlade_HR",
    equipId: "91662",
    formula: ""
  },
  "无用大宝石_HR": {
    name: "无用大宝石",
    englishName: "TFT7_Item_ShimmerscaleHeartOfGold_HR",
    equipId: "91664",
    formula: ""
  },
  "大亨之铠_HR": {
    name: "大亨之铠",
    englishName: "TFT7_Item_ShimmerscaleMogulsMail_HR",
    equipId: "91666",
    formula: ""
  },
  "德莱文之斧": {
    name: "德莱文之斧",
    englishName: "TFT7_Item_ShimmerscaleDravensAxe",
    equipId: "91418",
    formula: ""
  },
  "贪婪宝珠": {
    name: "贪婪宝珠",
    englishName: "TFT7_Item_ShimmerscaleHighStakes",
    equipId: "91422",
    formula: ""
  },
  "群英冠冕": {
    name: "群英冠冕",
    englishName: "TFT7_Item_ShimmerscaleCrownOfChampions",
    equipId: "91423",
    formula: ""
  },
  // ==========================================
  // Type 8: 辅助装备 (Support Items)
  // ==========================================
  "军团圣盾": {
    name: "军团圣盾",
    englishName: "TFT_Item_AegisOfTheLegion",
    equipId: "9401",
    formula: ""
  },
  "女妖面纱": {
    name: "女妖面纱",
    englishName: "TFT_Item_BansheesVeil",
    equipId: "9402",
    formula: ""
  },
  "殉道美德": {
    name: "殉道美德",
    englishName: "TFT_Item_RadiantVirtue",
    equipId: "9404",
    formula: ""
  },
  "能量圣杯": {
    name: "能量圣杯",
    englishName: "TFT_Item_Chalice",
    equipId: "9405",
    formula: ""
  },
  "钢铁烈阳之匣": {
    name: "钢铁烈阳之匣",
    englishName: "TFT_Item_LocketOfTheIronSolari",
    equipId: "9406",
    formula: ""
  },
  "无用大宝石_8": {
    // 为了不与 Type 7 重复，添加后缀
    name: "无用大宝石",
    englishName: "TFT7_Item_ShimmerscaleHeartOfGold,TFT7_Item_ShimmerscaleHeartOfGold_HR",
    equipId: "9407",
    formula: ""
  },
  "黑曜石切割者_8": {
    // 为了不与 Type 6 重复，添加后缀
    name: "黑曜石切割者",
    englishName: "TFT4_Item_OrnnObsidianCleaver",
    equipId: "9408",
    formula: ""
  },
  "兰顿之兆_8": {
    // 为了不与 Type 6 重复，添加后缀
    name: "兰顿之兆",
    englishName: "TFT4_Item_OrnnRanduinsSanctum",
    equipId: "9409",
    formula: ""
  },
  "静止法衣": {
    name: "静止法衣",
    englishName: "TFT_Item_Shroud",
    equipId: "9410",
    formula: ""
  },
  "基克的先驱": {
    name: "基克的先驱",
    englishName: "TFT_Item_ZekesHerald",
    equipId: "9411",
    formula: ""
  },
  "灵风": {
    name: "灵风",
    englishName: "TFT_Item_Zephyr",
    equipId: "9412",
    formula: ""
  },
  "兹若特传送门_8": {
    // Type 8 辅助装版本
    name: "兹若特传送门",
    englishName: "TFT_Item_TitanicHydra,TFT5_Item_ZzRotPortalRadiant",
    equipId: "9413",
    formula: ""
  },
  "辅助手套": {
    name: "辅助手套",
    englishName: "TFT11_Item_ThiefsGlovesSupport",
    equipId: "91110",
    formula: ""
  },
  "永恒烈焰": {
    name: "永恒烈焰",
    englishName: "TFT_Item_EternalFlame",
    equipId: "91111",
    formula: ""
  },
  "骑士之誓": {
    name: "骑士之誓",
    englishName: "TFT_Item_SupportKnightsVow",
    equipId: "91112",
    formula: ""
  },
  "月石再生器": {
    name: "月石再生器",
    englishName: "TFT_Item_Moonstone",
    equipId: "91113",
    formula: ""
  },
  "恶意": {
    name: "恶意",
    englishName: "TFT_Item_Spite",
    equipId: "91114",
    formula: ""
  },
  "不稳定的财宝箱": {
    name: "不稳定的财宝箱",
    englishName: "TFT_Item_UnstableTreasureChest",
    equipId: "91115",
    formula: ""
  },
  // ==========================================
  // Type 1/2: S15 沿用到 S16 的低 ID 装备 (已在上方 918xx 中包含了大部分重编码，此处添加遗漏的)
  // *注意*: 只有ID小于91xxx, 但isShow: "1"的装备。
  // ==========================================
  "死亡之蔑_T4": {
    // ID 413, 旧版奥恩，但仍标记为可见
    name: "死亡之蔑",
    englishName: "TFT4_Item_OrnnDeathsDefiance",
    equipId: "413",
    formula: ""
  },
  "魔蕴_T4": {
    // ID 414
    name: "魔蕴",
    englishName: "TFT4_Item_OrnnMuramana",
    equipId: "414",
    formula: ""
  },
  "三相之力_T4": {
    // ID 415
    name: "三相之力",
    englishName: "TFT4_Item_OrnnInfinityForce",
    equipId: "415",
    formula: ""
  },
  "金币收集者_T4": {
    // ID 420
    name: "金币收集者",
    englishName: "TFT4_Item_OrnnTheCollector",
    equipId: "420",
    formula: ""
  },
  "中娅悖论_T4": {
    // ID 421
    name: "中娅悖论",
    englishName: "TFT4_Item_OrnnZhonyasParadox",
    equipId: "421",
    formula: ""
  },
  // 注意：基础散件 501-509 和 91163 也在S16数据中被标记为可见，
  // 但为保持S16新ID体系的清晰度，只保留918xx的同名物品。
  "夜之锋刃_T2": {
    // ID 6022, S15合成装
    name: "夜之锋刃",
    englishName: "TFT_Item_GuardianAngel",
    equipId: "6022",
    formula: "501,505"
  },
  "圣盾使的誓约_T2": {
    // ID 7034, S15合成装
    name: "圣盾使的誓约",
    englishName: "TFT_Item_FrozenHeart",
    equipId: "7034",
    formula: "505,504"
  },
  "黯灵龙纹章": {
    // ID 91397
    name: "黯灵龙纹章",
    englishName: "TFT7_Item_DarkflightEmblemItem",
    equipId: "91397",
    formula: "508,505"
  },
  "碧波龙纹章": {
    // ID 91398
    name: "碧波龙纹章",
    englishName: "TFT7_Item_LagoonEmblemItem",
    equipId: "91398",
    formula: "508,509"
  },
  "刺客纹章": {
    // ID 91399
    name: "刺客纹章",
    englishName: "TFT7_Item_AssassinEmblemItem",
    equipId: "91399",
    formula: ""
  },
  "星界龙纹章": {
    // ID 91400
    name: "星界龙纹章",
    englishName: "TFT7_Item_AstralEmblemItem",
    equipId: "91400",
    formula: ""
  },
  "狂刃战士纹章": {
    // ID 91401
    name: "狂刃战士纹章",
    englishName: "TFT7_Item_WarriorEmblemItem",
    equipId: "91401",
    formula: "91163,506"
  },
  "重骑兵纹章": {
    // ID 91402
    name: "重骑兵纹章",
    englishName: "TFT7_Item_CavalierEmblemItem",
    equipId: "91402",
    formula: "91163,505"
  },
  "护卫纹章_T7": {
    // ID 91403
    name: "护卫纹章",
    englishName: "TFT7_Item_GuardianEmblemItem",
    equipId: "91403",
    formula: "91163,509"
  },
  "法师纹章_T7": {
    // ID 91404
    name: "法师纹章",
    englishName: "TFT7_Item_MageEmblemItem",
    equipId: "91404",
    formula: "91163,504"
  },
  "格斗家纹章": {
    // ID 91405
    name: "格斗家纹章",
    englishName: "TFT7_Item_BruiserEmblemItem",
    equipId: "91405",
    formula: "91163,507"
  },
  "幻镜龙纹章": {
    // ID 91406
    name: "幻镜龙纹章",
    englishName: "TFT7_Item_MirageEmblemItem",
    equipId: "91406",
    formula: "508,506"
  },
  "金鳞龙纹章": {
    // ID 91407
    name: "金鳞龙纹章",
    englishName: "TFT7_Item_ShimmerscaleEmblemItem",
    equipId: "91407",
    formula: "508,501"
  },
  "屠龙勇士纹章": {
    // ID 91408
    name: "屠龙勇士纹章",
    englishName: "TFT7_Item_ScalescornEmblemItem",
    equipId: "91408",
    formula: ""
  },
  "风暴龙纹章": {
    // ID 91409
    name: "风暴龙纹章",
    englishName: "TFT7_Item_TempestEmblemItem",
    equipId: "91409",
    formula: "508,502"
  },
  "玉龙纹章": {
    // ID 91410
    name: "玉龙纹章",
    englishName: "TFT7_Item_JadeEmblemItem",
    equipId: "91410",
    formula: "508,504"
  },
  "迅捷射手纹章": {
    // ID 91411
    name: "迅捷射手纹章",
    englishName: "TFT7_Item_SwiftshotEmblemItem",
    equipId: "91411",
    formula: "91163,502"
  },
  "强袭炮手纹章": {
    // ID 91412
    name: "强袭炮手纹章",
    englishName: "TFT7_Item_CannoneerEmblemItem",
    equipId: "91412",
    formula: "91163,501"
  },
  "秘术师纹章": {
    // ID 91413
    name: "秘术师纹章",
    englishName: "TFT7_Item_MysticEmblemItem",
    equipId: "91413",
    formula: ""
  },
  "魔导师纹章": {
    // ID 91414
    name: "魔导师纹章",
    englishName: "TFT7_Item_EvokerEmblemItem",
    equipId: "91414",
    formula: ""
  },
  "冒险家纹章": {
    // ID 91415
    name: "冒险家纹章",
    englishName: "TFT7_Item_GuildEmblemItem",
    equipId: "91415",
    formula: "508,503"
  },
  "神龙尊者纹章": {
    // ID 91416
    name: "神龙尊者纹章",
    englishName: "TFT7_Item_DragonmancerEmblemItem",
    equipId: "91416",
    formula: "91163,503"
  },
  "幽影龙纹章": {
    // ID 91417
    name: "幽影龙纹章",
    englishName: "TFT7_Item_WhispersEmblemItem",
    equipId: "91417",
    formula: "508,507"
  }
};
const _TFT_4_EQUIP_DATA = {
  ...specialEquip,
  // ==========================================
  // Type 1: 基础散件 (Base Items)
  // ==========================================
  "暴风之剑": {
    name: "暴风之剑",
    englishName: "TFT_Item_BFSword",
    equipId: "91811",
    formula: ""
  },
  "锁子甲": {
    name: "锁子甲",
    englishName: "TFT_Item_ChainVest",
    equipId: "91817",
    formula: ""
  },
  "金锅锅": {
    name: "金锅锅",
    englishName: "TFT_Item_FryingPan",
    equipId: "91836",
    formula: ""
  },
  "巨人腰带": {
    name: "巨人腰带",
    englishName: "TFT_Item_GiantsBelt",
    equipId: "91838",
    formula: ""
  },
  "无用大棒": {
    name: "无用大棒",
    englishName: "TFT_Item_NeedlesslyLargeRod",
    equipId: "91851",
    formula: ""
  },
  "负极斗篷": {
    name: "负极斗篷",
    englishName: "TFT_Item_NegatronCloak",
    equipId: "91852",
    formula: ""
  },
  "反曲之弓": {
    name: "反曲之弓",
    englishName: "TFT_Item_RecurveBow",
    equipId: "91859",
    formula: ""
  },
  "拳套": {
    name: "拳套",
    englishName: "TFT_Item_SparringGloves",
    equipId: "91865",
    formula: ""
  },
  "金铲铲": {
    name: "金铲铲",
    englishName: "TFT_Item_Spatula",
    equipId: "91866",
    formula: ""
  },
  "女神之泪": {
    name: "女神之泪",
    englishName: "TFT_Item_TearOfTheGoddess",
    equipId: "91874",
    formula: ""
  },
  // ==========================================
  // Type 2: 标准合成装备 (Standard Completed Items)
  // ==========================================
  "刺客纹章": {
    name: "刺客纹章",
    englishName: "TFT4_Item_AssassinEmblemItem",
    equipId: "91886",
    formula: "91865,91836"
  },
  "斗士纹章": {
    name: "斗士纹章",
    englishName: "TFT4_Item_BrawlerEmblemItem",
    equipId: "91887",
    formula: "91836,91838"
  },
  "腥红之月纹章": {
    name: "腥红之月纹章",
    englishName: "TFT4_Item_CultistEmblemItem",
    equipId: "91888",
    formula: "91817,91866"
  },
  "天神纹章": {
    name: "天神纹章",
    englishName: "TFT4_Item_DivineEmblemItem",
    equipId: "91889",
    formula: "91866,91811"
  },
  "龙魂纹章": {
    name: "龙魂纹章",
    englishName: "TFT4_Item_DragonsoulEmblemItem",
    equipId: "91890",
    formula: "91851,91866"
  },
  "决斗大师纹章": {
    name: "决斗大师纹章",
    englishName: "TFT4_Item_DuelistEmblemItem",
    equipId: "91891",
    formula: "91859,91836"
  },
  "永恒之森纹章": {
    name: "永恒之森纹章",
    englishName: "TFT4_Item_ElderwoodEmblemItem",
    equipId: "91892",
    formula: "91852,91866"
  },
  "玉剑仙纹章": {
    name: "玉剑仙纹章",
    englishName: "TFT4_Item_EnlightenedEmblemItem",
    equipId: "91893",
    formula: "91874,91866"
  },
  "福星纹章": {
    name: "福星纹章",
    englishName: "TFT4_Item_FortuneEmblemItem",
    equipId: "91894",
    formula: "91865,91866"
  },
  "神盾使纹章": {
    name: "神盾使纹章",
    englishName: "TFT4_Item_KeeperEmblemItem",
    equipId: "91896",
    formula: "91852,91836"
  },
  "法师纹章": {
    name: "法师纹章",
    englishName: "TFT4_Item_MageEmblemItem",
    equipId: "91897",
    formula: "91874,91836"
  },
  "战神纹章": {
    name: "战神纹章",
    englishName: "TFT4_Item_SlayerEmblemItem",
    equipId: "91900",
    formula: "91836,91811"
  },
  "灵魂莲华明昼纹章": {
    name: "灵魂莲华明昼纹章",
    englishName: "TFT4_Item_SpiritEmblemItem",
    equipId: "91901",
    formula: "91859,91866"
  },
  "摄魂使纹章": {
    name: "摄魂使纹章",
    englishName: "TFT4_Item_SyphonerEmblemItem",
    equipId: "91902",
    formula: "91851,91836"
  },
  "重装战士纹章": {
    name: "重装战士纹章",
    englishName: "TFT4_Item_VanguardEmblemItem",
    equipId: "91903",
    formula: "91817,91836"
  },
  "三国猛将纹章": {
    name: "三国猛将纹章",
    englishName: "TFT4_Item_WarlordEmblemItem",
    equipId: "91904",
    formula: "91866,91838"
  },
  "适应性头盔": {
    name: "适应性头盔",
    englishName: "TFT_Item_AdaptiveHelm",
    equipId: "91774",
    formula: "91852,91874"
  },
  "大天使之杖": {
    name: "大天使之杖",
    englishName: "TFT_Item_ArchangelsStaff",
    equipId: "91776",
    formula: "91851,91874"
  },
  "饮血剑": {
    name: "饮血剑",
    englishName: "TFT_Item_Bloodthirster",
    equipId: "91814",
    formula: "91811,91852"
  },
  "蓝霸符": {
    name: "蓝霸符",
    englishName: "TFT_Item_BlueBuff",
    equipId: "91815",
    formula: "91874,91874"
  },
  "棘刺背心": {
    name: "棘刺背心",
    englishName: "TFT_Item_BrambleVest",
    equipId: "91816",
    formula: "91817,91817"
  },
  "冕卫": {
    name: "冕卫",
    englishName: "TFT_Item_Crownguard",
    equipId: "91819",
    formula: "91851,91817"
  },
  "死亡之刃": {
    name: "死亡之刃",
    englishName: "TFT_Item_Deathblade",
    equipId: "91820",
    formula: "91811,91811"
  },
  "巨龙之爪": {
    name: "巨龙之爪",
    englishName: "TFT_Item_DragonsClaw",
    equipId: "91831",
    formula: "91852,91852"
  },
  "金铲铲冠冕": {
    name: "金铲铲冠冕",
    englishName: "TFT_Item_ForceOfNature",
    equipId: "91834",
    formula: "91866,91866"
  },
  "圣盾使的誓约": {
    name: "圣盾使的誓约",
    englishName: "TFT_Item_FrozenHeart",
    equipId: "91835",
    formula: "91874,91817"
  },
  "石像鬼石板甲": {
    name: "石像鬼石板甲",
    englishName: "TFT_Item_GargoyleStoneplate",
    equipId: "91837",
    formula: "91817,91852"
  },
  "夜之锋刃": {
    name: "夜之锋刃",
    englishName: "TFT_Item_GuardianAngel",
    equipId: "91839",
    formula: "91811,91817"
  },
  "鬼索的狂暴之刃": {
    name: "鬼索的狂暴之刃",
    englishName: "TFT_Item_GuinsoosRageblade",
    equipId: "91840",
    formula: "91859,91851"
  },
  "海克斯科技枪刃": {
    name: "海克斯科技枪刃",
    englishName: "TFT_Item_HextechGunblade",
    equipId: "91841",
    formula: "91811,91851"
  },
  "无尽之刃": {
    name: "无尽之刃",
    englishName: "TFT_Item_InfinityEdge",
    equipId: "91842",
    formula: "91811,91865"
  },
  "离子火花": {
    name: "离子火花",
    englishName: "TFT_Item_IonicSpark",
    equipId: "91843",
    formula: "91851,91852"
  },
  "珠光护手": {
    name: "珠光护手",
    englishName: "TFT_Item_JeweledGauntlet",
    equipId: "91844",
    formula: "91851,91865"
  },
  "最后的轻语": {
    name: "最后的轻语",
    englishName: "TFT_Item_LastWhisper",
    equipId: "91845",
    formula: "91859,91865"
  },
  "纳什之牙": {
    name: "纳什之牙",
    englishName: "TFT_Item_Leviathan",
    equipId: "91846",
    formula: "91859,91838"
  },
  "巨人杀手": {
    name: "巨人杀手",
    englishName: "TFT_Item_MadredsBloodrazor",
    equipId: "91848",
    formula: "91811,91859"
  },
  "莫雷洛秘典": {
    name: "莫雷洛秘典",
    englishName: "TFT_Item_Morellonomicon",
    equipId: "91850",
    formula: "91851,91838"
  },
  "坚定之心": {
    name: "坚定之心",
    englishName: "TFT_Item_NightHarvester",
    equipId: "91853",
    formula: "91817,91865"
  },
  "强袭者的链枷": {
    name: "强袭者的链枷",
    englishName: "TFT_Item_PowerGauntlet",
    equipId: "91854",
    formula: "91838,91865"
  },
  "水银": {
    name: "水银",
    englishName: "TFT_Item_Quicksilver",
    equipId: "91855",
    formula: "91865,91852"
  },
  "灭世者的死亡之帽": {
    name: "灭世者的死亡之帽",
    englishName: "TFT_Item_RabadonsDeathcap",
    equipId: "91856",
    formula: "91851,91851"
  },
  "红霸符": {
    name: "红霸符",
    englishName: "TFT_Item_RapidFireCannon",
    equipId: "91858",
    formula: "91859,91859"
  },
  "日炎斗篷": {
    name: "日炎斗篷",
    englishName: "TFT_Item_RedBuff",
    equipId: "91860",
    formula: "91817,91838"
  },
  "振奋盔甲": {
    name: "振奋盔甲",
    englishName: "TFT_Item_Redemption",
    equipId: "91861",
    formula: "91874,91838"
  },
  "海妖之怒": {
    name: "海妖之怒",
    englishName: "TFT_Item_RunaansHurricane",
    equipId: "91862",
    formula: "91852,91859"
  },
  "朔极之矛": {
    name: "朔极之矛",
    englishName: "TFT_Item_SpearOfShojin",
    equipId: "91867",
    formula: "91811,91874"
  },
  "薄暮法袍": {
    name: "薄暮法袍",
    englishName: "TFT_Item_SpectralGauntlet",
    equipId: "91868",
    formula: "91852,91838"
  },
  "虚空之杖": {
    name: "虚空之杖",
    englishName: "TFT_Item_StatikkShiv",
    equipId: "91869",
    formula: "91859,91874"
  },
  "斯特拉克的挑战护手": {
    name: "斯特拉克的挑战护手",
    englishName: "TFT_Item_SteraksGage",
    equipId: "91870",
    formula: "91811,91838"
  },
  "金锅铲冠冕": {
    name: "金锅铲冠冕",
    englishName: "TFT_Item_TacticiansRing",
    equipId: "91872",
    formula: "91866,91836"
  },
  "金锅锅冠冕": {
    name: "金锅锅冠冕",
    englishName: "TFT_Item_TacticiansScepter",
    equipId: "91873",
    formula: "91836,91836"
  },
  "窃贼手套": {
    name: "窃贼手套",
    englishName: "TFT_Item_ThiefsGloves",
    equipId: "91875",
    formula: "91865,91865"
  },
  "泰坦的坚决": {
    name: "泰坦的坚决",
    englishName: "TFT_Item_TitansResolve",
    equipId: "91877",
    formula: "91817,91859"
  },
  "正义之手": {
    name: "正义之手",
    englishName: "TFT_Item_UnstableConcoction",
    equipId: "91878",
    formula: "91874,91865"
  },
  "狂徒铠甲": {
    name: "狂徒铠甲",
    englishName: "TFT_Item_WarmogsArmor",
    equipId: "91881",
    formula: "91838,91838"
  },
  // ==========================================
  // Type 3: 光明装备 (Radiant Items)
  // ==========================================
  "光明版适应性头盔": {
    name: "光明版适应性头盔",
    englishName: "TFT5_Item_AdaptiveHelmRadiant",
    equipId: "91621",
    formula: ""
  },
  "光明版大天使之杖": {
    name: "光明版大天使之杖",
    englishName: "TFT5_Item_ArchangelsStaffRadiant",
    equipId: "91622",
    formula: ""
  },
  "光明版饮血剑": {
    name: "光明版饮血剑",
    englishName: "TFT5_Item_BloodthirsterRadiant",
    equipId: "91623",
    formula: ""
  },
  "光明版蓝霸符": {
    name: "光明版蓝霸符",
    englishName: "TFT5_Item_BlueBuffRadiant",
    equipId: "91624",
    formula: ""
  },
  "光明版棘刺背心": {
    name: "光明版棘刺背心",
    englishName: "TFT5_Item_BrambleVestRadiant",
    equipId: "91625",
    formula: ""
  },
  "光明版冕卫": {
    name: "光明版冕卫",
    englishName: "TFT5_Item_CrownguardRadiant",
    equipId: "91626",
    formula: ""
  },
  "光明版死亡之刃": {
    name: "光明版死亡之刃",
    englishName: "TFT5_Item_DeathbladeRadiant",
    equipId: "91627",
    formula: ""
  },
  "光明版巨龙之爪": {
    name: "光明版巨龙之爪",
    englishName: "TFT5_Item_DragonsClawRadiant",
    equipId: "91628",
    formula: ""
  },
  "光明版圣盾使的誓约": {
    name: "光明版圣盾使的誓约",
    englishName: "TFT5_Item_FrozenHeartRadiant",
    equipId: "91629",
    formula: ""
  },
  "光明版石像鬼石板甲": {
    name: "光明版石像鬼石板甲",
    englishName: "TFT5_Item_GargoyleStoneplateRadiant",
    equipId: "91630",
    formula: ""
  },
  "光明版巨人杀手": {
    name: "光明版巨人杀手",
    englishName: "TFT5_Item_GiantSlayerRadiant",
    equipId: "91631",
    formula: ""
  },
  "光明版夜之锋刃": {
    name: "光明版夜之锋刃",
    englishName: "TFT5_Item_GuardianAngelRadiant",
    equipId: "91632",
    formula: ""
  },
  "光明版鬼索的狂暴之刃": {
    name: "光明版鬼索的狂暴之刃",
    englishName: "TFT5_Item_GuinsoosRagebladeRadiant",
    equipId: "91633",
    formula: ""
  },
  "光明版正义之手": {
    name: "光明版正义之手",
    englishName: "TFT5_Item_HandOfJusticeRadiant",
    equipId: "91634",
    formula: ""
  },
  "光明版海克斯科技枪刃": {
    name: "光明版海克斯科技枪刃",
    englishName: "TFT5_Item_HextechGunbladeRadiant",
    equipId: "91635",
    formula: ""
  },
  "光明版无尽之刃": {
    name: "光明版无尽之刃",
    englishName: "TFT5_Item_InfinityEdgeRadiant",
    equipId: "91636",
    formula: ""
  },
  "光明版离子火花": {
    name: "光明版离子火花",
    englishName: "TFT5_Item_IonicSparkRadiant",
    equipId: "91637",
    formula: ""
  },
  "光明版珠光护手": {
    name: "光明版珠光护手",
    englishName: "TFT5_Item_JeweledGauntletRadiant",
    equipId: "91638",
    formula: ""
  },
  "光明版最后的轻语": {
    name: "光明版最后的轻语",
    englishName: "TFT5_Item_LastWhisperRadiant",
    equipId: "91639",
    formula: ""
  },
  "光明版纳什之牙": {
    name: "光明版纳什之牙",
    englishName: "TFT5_Item_LeviathanRadiant",
    equipId: "91640",
    formula: ""
  },
  "光明版莫雷洛秘典": {
    name: "光明版莫雷洛秘典",
    englishName: "TFT5_Item_MorellonomiconRadiant",
    equipId: "91641",
    formula: ""
  },
  "光明版坚定之心": {
    name: "光明版坚定之心",
    englishName: "TFT5_Item_NightHarvesterRadiant",
    equipId: "91642",
    formula: ""
  },
  "光明版水银": {
    name: "光明版水银",
    englishName: "TFT5_Item_QuicksilverRadiant",
    equipId: "91643",
    formula: ""
  },
  "光明版灭世者的死亡之帽": {
    name: "光明版灭世者的死亡之帽",
    englishName: "TFT5_Item_RabadonsDeathcapRadiant",
    equipId: "91644",
    formula: ""
  },
  "光明版红霸符": {
    name: "光明版红霸符",
    englishName: "TFT5_Item_RapidFirecannonRadiant",
    equipId: "91645",
    formula: ""
  },
  "光明版振奋盔甲": {
    name: "光明版振奋盔甲",
    englishName: "TFT5_Item_RedemptionRadiant",
    equipId: "91646",
    formula: ""
  },
  "光明版海妖之怒": {
    name: "光明版海妖之怒",
    englishName: "TFT5_Item_RunaansHurricaneRadiant",
    equipId: "91647",
    formula: ""
  },
  "光明版朔极之矛": {
    name: "光明版朔极之矛",
    englishName: "TFT5_Item_SpearOfShojinRadiant",
    equipId: "91648",
    formula: ""
  },
  "光明版薄暮法袍": {
    name: "光明版薄暮法袍",
    englishName: "TFT5_Item_SpectralGauntletRadiant",
    equipId: "91649",
    formula: ""
  },
  "光明版虚空之杖": {
    name: "光明版虚空之杖",
    englishName: "TFT5_Item_StatikkShivRadiant",
    equipId: "91650",
    formula: ""
  },
  "光明版斯特拉克的挑战护手": {
    name: "光明版斯特拉克的挑战护手",
    englishName: "TFT5_Item_SteraksGageRadiant",
    equipId: "91651",
    formula: ""
  },
  "光明版日炎斗篷": {
    name: "光明版日炎斗篷",
    englishName: "TFT5_Item_SunfireCapeRadiant",
    equipId: "91652",
    formula: ""
  },
  "光明版窃贼手套": {
    name: "光明版窃贼手套",
    englishName: "TFT5_Item_ThiefsGlovesRadiant",
    equipId: "91653",
    formula: ""
  },
  "光明版泰坦的坚决": {
    name: "光明版泰坦的坚决",
    englishName: "TFT5_Item_TitansResolveRadiant",
    equipId: "91654",
    formula: ""
  },
  "光明版强袭者的链枷": {
    name: "光明版强袭者的链枷",
    englishName: "TFT5_Item_TrapClawRadiant",
    equipId: "91655",
    formula: ""
  },
  "光明版狂徒铠甲": {
    name: "光明版狂徒铠甲",
    englishName: "TFT5_Item_WarmogsArmorRadiant",
    equipId: "91656",
    formula: ""
  },
  "兹若特传送门": {
    name: "兹若特传送门",
    englishName: "TFT5_Item_ZzRotPortalRadiant",
    equipId: "91657",
    formula: ""
  },
  // ==========================================
  // Type 4: 特殊道具 (Special Items)
  // ==========================================
  "德玛西亚王冠": {
    name: "德玛西亚王冠",
    englishName: "TFT9_Item_CrownOfDemacia",
    equipId: "91669",
    formula: ""
  },
  // ==========================================
  // Type 6: 奥恩神器 (Ornn Artifacts)
  // ==========================================
  "生命盔甲": {
    name: "生命盔甲",
    englishName: "TFT4_Item_OrnnAnimaVisage",
    equipId: "91898",
    formula: ""
  },
  "死亡之蔑": {
    name: "死亡之蔑",
    englishName: "TFT4_Item_OrnnDeathsDefiance",
    equipId: "91613",
    formula: ""
  },
  "永恒凛冬": {
    name: "永恒凛冬",
    englishName: "TFT4_Item_OrnnEternalWinter",
    equipId: "91614",
    formula: ""
  },
  "三相之力": {
    name: "三相之力",
    englishName: "TFT4_Item_OrnnInfinityForce",
    equipId: "91615",
    formula: ""
  },
  "魔蕴": {
    name: "魔蕴",
    englishName: "TFT4_Item_OrnnMuramana",
    equipId: "91616",
    formula: ""
  },
  "黑曜石切割者": {
    name: "黑曜石切割者",
    englishName: "TFT4_Item_OrnnObsidianCleaver",
    equipId: "91617",
    formula: ""
  },
  "兰顿之兆": {
    name: "兰顿之兆",
    englishName: "TFT4_Item_OrnnRanduinsSanctum",
    equipId: "91618",
    formula: ""
  },
  "胖胖龙的火箭助推铁拳": {
    name: "胖胖龙的火箭助推铁拳",
    englishName: "TFT4_Item_OrnnRocketPropelledFist",
    equipId: "91899",
    formula: ""
  },
  "金币收集者": {
    name: "金币收集者",
    englishName: "TFT4_Item_OrnnTheCollector",
    equipId: "91619",
    formula: ""
  },
  "中娅悖论": {
    name: "中娅悖论",
    englishName: "TFT4_Item_OrnnZhonyasParadox",
    equipId: "91620",
    formula: ""
  },
  "冥火之拥": {
    name: "冥火之拥",
    englishName: "TFT9_Item_OrnnDeathfireGrasp",
    equipId: "91670",
    formula: ""
  },
  "狙击手的专注": {
    name: "狙击手的专注",
    englishName: "TFT9_Item_OrnnHorizonFocus",
    equipId: "91671",
    formula: ""
  },
  "碎舰者": {
    name: "碎舰者",
    englishName: "TFT9_Item_OrnnHullbreaker",
    equipId: "91672",
    formula: ""
  },
  "铁匠手套": {
    name: "铁匠手套",
    englishName: "TFT9_Item_OrnnPrototypeForge",
    equipId: "91673",
    formula: ""
  },
  "诡术师之镜": {
    name: "诡术师之镜",
    englishName: "TFT9_Item_OrnnTrickstersGlass",
    equipId: "91674",
    formula: ""
  },
  "黎明圣盾": {
    name: "黎明圣盾",
    englishName: "TFT_Item_Artifact_AegisOfDawn",
    equipId: "91777",
    formula: ""
  },
  "黄昏圣盾": {
    name: "黄昏圣盾",
    englishName: "TFT_Item_Artifact_AegisOfDusk",
    equipId: "91778",
    formula: ""
  },
  "枯萎珠宝": {
    name: "枯萎珠宝",
    englishName: "TFT_Item_Artifact_BlightingJewel",
    equipId: "91779",
    formula: ""
  },
  "帽子饮品": {
    name: "帽子饮品",
    englishName: "TFT_Item_Artifact_CappaJuice",
    equipId: "91780",
    formula: ""
  },
  "黑暗吸血鬼节杖": {
    name: "黑暗吸血鬼节杖",
    englishName: "TFT_Item_Artifact_CursedVampiricScepter",
    equipId: "91781",
    formula: ""
  },
  "黎明核心": {
    name: "黎明核心",
    englishName: "TFT_Item_Artifact_Dawncore",
    equipId: "91782",
    formula: ""
  },
  "永恒契约": {
    name: "永恒契约",
    englishName: "TFT_Item_Artifact_EternalPact",
    equipId: "91783",
    formula: ""
  },
  "鱼骨头": {
    name: "鱼骨头",
    englishName: "TFT_Item_Artifact_Fishbones",
    equipId: "91784",
    formula: ""
  },
  "禁忌雕像": {
    name: "禁忌雕像",
    englishName: "TFT_Item_Artifact_ForbiddenIdol",
    equipId: "91785",
    formula: ""
  },
  "恶火小斧": {
    name: "恶火小斧",
    englishName: "TFT_Item_Artifact_HellfireHatchet",
    equipId: "91786",
    formula: ""
  },
  "视界专注": {
    name: "视界专注",
    englishName: "TFT_Item_Artifact_HorizonFocus",
    equipId: "91787",
    formula: ""
  },
  "激发之匣": {
    name: "激发之匣",
    englishName: "TFT_Item_Artifact_InnervatingLocket",
    equipId: "91788",
    formula: ""
  },
  "次级镜像人格面具": {
    name: "次级镜像人格面具",
    englishName: "TFT_Item_Artifact_LesserMirroredPersona",
    equipId: "91789",
    formula: ""
  },
  "巫妖之祸": {
    name: "巫妖之祸",
    englishName: "TFT_Item_Artifact_LichBane",
    equipId: "91790",
    formula: ""
  },
  "光盾徽章": {
    name: "光盾徽章",
    englishName: "TFT_Item_Artifact_LightshieldCrest",
    equipId: "91791",
    formula: ""
  },
  "卢登的激荡": {
    name: "卢登的激荡",
    englishName: "TFT_Item_Artifact_LudensTempest",
    equipId: "91792",
    formula: ""
  },
  "修复型回响": {
    name: "修复型回响",
    englishName: "TFT_Item_Artifact_MendingEchoes",
    equipId: "91793",
    formula: ""
  },
  "镜像人格面具": {
    name: "镜像人格面具",
    englishName: "TFT_Item_Artifact_MirroredPersona",
    equipId: "91794",
    formula: ""
  },
  "连指手套": {
    name: "连指手套",
    englishName: "TFT_Item_Artifact_Mittens",
    equipId: "91795",
    formula: ""
  },
  "烁刃": {
    name: "烁刃",
    englishName: "TFT_Item_Artifact_NavoriFlickerblades",
    equipId: "91796",
    formula: ""
  },
  "暗行者之爪": {
    name: "暗行者之爪",
    englishName: "TFT_Item_Artifact_ProwlersClaw",
    equipId: "91797",
    formula: ""
  },
  "疾射火炮": {
    name: "疾射火炮",
    englishName: "TFT_Item_Artifact_RapidFirecannon",
    equipId: "91798",
    formula: ""
  },
  "探索者的护臂": {
    name: "探索者的护臂",
    englishName: "TFT_Item_Artifact_SeekersArmguard",
    equipId: "91799",
    formula: ""
  },
  "暗影木偶": {
    name: "暗影木偶",
    englishName: "TFT_Item_Artifact_ShadowPuppet",
    equipId: "91800",
    formula: ""
  },
  "密银黎明": {
    name: "密银黎明",
    englishName: "TFT_Item_Artifact_SilvermereDawn",
    equipId: "91801",
    formula: ""
  },
  "幽魂弯刀": {
    name: "幽魂弯刀",
    englishName: "TFT_Item_Artifact_SpectralCutlass",
    equipId: "91802",
    formula: ""
  },
  "斯塔缇克电刃": {
    name: "斯塔缇克电刃",
    englishName: "TFT_Item_Artifact_StatikkShiv",
    equipId: "91803",
    formula: ""
  },
  "迷离风衣": {
    name: "迷离风衣",
    englishName: "TFT_Item_Artifact_SuspiciousTrenchCoat",
    equipId: "91804",
    formula: ""
  },
  "飞升护符": {
    name: "飞升护符",
    englishName: "TFT_Item_Artifact_TalismanOfAscension",
    equipId: "91805",
    formula: ""
  },
  "顽强不屈": {
    name: "顽强不屈",
    englishName: "TFT_Item_Artifact_TheIndomitable",
    equipId: "91806",
    formula: ""
  },
  "巨型九头蛇": {
    name: "巨型九头蛇",
    englishName: "TFT_Item_Artifact_TitanicHydra",
    equipId: "91807",
    formula: ""
  },
  "无终恨意": {
    name: "无终恨意",
    englishName: "TFT_Item_Artifact_UnendingDespair",
    equipId: "91808",
    formula: ""
  },
  "虚空护手": {
    name: "虚空护手",
    englishName: "TFT_Item_Artifact_VoidGauntlet",
    equipId: "91809",
    formula: ""
  },
  "智慧末刃": {
    name: "智慧末刃",
    englishName: "TFT_Item_Artifact_WitsEnd",
    equipId: "91810",
    formula: ""
  },
  // ==========================================
  // Type 7: 金鳞龙装备 (Shimmerscale Items)
  // ==========================================
  "坚定投资器": {
    name: "坚定投资器",
    englishName: "TFT7_Item_ShimmerscaleDeterminedInvestor",
    equipId: "91659",
    formula: ""
  },
  "钻石之手": {
    name: "钻石之手",
    englishName: "TFT7_Item_ShimmerscaleDiamondHands",
    equipId: "91660",
    formula: ""
  },
  "投机者之刃": {
    name: "投机者之刃",
    englishName: "TFT7_Item_ShimmerscaleGamblersBlade",
    equipId: "91661",
    formula: ""
  },
  "投机者之刃_HR": {
    name: "投机者之刃",
    englishName: "TFT7_Item_ShimmerscaleGamblersBlade_HR",
    equipId: "91662",
    formula: ""
  },
  "无用大宝石": {
    name: "无用大宝石",
    englishName: "TFT7_Item_ShimmerscaleHeartOfGold",
    equipId: "91663",
    formula: ""
  },
  "无用大宝石_HR": {
    name: "无用大宝石",
    englishName: "TFT7_Item_ShimmerscaleHeartOfGold_HR",
    equipId: "91664",
    formula: ""
  },
  "大亨之铠": {
    name: "大亨之铠",
    englishName: "TFT7_Item_ShimmerscaleMogulsMail",
    equipId: "91665",
    formula: ""
  },
  "大亨之铠_HR": {
    name: "大亨之铠",
    englishName: "TFT7_Item_ShimmerscaleMogulsMail_HR",
    equipId: "91666",
    formula: ""
  }
};
const _TFT_17_EQUIP_DATA = {
  ...specialEquip,
  // ==========================================
  // Type 1: 基础散件 (Base Items) (共 10 个)
  // ==========================================
  "暴风之剑": {
    name: "暴风之剑",
    englishName: "TFT_Item_BFSword",
    equipId: "92506",
    formula: ""
  },
  "锁子甲": {
    name: "锁子甲",
    englishName: "TFT_Item_ChainVest",
    equipId: "92512",
    formula: ""
  },
  "金锅锅": {
    name: "金锅锅",
    englishName: "TFT_Item_FryingPan",
    equipId: "92531",
    formula: ""
  },
  "巨人腰带": {
    name: "巨人腰带",
    englishName: "TFT_Item_GiantsBelt",
    equipId: "92533",
    formula: ""
  },
  "无用大棒": {
    name: "无用大棒",
    englishName: "TFT_Item_NeedlesslyLargeRod",
    equipId: "92547",
    formula: ""
  },
  "负极斗篷": {
    name: "负极斗篷",
    englishName: "TFT_Item_NegatronCloak",
    equipId: "92548",
    formula: ""
  },
  "反曲之弓": {
    name: "反曲之弓",
    englishName: "TFT_Item_RecurveBow",
    equipId: "92555",
    formula: ""
  },
  "拳套": {
    name: "拳套",
    englishName: "TFT_Item_SparringGloves",
    equipId: "92561",
    formula: ""
  },
  "金铲铲": {
    name: "金铲铲",
    englishName: "TFT_Item_Spatula",
    equipId: "92562",
    formula: ""
  },
  "女神之泪": {
    name: "女神之泪",
    englishName: "TFT_Item_TearOfTheGoddess",
    equipId: "92570",
    formula: ""
  },
  // ==========================================
  // Type 2: 标准合成装备 + 羁绊纹章合成装 (Standard Completed + Emblem Items) (共 55 个)
  // ==========================================
  "挑战者纹章": {
    name: "挑战者纹章",
    englishName: "TFT17_Item_ASTraitEmblemItem",
    equipId: "92120",
    formula: "92531,92555"
  },
  "游侠纹章": {
    name: "游侠纹章",
    englishName: "TFT17_Item_AssassinTraitEmblemItem",
    equipId: "92132",
    formula: "92531,92561"
  },
  "木灵族纹章": {
    name: "木灵族纹章",
    englishName: "TFT17_Item_AstronautEmblemItem",
    equipId: "92133",
    formula: "92562,92512"
  },
  "新星特攻队纹章": {
    name: "新星特攻队纹章",
    englishName: "TFT17_Item_DRXEmblemItem",
    equipId: "92134",
    formula: "92562,92561"
  },
  "暗星纹章": {
    name: "暗星纹章",
    englishName: "TFT17_Item_DarkStarEmblemItem",
    equipId: "92135",
    formula: "92562,92506"
  },
  "法官纹章": {
    name: "法官纹章",
    englishName: "TFT17_Item_FavoredEmblemItem",
    equipId: "92136",
    formula: "92562,92548"
  },
  "旅人纹章": {
    name: "旅人纹章",
    englishName: "TFT17_Item_FlexTraitEmblemItem",
    equipId: "92137",
    formula: "92531,92547"
  },
  "斗士纹章": {
    name: "斗士纹章",
    englishName: "TFT17_Item_HPTankEmblemItem",
    equipId: "92138",
    formula: "92531,92533"
  },
  "狂战士纹章": {
    name: "狂战士纹章",
    englishName: "TFT17_Item_MeleeTraitEmblemItem",
    equipId: "92139",
    formula: "92531,92506"
  },
  "海魔人纹章": {
    name: "海魔人纹章",
    englishName: "TFT17_Item_PrimordianEmblemItem",
    equipId: "92143",
    formula: "92562,92533"
  },
  "未来战士纹章": {
    name: "未来战士纹章",
    englishName: "TFT17_Item_PulsefireEmblemItem",
    equipId: "92157",
    formula: "92562,92555"
  },
  "堡垒卫士纹章": {
    name: "堡垒卫士纹章",
    englishName: "TFT17_Item_ResistTankEmblemItem",
    equipId: "92159",
    formula: "92531,92512"
  },
  "重装战士纹章": {
    name: "重装战士纹章",
    englishName: "TFT17_Item_ShieldTankEmblemItem",
    equipId: "92160",
    formula: "92531,92548"
  },
  "太空律动纹章": {
    name: "太空律动纹章",
    englishName: "TFT17_Item_SpaceGrooveEmblemItem",
    equipId: "92161",
    formula: "92562,92570"
  },
  "观星者纹章": {
    name: "观星者纹章",
    englishName: "TFT17_Item_StargazerEmblemItem",
    equipId: "92162",
    formula: "92562,92547"
  },
  "牧羊人纹章": {
    name: "牧羊人纹章",
    englishName: "TFT17_Item_SummonTraitEmblemItem",
    equipId: "92163",
    formula: "92531,92570"
  },
  "适应性头盔": {
    name: "适应性头盔",
    englishName: "TFT_Item_AdaptiveHelm",
    equipId: "92469",
    formula: "92548,92570"
  },
  "大天使之杖": {
    name: "大天使之杖",
    englishName: "TFT_Item_ArchangelsStaff",
    equipId: "92471",
    formula: "92547,92570"
  },
  "饮血剑": {
    name: "饮血剑",
    englishName: "TFT_Item_Bloodthirster",
    equipId: "92509",
    formula: "92506,92548"
  },
  "蓝霸符": {
    name: "蓝霸符",
    englishName: "TFT_Item_BlueBuff",
    equipId: "92510",
    formula: "92570,92570"
  },
  "棘刺背心": {
    name: "棘刺背心",
    englishName: "TFT_Item_BrambleVest",
    equipId: "92511",
    formula: "92512,92512"
  },
  "冕卫": {
    name: "冕卫",
    englishName: "TFT_Item_Crownguard",
    equipId: "92514",
    formula: "92547,92512"
  },
  "死亡之刃": {
    name: "死亡之刃",
    englishName: "TFT_Item_Deathblade",
    equipId: "92515",
    formula: "92506,92506"
  },
  "巨龙之爪": {
    name: "巨龙之爪",
    englishName: "TFT_Item_DragonsClaw",
    equipId: "92526",
    formula: "92548,92548"
  },
  "金铲铲冠冕": {
    name: "金铲铲冠冕",
    englishName: "TFT_Item_ForceOfNature",
    equipId: "92529",
    formula: "92562,92562"
  },
  "圣盾使的誓约": {
    name: "圣盾使的誓约",
    englishName: "TFT_Item_FrozenHeart",
    equipId: "92530",
    formula: "92570,92512"
  },
  "石像鬼石板甲": {
    name: "石像鬼石板甲",
    englishName: "TFT_Item_GargoyleStoneplate",
    equipId: "92532",
    formula: "92512,92548"
  },
  "夜之锋刃": {
    name: "夜之锋刃",
    englishName: "TFT_Item_GuardianAngel",
    equipId: "92535",
    formula: "92506,92512"
  },
  "鬼索的狂暴之刃": {
    name: "鬼索的狂暴之刃",
    englishName: "TFT_Item_GuinsoosRageblade",
    equipId: "92536",
    formula: "92555,92547"
  },
  "海克斯科技枪刃": {
    name: "海克斯科技枪刃",
    englishName: "TFT_Item_HextechGunblade",
    equipId: "92537",
    formula: "92506,92547"
  },
  "无尽之刃": {
    name: "无尽之刃",
    englishName: "TFT_Item_InfinityEdge",
    equipId: "92538",
    formula: "92506,92561"
  },
  "离子火花": {
    name: "离子火花",
    englishName: "TFT_Item_IonicSpark",
    equipId: "92539",
    formula: "92547,92548"
  },
  "珠光护手": {
    name: "珠光护手",
    englishName: "TFT_Item_JeweledGauntlet",
    equipId: "92540",
    formula: "92547,92561"
  },
  "最后的轻语": {
    name: "最后的轻语",
    englishName: "TFT_Item_LastWhisper",
    equipId: "92541",
    formula: "92555,92561"
  },
  "纳什之牙": {
    name: "纳什之牙",
    englishName: "TFT_Item_Leviathan",
    equipId: "92542",
    formula: "92555,92533"
  },
  "巨人杀手": {
    name: "巨人杀手",
    englishName: "TFT_Item_MadredsBloodrazor",
    equipId: "92544",
    formula: "92506,92555"
  },
  "莫雷洛秘典": {
    name: "莫雷洛秘典",
    englishName: "TFT_Item_Morellonomicon",
    equipId: "92546",
    formula: "92547,92533"
  },
  "坚定之心": {
    name: "坚定之心",
    englishName: "TFT_Item_NightHarvester",
    equipId: "92549",
    formula: "92512,92561"
  },
  "强袭者的链枷": {
    name: "强袭者的链枷",
    englishName: "TFT_Item_PowerGauntlet",
    equipId: "92550",
    formula: "92533,92561"
  },
  "水银": {
    name: "水银",
    englishName: "TFT_Item_Quicksilver",
    equipId: "92551",
    formula: "92561,92548"
  },
  "灭世者的死亡之帽": {
    name: "灭世者的死亡之帽",
    englishName: "TFT_Item_RabadonsDeathcap",
    equipId: "92552",
    formula: "92547,92547"
  },
  "红霸符": {
    name: "红霸符",
    englishName: "TFT_Item_RapidFireCannon",
    equipId: "92554",
    formula: "92555,92555"
  },
  "日炎斗篷": {
    name: "日炎斗篷",
    englishName: "TFT_Item_RedBuff",
    equipId: "92556",
    formula: "92512,92533"
  },
  "振奋盔甲": {
    name: "振奋盔甲",
    englishName: "TFT_Item_Redemption",
    equipId: "92557",
    formula: "92570,92533"
  },
  "海妖之怒": {
    name: "海妖之怒",
    englishName: "TFT_Item_RunaansHurricane",
    equipId: "92558",
    formula: "92548,92555"
  },
  "朔极之矛": {
    name: "朔极之矛",
    englishName: "TFT_Item_SpearOfShojin",
    equipId: "92563",
    formula: "92506,92570"
  },
  "薄暮法袍": {
    name: "薄暮法袍",
    englishName: "TFT_Item_SpectralGauntlet",
    equipId: "92564",
    formula: "92548,92533"
  },
  "虚空之杖": {
    name: "虚空之杖",
    englishName: "TFT_Item_StatikkShiv",
    equipId: "92565",
    formula: "92555,92570"
  },
  "斯特拉克的挑战护手": {
    name: "斯特拉克的挑战护手",
    englishName: "TFT_Item_SteraksGage",
    equipId: "92566",
    formula: "92506,92533"
  },
  "金锅铲冠冕": {
    name: "金锅铲冠冕",
    englishName: "TFT_Item_TacticiansRing",
    equipId: "92568",
    formula: "92562,92531"
  },
  "金锅锅冠冕": {
    name: "金锅锅冠冕",
    englishName: "TFT_Item_TacticiansScepter",
    equipId: "92569",
    formula: "92531,92531"
  },
  "窃贼手套": {
    name: "窃贼手套",
    englishName: "TFT_Item_ThiefsGloves",
    equipId: "92571",
    formula: "92561,92561"
  },
  "泰坦的坚决": {
    name: "泰坦的坚决",
    englishName: "TFT_Item_TitansResolve",
    equipId: "92573",
    formula: "92512,92555"
  },
  "正义之手": {
    name: "正义之手",
    englishName: "TFT_Item_UnstableConcoction",
    equipId: "92574",
    formula: "92570,92561"
  },
  "狂徒铠甲": {
    name: "狂徒铠甲",
    englishName: "TFT_Item_WarmogsArmor",
    equipId: "92577",
    formula: "92533,92533"
  },
  // ==========================================
  // Type 3: 光明装备 (Radiant Items) (共 37 个)
  // ==========================================
  "光明版适应性头盔": {
    name: "光明版适应性头盔",
    englishName: "TFT5_Item_AdaptiveHelmRadiant",
    equipId: "92310",
    formula: ""
  },
  "光明版大天使之杖": {
    name: "光明版大天使之杖",
    englishName: "TFT5_Item_ArchangelsStaffRadiant",
    equipId: "92311",
    formula: ""
  },
  "光明版饮血剑": {
    name: "光明版饮血剑",
    englishName: "TFT5_Item_BloodthirsterRadiant",
    equipId: "92312",
    formula: ""
  },
  "光明版蓝霸符": {
    name: "光明版蓝霸符",
    englishName: "TFT5_Item_BlueBuffRadiant",
    equipId: "92313",
    formula: ""
  },
  "光明版棘刺背心": {
    name: "光明版棘刺背心",
    englishName: "TFT5_Item_BrambleVestRadiant",
    equipId: "92314",
    formula: ""
  },
  "光明版冕卫": {
    name: "光明版冕卫",
    englishName: "TFT5_Item_CrownguardRadiant",
    equipId: "92315",
    formula: ""
  },
  "光明版死亡之刃": {
    name: "光明版死亡之刃",
    englishName: "TFT5_Item_DeathbladeRadiant",
    equipId: "92316",
    formula: ""
  },
  "光明版巨龙之爪": {
    name: "光明版巨龙之爪",
    englishName: "TFT5_Item_DragonsClawRadiant",
    equipId: "92317",
    formula: ""
  },
  "光明版圣盾使的誓约": {
    name: "光明版圣盾使的誓约",
    englishName: "TFT5_Item_FrozenHeartRadiant",
    equipId: "92318",
    formula: ""
  },
  "光明版石像鬼石板甲": {
    name: "光明版石像鬼石板甲",
    englishName: "TFT5_Item_GargoyleStoneplateRadiant",
    equipId: "92319",
    formula: ""
  },
  "光明版巨人杀手": {
    name: "光明版巨人杀手",
    englishName: "TFT5_Item_GiantSlayerRadiant",
    equipId: "92320",
    formula: ""
  },
  "光明版夜之锋刃": {
    name: "光明版夜之锋刃",
    englishName: "TFT5_Item_GuardianAngelRadiant",
    equipId: "92321",
    formula: ""
  },
  "光明版鬼索的狂暴之刃": {
    name: "光明版鬼索的狂暴之刃",
    englishName: "TFT5_Item_GuinsoosRagebladeRadiant",
    equipId: "92322",
    formula: ""
  },
  "光明版正义之手": {
    name: "光明版正义之手",
    englishName: "TFT5_Item_HandOfJusticeRadiant",
    equipId: "92323",
    formula: ""
  },
  "光明版海克斯科技枪刃": {
    name: "光明版海克斯科技枪刃",
    englishName: "TFT5_Item_HextechGunbladeRadiant",
    equipId: "92324",
    formula: ""
  },
  "光明版无尽之刃": {
    name: "光明版无尽之刃",
    englishName: "TFT5_Item_InfinityEdgeRadiant",
    equipId: "92325",
    formula: ""
  },
  "光明版离子火花": {
    name: "光明版离子火花",
    englishName: "TFT5_Item_IonicSparkRadiant",
    equipId: "92326",
    formula: ""
  },
  "光明版珠光护手": {
    name: "光明版珠光护手",
    englishName: "TFT5_Item_JeweledGauntletRadiant",
    equipId: "92327",
    formula: ""
  },
  "光明版最后的轻语": {
    name: "光明版最后的轻语",
    englishName: "TFT5_Item_LastWhisperRadiant",
    equipId: "92328",
    formula: ""
  },
  "光明版纳什之牙": {
    name: "光明版纳什之牙",
    englishName: "TFT5_Item_LeviathanRadiant",
    equipId: "92329",
    formula: ""
  },
  "光明版莫雷洛秘典": {
    name: "光明版莫雷洛秘典",
    englishName: "TFT5_Item_MorellonomiconRadiant",
    equipId: "92330",
    formula: ""
  },
  "光明版坚定之心": {
    name: "光明版坚定之心",
    englishName: "TFT5_Item_NightHarvesterRadiant",
    equipId: "92331",
    formula: ""
  },
  "光明版水银": {
    name: "光明版水银",
    englishName: "TFT5_Item_QuicksilverRadiant",
    equipId: "92332",
    formula: ""
  },
  "光明版灭世者的死亡之帽": {
    name: "光明版灭世者的死亡之帽",
    englishName: "TFT5_Item_RabadonsDeathcapRadiant",
    equipId: "92333",
    formula: ""
  },
  "光明版红霸符": {
    name: "光明版红霸符",
    englishName: "TFT5_Item_RapidFirecannonRadiant",
    equipId: "92334",
    formula: ""
  },
  "光明版振奋盔甲": {
    name: "光明版振奋盔甲",
    englishName: "TFT5_Item_RedemptionRadiant",
    equipId: "92335",
    formula: ""
  },
  "光明版海妖之怒": {
    name: "光明版海妖之怒",
    englishName: "TFT5_Item_RunaansHurricaneRadiant",
    equipId: "92336",
    formula: ""
  },
  "光明版朔极之矛": {
    name: "光明版朔极之矛",
    englishName: "TFT5_Item_SpearOfShojinRadiant",
    equipId: "92337",
    formula: ""
  },
  "光明版薄暮法袍": {
    name: "光明版薄暮法袍",
    englishName: "TFT5_Item_SpectralGauntletRadiant",
    equipId: "92338",
    formula: ""
  },
  "光明版虚空之杖": {
    name: "光明版虚空之杖",
    englishName: "TFT5_Item_StatikkShivRadiant",
    equipId: "92339",
    formula: ""
  },
  "光明版斯特拉克的挑战护手": {
    name: "光明版斯特拉克的挑战护手",
    englishName: "TFT5_Item_SteraksGageRadiant",
    equipId: "92340",
    formula: ""
  },
  "光明版日炎斗篷": {
    name: "光明版日炎斗篷",
    englishName: "TFT5_Item_SunfireCapeRadiant",
    equipId: "92341",
    formula: ""
  },
  "光明版窃贼手套": {
    name: "光明版窃贼手套",
    englishName: "TFT5_Item_ThiefsGlovesRadiant",
    equipId: "92342",
    formula: ""
  },
  "光明版泰坦的坚决": {
    name: "光明版泰坦的坚决",
    englishName: "TFT5_Item_TitansResolveRadiant",
    equipId: "92343",
    formula: ""
  },
  "光明版强袭者的链枷": {
    name: "光明版强袭者的链枷",
    englishName: "TFT5_Item_TrapClawRadiant",
    equipId: "92344",
    formula: ""
  },
  "光明版狂徒铠甲": {
    name: "光明版狂徒铠甲",
    englishName: "TFT5_Item_WarmogsArmorRadiant",
    equipId: "92345",
    formula: ""
  },
  "兹若特传送门": {
    name: "兹若特传送门",
    englishName: "TFT5_Item_ZzRotPortalRadiant",
    equipId: "92346",
    formula: ""
  },
  // ==========================================
  // Type 4: 羁绊/特殊装备 (幻灵战队进化装 / 灵能特工改装件 / 神器等) (共 44 个)
  // ==========================================
  "破损原型": {
    name: "破损原型",
    englishName: "TFT17_AnimaSquadItem_Tier0_ClunkyPrototype",
    equipId: "91924",
    formula: ""
  },
  "泄露原型": {
    name: "泄露原型",
    englishName: "TFT17_AnimaSquadItem_Tier0_LeakyPrototype",
    equipId: "91925",
    formula: ""
  },
  "闪光原型": {
    name: "闪光原型",
    englishName: "TFT17_AnimaSquadItem_Tier0_SparkingPrototype",
    equipId: "91926",
    formula: ""
  },
  "附灵飞弹": {
    name: "附灵飞弹",
    englishName: "TFT17_AnimaSquadItem_Tier1_GuidingHex",
    equipId: "91927",
    formula: ""
  },
  "火箭狂潮": {
    name: "火箭狂潮",
    englishName: "TFT17_AnimaSquadItem_Tier1_RocketSwarm",
    equipId: "91928",
    formula: ""
  },
  "无情砍削": {
    name: "无情砍削",
    englishName: "TFT17_AnimaSquadItem_Tier1_SavageSlicer",
    equipId: "91929",
    formula: ""
  },
  "触手重击": {
    name: "触手重击",
    englishName: "TFT17_AnimaSquadItem_Tier1_TentacleSlam",
    equipId: "91930",
    formula: ""
  },
  "歼灭者": {
    name: "歼灭者",
    englishName: "TFT17_AnimaSquadItem_Tier2_Annihilator",
    equipId: "91931",
    formula: ""
  },
  "战兔十字弩": {
    name: "战兔十字弩",
    englishName: "TFT17_AnimaSquadItem_Tier2_BattleBunnyCrossbow",
    equipId: "91932",
    formula: ""
  },
  "旋风切割器": {
    name: "旋风切割器",
    englishName: "TFT17_AnimaSquadItem_Tier2_CyclonicSlicers",
    equipId: "91933",
    formula: ""
  },
  "回响蝠刃": {
    name: "回响蝠刃",
    englishName: "TFT17_AnimaSquadItem_Tier2_EchoingBatblades",
    equipId: "91934",
    formula: ""
  },
  "冰爆护甲": {
    name: "冰爆护甲",
    englishName: "TFT17_AnimaSquadItem_Tier2_IceblastArmor",
    equipId: "91935",
    formula: ""
  },
  "雌狮之怨": {
    name: "雌狮之怨",
    englishName: "TFT17_AnimaSquadItem_Tier2_LionessLament",
    equipId: "91936",
    formula: ""
  },
  "耀光力场": {
    name: "耀光力场",
    englishName: "TFT17_AnimaSquadItem_Tier2_RadiantField",
    equipId: "91937",
    formula: ""
  },
  "炽烈短弓": {
    name: "炽烈短弓",
    englishName: "TFT17_AnimaSquadItem_Tier2_SearingShortbow",
    equipId: "91938",
    formula: ""
  },
  "UwU魔爆炮": {
    name: "UwU魔爆炮",
    englishName: "TFT17_AnimaSquadItem_Tier2_UwuBlaster",
    equipId: "91939",
    formula: ""
  },
  "幻灵启示录": {
    name: "幻灵启示录",
    englishName: "TFT17_AnimaSquadItem_Tier3_Annihilator",
    equipId: "91940",
    formula: ""
  },
  "战兔至尊弩炮": {
    name: "战兔至尊弩炮",
    englishName: "TFT17_AnimaSquadItem_Tier3_BattleBunnyCrossbow",
    equipId: "91941",
    formula: ""
  },
  "不息气旋": {
    name: "不息气旋",
    englishName: "TFT17_AnimaSquadItem_Tier3_CyclonicSlicers",
    equipId: "91942",
    formula: ""
  },
  "薇恩的炫彩战刃": {
    name: "薇恩的炫彩战刃",
    englishName: "TFT17_AnimaSquadItem_Tier3_EchoingBatblades",
    equipId: "91943",
    formula: ""
  },
  "深度冻结": {
    name: "深度冻结",
    englishName: "TFT17_AnimaSquadItem_Tier3_IceblastArmor",
    equipId: "91944",
    formula: ""
  },
  "猛狮之殇": {
    name: "猛狮之殇",
    englishName: "TFT17_AnimaSquadItem_Tier3_LionessLament",
    equipId: "91945",
    formula: ""
  },
  "日蚀之刻": {
    name: "日蚀之刻",
    englishName: "TFT17_AnimaSquadItem_Tier3_RadiantField",
    equipId: "91946",
    formula: ""
  },
  "进化余烬射击": {
    name: "进化余烬射击",
    englishName: "TFT17_AnimaSquadItem_Tier3_SearingShortbow",
    equipId: "91947",
    formula: ""
  },
  "OwO魔爆炮": {
    name: "OwO魔爆炮",
    englishName: "TFT17_AnimaSquadItem_Tier3_UwuBlaster",
    equipId: "91948",
    formula: ""
  },
  "幻灵合体至尊炮": {
    name: "幻灵合体至尊炮",
    englishName: "TFT17_AnimaSquadItem_Tier4_Omniweapon",
    equipId: "91949",
    formula: ""
  },
  "异常突变": {
    name: "异常突变",
    englishName: "TFT17_EkkoOffering_AnomalyItem",
    equipId: "92046",
    formula: ""
  },
  "阿狸的光环": {
    name: "阿狸的光环",
    englishName: "TFT17_Item_Artifact_AhriArtifact",
    equipId: "92122",
    formula: ""
  },
  "艾克的耐心": {
    name: "艾克的耐心",
    englishName: "TFT17_Item_Artifact_EkkoArtifact",
    equipId: "92123",
    formula: ""
  },
  "伊芙琳的本能": {
    name: "伊芙琳的本能",
    englishName: "TFT17_Item_Artifact_EvelynnArtifact",
    equipId: "92124",
    formula: ""
  },
  "凯尔的崇拜": {
    name: "凯尔的崇拜",
    englishName: "TFT17_Item_Artifact_KayleArtifact",
    equipId: "92125",
    formula: ""
  },
  "凯尔的光明崇拜": {
    name: "凯尔的光明崇拜",
    englishName: "TFT17_Item_Artifact_KayleArtifact_Radiant",
    equipId: "92126",
    formula: ""
  },
  "索拉卡的奇迹": {
    name: "索拉卡的奇迹",
    englishName: "TFT17_Item_Artifact_SorakaArtifact",
    equipId: "92127",
    formula: ""
  },
  "锤石的灯笼": {
    name: "锤石的灯笼",
    englishName: "TFT17_Item_Artifact_ThreshLantern",
    equipId: "92128",
    formula: ""
  },
  "韦鲁斯的执念": {
    name: "韦鲁斯的执念",
    englishName: "TFT17_Item_Artifact_VarusArtifact",
    equipId: "92129",
    formula: ""
  },
  "亚索的剑艺": {
    name: "亚索的剑艺",
    englishName: "TFT17_Item_Artifact_YasuoArtifact",
    equipId: "92130",
    formula: ""
  },
  "基克的阴森先驱": {
    name: "基克的阴森先驱",
    englishName: "TFT17_Item_Artifact_ZekesHeraldShadow",
    equipId: "92131",
    formula: ""
  },
  "恶意软件矩阵": {
    name: "恶意软件矩阵",
    englishName: "TFT17_Item_PsyOps_ChemicalCapacitorMod",
    equipId: "92145",
    formula: ""
  },
  "无人机上行链路": {
    name: "无人机上行链路",
    englishName: "TFT17_Item_PsyOps_DroneMod",
    equipId: "92147",
    formula: ""
  },
  "生物质维护器": {
    name: "生物质维护器",
    englishName: "TFT17_Item_PsyOps_GrenadeMod",
    equipId: "92149",
    formula: ""
  },
  "半导体装置": {
    name: "半导体装置",
    englishName: "TFT17_Item_PsyOps_SemiconductorMod",
    equipId: "92151",
    formula: ""
  },
  "共感植入": {
    name: "共感植入",
    englishName: "TFT17_Item_PsyOps_SympatheticImplantMod",
    equipId: "92153",
    formula: ""
  },
  "锁敌光学设备": {
    name: "锁敌光学设备",
    englishName: "TFT17_Item_PsyOps_TargetlockMod",
    equipId: "92155",
    formula: ""
  },
  "德玛西亚王冠": {
    name: "德玛西亚王冠",
    englishName: "TFT9_Item_CrownOfDemacia",
    equipId: "92358",
    formula: ""
  },
  // ==========================================
  // Type 5: 独立纹章 (Emblems) - 部分特殊羁绊纹章 (共 3 个)
  // ==========================================
  "幻灵战队纹章": {
    name: "幻灵战队纹章",
    englishName: "TFT17_Item_AnimaSquadEmblemItem",
    equipId: "92121",
    formula: ""
  },
  "灵能特工纹章": {
    name: "灵能特工纹章",
    englishName: "TFT17_Item_PsyOpsEmblemItem",
    equipId: "92144",
    formula: ""
  },
  "狙神纹章": {
    name: "狙神纹章",
    englishName: "TFT17_Item_RangedTraitEmblemItem",
    equipId: "92158",
    formula: ""
  },
  // ==========================================
  // Type 6: 奥恩神器 (Ornn Artifacts) (共 48 个)
  // ==========================================
  "3费：奥恩": {
    name: "3费：奥恩",
    englishName: "TFT17_ChampionItem_Chosen_Ornn",
    equipId: "92006",
    formula: ""
  },
  "死亡之蔑": {
    name: "死亡之蔑",
    englishName: "TFT4_Item_OrnnDeathsDefiance",
    equipId: "92302",
    formula: ""
  },
  "永恒凛冬": {
    name: "永恒凛冬",
    englishName: "TFT4_Item_OrnnEternalWinter",
    equipId: "92303",
    formula: ""
  },
  "三相之力": {
    name: "三相之力",
    englishName: "TFT4_Item_OrnnInfinityForce",
    equipId: "92304",
    formula: ""
  },
  "魔蕴": {
    name: "魔蕴",
    englishName: "TFT4_Item_OrnnMuramana",
    equipId: "92305",
    formula: ""
  },
  "黑曜石切割者": {
    name: "黑曜石切割者",
    englishName: "TFT4_Item_OrnnObsidianCleaver",
    equipId: "92306",
    formula: ""
  },
  "兰顿之兆": {
    name: "兰顿之兆",
    englishName: "TFT4_Item_OrnnRanduinsSanctum",
    equipId: "92307",
    formula: ""
  },
  "金币收集者": {
    name: "金币收集者",
    englishName: "TFT4_Item_OrnnTheCollector",
    equipId: "92308",
    formula: ""
  },
  "中娅悖论": {
    name: "中娅悖论",
    englishName: "TFT4_Item_OrnnZhonyasParadox",
    equipId: "92309",
    formula: ""
  },
  "冥火之拥": {
    name: "冥火之拥",
    englishName: "TFT9_Item_OrnnDeathfireGrasp",
    equipId: "92359",
    formula: ""
  },
  "狙击手的专注": {
    name: "狙击手的专注",
    englishName: "TFT9_Item_OrnnHorizonFocus",
    equipId: "92360",
    formula: ""
  },
  "碎舰者": {
    name: "碎舰者",
    englishName: "TFT9_Item_OrnnHullbreaker",
    equipId: "92361",
    formula: ""
  },
  "铁匠手套": {
    name: "铁匠手套",
    englishName: "TFT9_Item_OrnnPrototypeForge",
    equipId: "92362",
    formula: ""
  },
  "诡术师之镜": {
    name: "诡术师之镜",
    englishName: "TFT9_Item_OrnnTrickstersGlass",
    equipId: "92363",
    formula: ""
  },
  "黎明圣盾": {
    name: "黎明圣盾",
    englishName: "TFT_Item_Artifact_AegisOfDawn",
    equipId: "92472",
    formula: ""
  },
  "黄昏圣盾": {
    name: "黄昏圣盾",
    englishName: "TFT_Item_Artifact_AegisOfDusk",
    equipId: "92473",
    formula: ""
  },
  "枯萎珠宝": {
    name: "枯萎珠宝",
    englishName: "TFT_Item_Artifact_BlightingJewel",
    equipId: "92474",
    formula: ""
  },
  "帽子饮品": {
    name: "帽子饮品",
    englishName: "TFT_Item_Artifact_CappaJuice",
    equipId: "92475",
    formula: ""
  },
  "黑暗吸血鬼节杖": {
    name: "黑暗吸血鬼节杖",
    englishName: "TFT_Item_Artifact_CursedVampiricScepter",
    equipId: "92476",
    formula: ""
  },
  "黎明核心": {
    name: "黎明核心",
    englishName: "TFT_Item_Artifact_Dawncore",
    equipId: "92477",
    formula: ""
  },
  "永恒契约": {
    name: "永恒契约",
    englishName: "TFT_Item_Artifact_EternalPact",
    equipId: "92478",
    formula: ""
  },
  "鱼骨头": {
    name: "鱼骨头",
    englishName: "TFT_Item_Artifact_Fishbones",
    equipId: "92479",
    formula: ""
  },
  "禁忌雕像": {
    name: "禁忌雕像",
    englishName: "TFT_Item_Artifact_ForbiddenIdol",
    equipId: "92480",
    formula: ""
  },
  "恶火小斧": {
    name: "恶火小斧",
    englishName: "TFT_Item_Artifact_HellfireHatchet",
    equipId: "92481",
    formula: ""
  },
  "视界专注": {
    name: "视界专注",
    englishName: "TFT_Item_Artifact_HorizonFocus",
    equipId: "92482",
    formula: ""
  },
  "激发之匣": {
    name: "激发之匣",
    englishName: "TFT_Item_Artifact_InnervatingLocket",
    equipId: "92483",
    formula: ""
  },
  "次级镜像人格面具": {
    name: "次级镜像人格面具",
    englishName: "TFT_Item_Artifact_LesserMirroredPersona",
    equipId: "92484",
    formula: ""
  },
  "巫妖之祸": {
    name: "巫妖之祸",
    englishName: "TFT_Item_Artifact_LichBane",
    equipId: "92485",
    formula: ""
  },
  "光盾徽章": {
    name: "光盾徽章",
    englishName: "TFT_Item_Artifact_LightshieldCrest",
    equipId: "92486",
    formula: ""
  },
  "卢登的激荡": {
    name: "卢登的激荡",
    englishName: "TFT_Item_Artifact_LudensTempest",
    equipId: "92487",
    formula: ""
  },
  "修复型回响": {
    name: "修复型回响",
    englishName: "TFT_Item_Artifact_MendingEchoes",
    equipId: "92488",
    formula: ""
  },
  "镜像人格面具": {
    name: "镜像人格面具",
    englishName: "TFT_Item_Artifact_MirroredPersona",
    equipId: "92489",
    formula: ""
  },
  "连指手套": {
    name: "连指手套",
    englishName: "TFT_Item_Artifact_Mittens",
    equipId: "92490",
    formula: ""
  },
  "烁刃": {
    name: "烁刃",
    englishName: "TFT_Item_Artifact_NavoriFlickerblades",
    equipId: "92491",
    formula: ""
  },
  "暗行者之爪": {
    name: "暗行者之爪",
    englishName: "TFT_Item_Artifact_ProwlersClaw",
    equipId: "92492",
    formula: ""
  },
  "疾射火炮": {
    name: "疾射火炮",
    englishName: "TFT_Item_Artifact_RapidFirecannon",
    equipId: "92493",
    formula: ""
  },
  "探索者的护臂": {
    name: "探索者的护臂",
    englishName: "TFT_Item_Artifact_SeekersArmguard",
    equipId: "92494",
    formula: ""
  },
  "暗影木偶": {
    name: "暗影木偶",
    englishName: "TFT_Item_Artifact_ShadowPuppet",
    equipId: "92495",
    formula: ""
  },
  "密银黎明": {
    name: "密银黎明",
    englishName: "TFT_Item_Artifact_SilvermereDawn",
    equipId: "92496",
    formula: ""
  },
  "幽魂弯刀": {
    name: "幽魂弯刀",
    englishName: "TFT_Item_Artifact_SpectralCutlass",
    equipId: "92497",
    formula: ""
  },
  "斯塔缇克电刃": {
    name: "斯塔缇克电刃",
    englishName: "TFT_Item_Artifact_StatikkShiv",
    equipId: "92498",
    formula: ""
  },
  "迷离风衣": {
    name: "迷离风衣",
    englishName: "TFT_Item_Artifact_SuspiciousTrenchCoat",
    equipId: "92499",
    formula: ""
  },
  "飞升护符": {
    name: "飞升护符",
    englishName: "TFT_Item_Artifact_TalismanOfAscension",
    equipId: "92500",
    formula: ""
  },
  "顽强不屈": {
    name: "顽强不屈",
    englishName: "TFT_Item_Artifact_TheIndomitable",
    equipId: "92501",
    formula: ""
  },
  "巨型九头蛇": {
    name: "巨型九头蛇",
    englishName: "TFT_Item_Artifact_TitanicHydra",
    equipId: "92502",
    formula: ""
  },
  "无终恨意": {
    name: "无终恨意",
    englishName: "TFT_Item_Artifact_UnendingDespair",
    equipId: "92503",
    formula: ""
  },
  "虚空护手": {
    name: "虚空护手",
    englishName: "TFT_Item_Artifact_VoidGauntlet",
    equipId: "92504",
    formula: ""
  },
  "智慧末刃": {
    name: "智慧末刃",
    englishName: "TFT_Item_Artifact_WitsEnd",
    equipId: "92505",
    formula: ""
  },
  // ==========================================
  // Type 7: 金鳞龙装备 (Shimmerscale Items) (共 5 个)
  // ==========================================
  "坚定投资器": {
    name: "坚定投资器",
    englishName: "TFT7_Item_ShimmerscaleDeterminedInvestor",
    equipId: "92348",
    formula: ""
  },
  "钻石之手": {
    name: "钻石之手",
    englishName: "TFT7_Item_ShimmerscaleDiamondHands",
    equipId: "92349",
    formula: ""
  },
  "投机者之刃": {
    name: "投机者之刃",
    englishName: "TFT7_Item_ShimmerscaleGamblersBlade",
    equipId: "92350",
    formula: ""
  },
  "无用大宝石": {
    name: "无用大宝石",
    englishName: "TFT7_Item_ShimmerscaleHeartOfGold",
    equipId: "92352",
    formula: ""
  },
  "大亨之铠": {
    name: "大亨之铠",
    englishName: "TFT7_Item_ShimmerscaleMogulsMail",
    equipId: "92354",
    formula: ""
  },
  // ==========================================
  // Type support: 辅助装 (Support Items) - 战斗开始时给友军提供增益 (共 11 个)
  // ==========================================
  "军团圣盾": {
    name: "军团圣盾",
    englishName: "TFT_Item_AegisOfTheLegion",
    equipId: "92470",
    formula: ""
  },
  "女妖面纱": {
    name: "女妖面纱",
    englishName: "TFT_Item_BansheesVeil",
    equipId: "92507",
    formula: ""
  },
  "能量圣杯": {
    name: "能量圣杯",
    englishName: "TFT_Item_Chalice",
    equipId: "92513",
    formula: ""
  },
  "永恒烈焰": {
    name: "永恒烈焰",
    englishName: "TFT_Item_EternalFlame",
    equipId: "92528",
    formula: ""
  },
  "钢铁烈阳之匣": {
    name: "钢铁烈阳之匣",
    englishName: "TFT_Item_LocketOfTheIronSolari",
    equipId: "92543",
    formula: ""
  },
  "月石再生器": {
    name: "月石再生器",
    englishName: "TFT_Item_Moonstone",
    equipId: "92545",
    formula: ""
  },
  "殉道美德": {
    name: "殉道美德",
    englishName: "TFT_Item_RadiantVirtue",
    equipId: "92553",
    formula: ""
  },
  "静止法衣": {
    name: "静止法衣",
    englishName: "TFT_Item_Shroud",
    equipId: "92560",
    formula: ""
  },
  "骑士之誓": {
    name: "骑士之誓",
    englishName: "TFT_Item_SupportKnightsVow",
    equipId: "92567",
    formula: ""
  },
  "基克的先驱": {
    name: "基克的先驱",
    englishName: "TFT_Item_ZekesHerald",
    equipId: "92578",
    formula: ""
  },
  "灵风": {
    name: "灵风",
    englishName: "TFT_Item_Zephyr",
    equipId: "92579",
    formula: ""
  }
};
const _TFT_18_EQUIP_DATA = {
  // ==========================================
  // Type 1: 基础散件 (Base Items) (共 10 个)
  // ==========================================
  "暴风大剑": {
    // S18 资源名 DA_Component_BFSword
    name: "暴风大剑",
    englishName: "TFT_Item_BFSword",
    equipId: "93054",
    formula: ""
  },
  "锁子甲": {
    // S18 资源名 DA_Component_ChainVest
    name: "锁子甲",
    englishName: "TFT_Item_ChainVest",
    equipId: "93055",
    formula: ""
  },
  "金锅锅": {
    // S18 资源名 DA_Component_FryingPan
    name: "金锅锅",
    englishName: "TFT_Item_Frying_pan",
    equipId: "93056",
    formula: ""
  },
  "巨人腰带": {
    // S18 资源名 DA_Component_GiantsBelt
    name: "巨人腰带",
    englishName: "TFT_Item_GiantsBelt",
    equipId: "93057",
    formula: ""
  },
  "无用大棒": {
    // S18 资源名 DA_Component_NeedlesslyLargeRod
    name: "无用大棒",
    englishName: "TFT_Item_NeedlesslyLargeRod",
    equipId: "93058",
    formula: ""
  },
  "负极斗篷": {
    // S18 资源名 DA_Component_NegatronCloak
    name: "负极斗篷",
    englishName: "TFT_Item_NegatronCloak",
    equipId: "93059",
    formula: ""
  },
  "反曲之弓": {
    // S18 资源名 DA_Component_RecurveBow
    name: "反曲之弓",
    englishName: "TFT_Item_RecurveBow",
    equipId: "93060",
    formula: ""
  },
  "拳套": {
    // S18 资源名 DA_Component_SparringGloves
    name: "拳套",
    englishName: "TFT_Item_SparringGloves",
    equipId: "93061",
    formula: ""
  },
  "金铲铲": {
    // S18 资源名 DA_Component_Spatula
    name: "金铲铲",
    englishName: "TFT_Item_Spatula",
    equipId: "93062",
    formula: ""
  },
  "女神之泪": {
    // S18 资源名 DA_Component_TearOfTheGoddess
    name: "女神之泪",
    englishName: "TFT_Item_TearOfTheGoddess",
    equipId: "93063",
    formula: ""
  },
  // ==========================================
  // Type 2: 标准合成装备 (Standard Completed Items) (共 39 个)
  // ==========================================
  "适应性头盔": {
    // S18 资源名 DA_AdaptiveHelm
    name: "适应性头盔",
    englishName: "TFT_Item_AdaptiveHelm",
    equipId: "92966",
    formula: "DA_Component_TearOfTheGoddess,DA_Component_NegatronCloak"
  },
  "大天使之杖": {
    // S18 资源名 DA_ArchangelsStaff
    name: "大天使之杖",
    englishName: "TFT_Item_ArchangelsStaff",
    equipId: "92972",
    formula: "DA_Component_NeedlesslyLargeRod,DA_Component_TearOfTheGoddess"
  },
  "饮血剑": {
    // S18 资源名 DA_Bloodthirster
    name: "饮血剑",
    englishName: "TFT_Item_Bloodthirster",
    equipId: "93030",
    formula: "DA_Component_BFSword,DA_Component_NegatronCloak"
  },
  "蓝霸符": {
    // S18 资源名 DA_BlueBuff
    name: "蓝霸符",
    englishName: "TFT_Item_BlueBuff",
    equipId: "93032",
    formula: "DA_Component_TearOfTheGoddess,DA_Component_TearOfTheGoddess"
  },
  "棘刺背心": {
    // S18 资源名 DA_BrambleVest
    name: "棘刺背心",
    englishName: "TFT_Item_BrambleVest",
    equipId: "93040",
    formula: "DA_Component_ChainVest,DA_Component_ChainVest"
  },
  "冕卫": {
    // S18 资源名 DA_Crownguard
    name: "冕卫",
    englishName: "TFT_Item_Crownguard",
    equipId: "93068",
    formula: "DA_Component_NeedlesslyLargeRod,DA_Component_ChainVest"
  },
  "死亡之刃": {
    // S18 资源名 DA_Deathblade
    name: "死亡之刃",
    englishName: "TFT_Item_Deathblade",
    equipId: "93074",
    formula: "DA_Component_BFSword,DA_Component_BFSword"
  },
  "巨龙之爪": {
    // S18 资源名 DA_DragonsClaw
    name: "巨龙之爪",
    englishName: "TFT_Item_DragonsClaw",
    equipId: "93089",
    formula: "DA_Component_NegatronCloak,DA_Component_NegatronCloak"
  },
  "夜之锋刃": {
    // S18 资源名 DA_EdgeOfNight
    name: "夜之锋刃",
    englishName: "TFT_Item_GuardianAngel",
    equipId: "93091",
    formula: "DA_Component_BFSword,DA_Component_ChainVest"
  },
  "薄暮法袍": {
    // S18 资源名 DA_Evenshroud
    name: "薄暮法袍",
    englishName: "TFT_Item_SpectralGauntlet",
    equipId: "93095",
    formula: "DA_Component_NegatronCloak,DA_Component_GiantsBelt"
  },
  "石像鬼石板甲": {
    // S18 资源名 DA_GargoyleStoneplate
    name: "石像鬼石板甲",
    englishName: "TFT_Item_GargoyleStoneplate",
    equipId: "93109",
    formula: "DA_Component_ChainVest,DA_Component_NegatronCloak"
  },
  "巨人杀手": {
    // S18 资源名 DA_GiantSlayer
    name: "巨人杀手",
    englishName: "TFT_Item_MadredsBloodrazor",
    equipId: "93111",
    formula: "DA_Component_RecurveBow,DA_Component_BFSword"
  },
  "鬼索的狂暴之刃": {
    // S18 资源名 DA_GuinsoosRageblade
    name: "鬼索的狂暴之刃",
    englishName: "TFT_Item_GuinsoosRageblade",
    equipId: "93124",
    formula: "DA_Component_RecurveBow,DA_Component_NeedlesslyLargeRod"
  },
  "正义之手": {
    // S18 资源名 DA_HandOfJustice
    name: "正义之手",
    englishName: "TFT_Item_UnstableConcoction",
    equipId: "93128",
    formula: "DA_Component_TearOfTheGoddess,DA_Component_SparringGloves"
  },
  "海克斯科技枪刃": {
    // S18 资源名 DA_HextechGunblade
    name: "海克斯科技枪刃",
    englishName: "TFT_Item_HextechGunblade",
    equipId: "93139",
    formula: "DA_Component_BFSword,DA_Component_NeedlesslyLargeRod"
  },
  "无尽之刃": {
    // S18 资源名 DA_InfinityEdge
    name: "无尽之刃",
    englishName: "TFT_Item_InfinityEdge",
    equipId: "93153",
    formula: "DA_Component_BFSword,DA_Component_SparringGloves"
  },
  "离子火花": {
    // S18 资源名 DA_IonicSpark
    name: "离子火花",
    englishName: "TFT_Item_IonicSpark",
    equipId: "93155",
    formula: "DA_Component_NeedlesslyLargeRod,DA_Component_NegatronCloak"
  },
  "珠光护手": {
    // S18 资源名 DA_JeweledGauntlet
    name: "珠光护手",
    englishName: "TFT_Item_JeweledGauntlet",
    equipId: "93162",
    formula: "DA_Component_SparringGloves,DA_Component_NeedlesslyLargeRod"
  },
  "海妖之怒": {
    // S18 资源名 DA_KrakensFury
    name: "海妖之怒",
    englishName: "TFT_Item_RunaansHurricane",
    equipId: "93176",
    formula: "DA_Component_RecurveBow,DA_Component_NegatronCloak"
  },
  "最后的轻语": {
    // S18 资源名 DA_LastWhisper
    name: "最后的轻语",
    englishName: "TFT_Item_LastWhisper",
    equipId: "93178",
    formula: "DA_Component_RecurveBow,DA_Component_SparringGloves"
  },
  "莫雷洛秘典": {
    // S18 资源名 DA_Morellonomicon
    name: "莫雷洛秘典",
    englishName: "TFT_Item_Morellonomicon",
    equipId: "93209",
    formula: "DA_Component_GiantsBelt,DA_Component_NeedlesslyLargeRod"
  },
  "纳什之牙": {
    // S18 资源名 DA_NashorsTooth
    name: "纳什之牙",
    englishName: "TFT_Item_Leviathan",
    equipId: "93211",
    formula: "DA_Component_RecurveBow,DA_Component_GiantsBelt"
  },
  "圣盾使的誓约": {
    // S18 资源名 DA_ProtectorsVow
    name: "圣盾使的誓约",
    englishName: "TFT_Item_FrozenHeart",
    equipId: "93242",
    formula: "DA_Component_ChainVest,DA_Component_TearOfTheGoddess"
  },
  "水银": {
    // S18 资源名 DA_Quicksilver
    name: "水银",
    englishName: "TFT_Item_Quicksilver",
    equipId: "93246",
    formula: "DA_Component_NegatronCloak,DA_Component_SparringGloves"
  },
  "灭世者的死亡之帽": {
    // S18 资源名 DA_RabadonsDeathcap
    name: "灭世者的死亡之帽",
    englishName: "TFT_Item_RabadonsDeathcap",
    equipId: "93248",
    formula: "DA_Component_NeedlesslyLargeRod,DA_Component_NeedlesslyLargeRod"
  },
  "红霸符": {
    // S18 资源名 DA_RedBuff
    name: "红霸符",
    englishName: "TFT_Item_RapidFireCannon",
    equipId: "93253",
    formula: "DA_Component_RecurveBow,DA_Component_RecurveBow"
  },
  "朔极之矛": {
    // S18 资源名 DA_SpearOfShojin
    name: "朔极之矛",
    englishName: "TFT_Item_SpearOfShojin",
    equipId: "93284",
    formula: "DA_Component_TearOfTheGoddess,DA_Component_BFSword"
  },
  "振奋盔甲": {
    // S18 资源名 DA_SpiritVisage
    name: "振奋盔甲",
    englishName: "TFT_Item_Redemption",
    equipId: "93287",
    formula: "DA_Component_GiantsBelt,DA_Component_TearOfTheGoddess"
  },
  "坚定之心": {
    // S18 资源名 DA_SteadfastHeart
    name: "坚定之心",
    englishName: "TFT_Item_NightHarvester",
    equipId: "93294",
    formula: "DA_Component_ChainVest,DA_Component_SparringGloves"
  },
  "斯特拉克的挑战护手": {
    // S18 资源名 DA_SteraksGage
    name: "斯特拉克的挑战护手",
    englishName: "TFT_Item_SteraksGage",
    equipId: "93298",
    formula: "DA_Component_BFSword,DA_Component_GiantsBelt"
  },
  "强袭者的链枷": {
    // S18 资源名 DA_StrikersFlail
    name: "强袭者的链枷",
    englishName: "TFT_Item_PowerGauntlet",
    equipId: "93300",
    formula: "DA_Component_GiantsBelt,DA_Component_SparringGloves"
  },
  "日炎斗篷": {
    // S18 资源名 DA_SunfireCape
    name: "日炎斗篷",
    englishName: "TFT_Item_RedBuff",
    equipId: "93302",
    formula: "DA_Component_ChainVest,DA_Component_GiantsBelt"
  },
  "金锅铲冠冕": {
    // S18 资源名 DA_TacticiansCape
    name: "金锅铲冠冕",
    englishName: "TFT_Item_TacticiansRing",
    equipId: "93304",
    formula: "DA_Component_Spatula,DA_Component_FryingPan"
  },
  "金铲铲冠冕": {
    // S18 资源名 DA_TacticiansCrown
    name: "金铲铲冠冕",
    englishName: "TFT_Item_ForceOfNature",
    equipId: "93305",
    formula: "DA_Component_Spatula,DA_Component_Spatula"
  },
  "金锅锅冠冕": {
    // S18 资源名 DA_TacticiansShield
    name: "金锅锅冠冕",
    englishName: "TFT_Item_TacticiansScepter",
    equipId: "93306",
    formula: "DA_Component_FryingPan,DA_Component_FryingPan"
  },
  "窃贼手套": {
    // S18 资源名 DA_ThiefsGloves
    name: "窃贼手套",
    englishName: "TFT_Item_ThiefsGloves",
    equipId: "93309",
    formula: "DA_Component_SparringGloves,DA_Component_SparringGloves"
  },
  "泰坦的坚决": {
    // S18 资源名 DA_TitansResolve
    name: "泰坦的坚决",
    englishName: "TFT_Item_TitansResolve",
    equipId: "93321",
    formula: "DA_Component_RecurveBow,DA_Component_ChainVest"
  },
  "虚空之杖": {
    // S18 资源名 DA_VoidStaff
    name: "虚空之杖",
    englishName: "TFT_Item_StatikkShiv",
    equipId: "93332",
    formula: "DA_Component_RecurveBow,DA_Component_TearOfTheGoddess"
  },
  "狂徒铠甲": {
    // S18 资源名 DA_WarmogsArmor
    name: "狂徒铠甲",
    englishName: "TFT_Item_WarmogsArmor",
    equipId: "93334",
    formula: "DA_Component_GiantsBelt,DA_Component_GiantsBelt"
  },
  // ==========================================
  // Type 2 / 5: 羁绊纹章 (Emblems) (共 23 个)
  // ==========================================
  "黑荆棘纹章": {
    name: "黑荆棘纹章",
    englishName: "DA_18_EmblemBlackthorn",
    equipId: "92863",
    formula: "DA_Component_Spatula,DA_Component_GiantsBelt"
  },
  "灵魂莲华纹章": {
    name: "灵魂莲华纹章",
    englishName: "DA_18_EmblemBlossom",
    equipId: "92864",
    formula: "DA_Component_Spatula,DA_Component_NeedlesslyLargeRod"
  },
  "斗士纹章": {
    // S18 资源名 DA_18_EmblemBrawler
    name: "斗士纹章",
    englishName: "TFT17_Item_HPTankEmblemItem",
    equipId: "92865",
    formula: "DA_Component_FryingPan,DA_Component_GiantsBelt"
  },
  "魔女纹章": {
    name: "魔女纹章",
    englishName: "DA_18_EmblemCoven",
    equipId: "92866",
    formula: ""
  },
  "护卫纹章": {
    name: "护卫纹章",
    englishName: "DA_18_EmblemDefender",
    equipId: "92867",
    formula: ""
  },
  "永恒之森纹章": {
    name: "永恒之森纹章",
    englishName: "DA_18_EmblemElderwood",
    equipId: "92868",
    formula: "DA_Component_Spatula,DA_Component_ChainVest"
  },
  "裁决使纹章": {
    name: "裁决使纹章",
    englishName: "DA_18_EmblemExecutioner",
    equipId: "92869",
    formula: "DA_Component_FryingPan,DA_Component_SparringGloves"
  },
  "花仙子纹章": {
    name: "花仙子纹章",
    englishName: "DA_18_EmblemFae",
    equipId: "92870",
    formula: "DA_Component_Spatula,DA_Component_BFSword"
  },
  "绝命花妖纹章": {
    name: "绝命花妖纹章",
    englishName: "DA_18_EmblemFloraFatalis",
    equipId: "92871",
    formula: ""
  },
  "绝命花妖纹章_92872": {
    // S18 资源名 DA_18_EmblemFloraFatalisAugment
    name: "绝命花妖纹章",
    englishName: "DA_18_EmblemFloraFatalis",
    equipId: "92872",
    formula: ""
  },
  "猎人纹章": {
    name: "猎人纹章",
    englishName: "DA_18_EmblemHunter",
    equipId: "92873",
    formula: "DA_Component_FryingPan,DA_Component_BFSword"
  },
  "地狱火纹章": {
    name: "地狱火纹章",
    englishName: "DA_18_EmblemInferno",
    equipId: "92874",
    formula: "DA_Component_Spatula,DA_Component_RecurveBow"
  },
  "神谕纹章": {
    name: "神谕纹章",
    englishName: "DA_18_EmblemInvoker",
    equipId: "92875",
    formula: "DA_Component_FryingPan,DA_Component_TearOfTheGoddess"
  },
  "主宰纹章": {
    name: "主宰纹章",
    englishName: "DA_18_EmblemJuggernaut",
    equipId: "92876",
    formula: ""
  },
  "月蚀骑士纹章": {
    name: "月蚀骑士纹章",
    englishName: "DA_18_EmblemLunar",
    equipId: "92877",
    formula: "DA_Component_Spatula,DA_Component_TearOfTheGoddess"
  },
  "野兽之灵纹章": {
    name: "野兽之灵纹章",
    englishName: "DA_18_EmblemPrimal",
    equipId: "92878",
    formula: "DA_Component_Spatula,DA_Component_SparringGloves"
  },
  "迅捷射手纹章": {
    name: "迅捷射手纹章",
    englishName: "DA_18_EmblemRapidfire",
    equipId: "92879",
    formula: "DA_Component_FryingPan,DA_Component_RecurveBow"
  },
  "狂战士纹章": {
    name: "狂战士纹章",
    englishName: "DA_18_EmblemSlayer",
    equipId: "92880",
    formula: "DA_Component_FryingPan,DA_Component_NegatronCloak"
  },
  "法师纹章": {
    name: "法师纹章",
    englishName: "DA_18_EmblemSpellweaver",
    equipId: "92881",
    formula: "DA_Component_FryingPan,DA_Component_NeedlesslyLargeRod"
  },
  "约德尔人和朋友纹章": {
    name: "约德尔人和朋友纹章",
    englishName: "DA_18_EmblemSprykin",
    equipId: "92882",
    formula: "DA_Component_Spatula,DA_Component_NegatronCloak"
  },
  "重装战士纹章": {
    // S18 资源名 DA_18_EmblemVanguard
    name: "重装战士纹章",
    englishName: "TFT17_Item_ShieldTankEmblemItem",
    equipId: "92883",
    formula: "DA_Component_FryingPan,DA_Component_ChainVest"
  },
  "幻影纹章": {
    name: "幻影纹章",
    englishName: "DA_PhantomEmblem18",
    equipId: "93226",
    formula: ""
  },
  "幻影纹章_93227": {
    // S18 资源名 DA_PhantomEmblemUpgrade18
    name: "幻影纹章",
    englishName: "DA_PhantomEmblem18",
    equipId: "93227",
    formula: ""
  },
  // ==========================================
  // Type 3: 光明装备 (Radiant Items) (共 42 个)
  // ==========================================
  "光明化": {
    name: "光明化",
    englishName: "DA_18_Radiantize",
    equipId: "92940",
    formula: ""
  },
  "光明化_92941": {
    // S18 资源名 DA_18_Radiantize_Upgrade
    name: "光明化",
    englishName: "DA_18_Radiantize",
    equipId: "92941",
    formula: ""
  },
  "光明版适应性头盔": {
    // S18 资源名 DA_AdaptiveHelm_Radiant
    name: "光明版适应性头盔",
    englishName: "TFT5_Item_AdaptiveHelmRadiant",
    equipId: "92967",
    formula: ""
  },
  "光明版大天使之杖": {
    // S18 资源名 DA_ArchangelsStaffRadiant
    name: "光明版大天使之杖",
    englishName: "TFT5_Item_ArchangelsStaffRadiant",
    equipId: "92973",
    formula: ""
  },
  "光明版爆炸药水": {
    name: "光明版爆炸药水",
    englishName: "DA_BlastPotion18_Radiant",
    equipId: "93023",
    formula: ""
  },
  "光明版饮血剑": {
    // S18 资源名 DA_BloodthirsterRadiant
    name: "光明版饮血剑",
    englishName: "TFT5_Item_BloodthirsterRadiant",
    equipId: "93031",
    formula: ""
  },
  "光明版蓝霸符": {
    // S18 资源名 DA_BlueBuffRadiant
    name: "光明版蓝霸符",
    englishName: "TFT5_Item_BlueBuffRadiant",
    equipId: "93033",
    formula: ""
  },
  "光明版棘刺背心": {
    // S18 资源名 DA_BrambleVestRadiant
    name: "光明版棘刺背心",
    englishName: "TFT5_Item_BrambleVestRadiant",
    equipId: "93041",
    formula: ""
  },
  "光明版冕卫": {
    // S18 资源名 DA_CrownguardRadiant
    name: "光明版冕卫",
    englishName: "TFT5_Item_CrownguardRadiant",
    equipId: "93069",
    formula: ""
  },
  "光明版死亡之刃": {
    // S18 资源名 DA_DeathbladeRadiant
    name: "光明版死亡之刃",
    englishName: "TFT5_Item_DeathbladeRadiant",
    equipId: "93075",
    formula: ""
  },
  "光明版巨龙之爪": {
    // S18 资源名 DA_DragonsClawRadiant
    name: "光明版巨龙之爪",
    englishName: "TFT5_Item_DragonsClawRadiant",
    equipId: "93090",
    formula: ""
  },
  "光明版夜之锋刃": {
    // S18 资源名 DA_EdgeOfNightRadiant
    name: "光明版夜之锋刃",
    englishName: "TFT5_Item_GuardianAngelRadiant",
    equipId: "93092",
    formula: ""
  },
  "光明版薄暮法袍": {
    // S18 资源名 DA_EvenshroudRadiant
    name: "光明版薄暮法袍",
    englishName: "TFT5_Item_SpectralGauntletRadiant",
    equipId: "93096",
    formula: ""
  },
  "光明版石像鬼石板甲": {
    // S18 资源名 DA_GargoyleStoneplate_Radiant
    name: "光明版石像鬼石板甲",
    englishName: "TFT5_Item_GargoyleStoneplateRadiant",
    equipId: "93110",
    formula: ""
  },
  "光明版巨人杀手": {
    // S18 资源名 DA_GiantSlayer_Radiant
    name: "光明版巨人杀手",
    englishName: "TFT5_Item_GiantSlayerRadiant",
    equipId: "93112",
    formula: ""
  },
  "光明版鬼索的狂暴之刃": {
    // S18 资源名 DA_GuinsoosRagebladeRadiant
    name: "光明版鬼索的狂暴之刃",
    englishName: "TFT5_Item_GuinsoosRagebladeRadiant",
    equipId: "93125",
    formula: ""
  },
  "光明版正义之手": {
    // S18 资源名 DA_HandOfJusticeRadiant
    name: "光明版正义之手",
    englishName: "TFT5_Item_HandOfJusticeRadiant",
    equipId: "93129",
    formula: ""
  },
  "光明版生命药水": {
    name: "光明版生命药水",
    englishName: "DA_HealthPotion18_Radiant",
    equipId: "93133",
    formula: ""
  },
  "光明版海克斯科技枪刃": {
    // S18 资源名 DA_HextechGunbladeRadiant
    name: "光明版海克斯科技枪刃",
    englishName: "TFT5_Item_HextechGunbladeRadiant",
    equipId: "93140",
    formula: ""
  },
  "光明版无尽之刃": {
    // S18 资源名 DA_InfinityEdgeRadiant
    name: "光明版无尽之刃",
    englishName: "TFT5_Item_InfinityEdgeRadiant",
    equipId: "93154",
    formula: ""
  },
  "光明版离子火花": {
    // S18 资源名 DA_IonicSparkRadiant
    name: "光明版离子火花",
    englishName: "TFT5_Item_IonicSparkRadiant",
    equipId: "93156",
    formula: ""
  },
  "光明版珠光护手": {
    // S18 资源名 DA_JeweledGauntletRadiant
    name: "光明版珠光护手",
    englishName: "TFT5_Item_JeweledGauntletRadiant",
    equipId: "93163",
    formula: ""
  },
  "光明版海妖之怒": {
    // S18 资源名 DA_KrakensFury_Radiant
    name: "光明版海妖之怒",
    englishName: "TFT5_Item_RunaansHurricaneRadiant",
    equipId: "93177",
    formula: ""
  },
  "光明版最后的轻语": {
    // S18 资源名 DA_LastWhisperRadiant
    name: "光明版最后的轻语",
    englishName: "TFT5_Item_LastWhisperRadiant",
    equipId: "93179",
    formula: ""
  },
  "光明版法力药水": {
    name: "光明版法力药水",
    englishName: "DA_ManaPotion18_Radiant",
    equipId: "93193",
    formula: ""
  },
  "光明版莫雷洛秘典": {
    // S18 资源名 DA_MorellonomiconRadiant
    name: "光明版莫雷洛秘典",
    englishName: "TFT5_Item_MorellonomiconRadiant",
    equipId: "93210",
    formula: ""
  },
  "光明版纳什之牙": {
    // S18 资源名 DA_NashorsToothRadiant
    name: "光明版纳什之牙",
    englishName: "TFT5_Item_LeviathanRadiant",
    equipId: "93212",
    formula: ""
  },
  "光明版圣盾使的誓约": {
    // S18 资源名 DA_ProtectorsVowRadiant
    name: "光明版圣盾使的誓约",
    englishName: "TFT5_Item_FrozenHeartRadiant",
    equipId: "93243",
    formula: ""
  },
  "光明版水银": {
    // S18 资源名 DA_QuicksilverRadiant
    name: "光明版水银",
    englishName: "TFT5_Item_QuicksilverRadiant",
    equipId: "93247",
    formula: ""
  },
  "光明版灭世者的死亡之帽": {
    // S18 资源名 DA_RabadonsDeathcap_Radiant
    name: "光明版灭世者的死亡之帽",
    englishName: "TFT5_Item_RabadonsDeathcapRadiant",
    equipId: "93249",
    formula: ""
  },
  "光明版幸运装备宝箱": {
    name: "光明版幸运装备宝箱",
    englishName: "DA_RadiantLuckyItemChest",
    equipId: "93250",
    formula: ""
  },
  "光明版红霸符": {
    // S18 资源名 DA_RedBuffRadiant
    name: "光明版红霸符",
    englishName: "TFT5_Item_RapidFirecannonRadiant",
    equipId: "93254",
    formula: ""
  },
  "光明版朔极之矛": {
    // S18 资源名 DA_SpearOfShojinRadiant
    name: "光明版朔极之矛",
    englishName: "TFT5_Item_SpearOfShojinRadiant",
    equipId: "93285",
    formula: ""
  },
  "光明版振奋盔甲": {
    // S18 资源名 DA_SpiritVisage_Radiant
    name: "光明版振奋盔甲",
    englishName: "TFT5_Item_RedemptionRadiant",
    equipId: "93288",
    formula: ""
  },
  "光明版坚定之心": {
    // S18 资源名 DA_SteadfastHeartRadiant
    name: "光明版坚定之心",
    englishName: "TFT5_Item_NightHarvesterRadiant",
    equipId: "93295",
    formula: ""
  },
  "光明版斯特拉克的挑战护手": {
    // S18 资源名 DA_SteraksGageRadiant
    name: "光明版斯特拉克的挑战护手",
    englishName: "TFT5_Item_SteraksGageRadiant",
    equipId: "93299",
    formula: ""
  },
  "光明版强袭者的链枷": {
    // S18 资源名 DA_StrikersFlailRadiant
    name: "光明版强袭者的链枷",
    englishName: "TFT5_Item_TrapClawRadiant",
    equipId: "93301",
    formula: ""
  },
  "光明版日炎斗篷": {
    // S18 资源名 DA_SunfireCape_Radiant
    name: "光明版日炎斗篷",
    englishName: "TFT5_Item_SunfireCapeRadiant",
    equipId: "93303",
    formula: ""
  },
  "光明版窃贼手套": {
    // S18 资源名 DA_ThiefsGlovesRadiant
    name: "光明版窃贼手套",
    englishName: "TFT5_Item_ThiefsGlovesRadiant",
    equipId: "93310",
    formula: ""
  },
  "光明版泰坦的坚决": {
    // S18 资源名 DA_TitansResolve_Radiant
    name: "光明版泰坦的坚决",
    englishName: "TFT5_Item_TitansResolveRadiant",
    equipId: "93322",
    formula: ""
  },
  "光明版虚空之杖": {
    name: "光明版虚空之杖",
    englishName: "DA_VoidStaffRadiant",
    equipId: "93333",
    formula: ""
  },
  "光明版狂徒铠甲": {
    // S18 资源名 DA_WarmogsArmorRadiant
    name: "光明版狂徒铠甲",
    englishName: "TFT5_Item_WarmogsArmorRadiant",
    equipId: "93335",
    formula: ""
  },
  // ==========================================
  // Type 6 / 7: 奥恩神器 / 金鳞龙装备 (Artifacts) (共 31 个)
  // ==========================================
  "黎明圣盾": {
    name: "黎明圣盾",
    englishName: "DA_Artifact_AegisOfDawn",
    equipId: "92975",
    formula: ""
  },
  "黄昏圣盾": {
    name: "黄昏圣盾",
    englishName: "DA_Artifact_AegisOfDusk",
    equipId: "92976",
    formula: ""
  },
  "枯萎珠宝": {
    // S18 资源名 DA_Artifact_BlightingJewel
    name: "枯萎珠宝",
    englishName: "TFT_Item_Artifact_BlightingJewel",
    equipId: "92977",
    formula: ""
  },
  "黎明核心": {
    // S18 资源名 DA_Artifact_Dawncore
    name: "黎明核心",
    englishName: "TFT_Item_Artifact_Dawncore",
    equipId: "92978",
    formula: ""
  },
  "死亡之蔑": {
    // S18 资源名 DA_Artifact_DeathsDefiance
    name: "死亡之蔑",
    englishName: "TFT4_Item_OrnnDeathsDefiance",
    equipId: "92979",
    formula: ""
  },
  "永恒契约": {
    name: "永恒契约",
    englishName: "DA_Artifact_EternalPact",
    equipId: "92980",
    formula: ""
  },
  "鱼骨头": {
    // S18 资源名 DA_Artifact_Fishbones
    name: "鱼骨头",
    englishName: "TFT_Item_Artifact_Fishbones",
    equipId: "92981",
    formula: ""
  },
  "禁忌雕像": {
    name: "禁忌雕像",
    englishName: "DA_Artifact_ForbiddenIdol",
    equipId: "92982",
    formula: ""
  },
  "投机者之刃": {
    // S18 资源名 DA_Artifact_GamblersBlade
    name: "投机者之刃",
    englishName: "TFT7_Item_ShimmerscaleGamblersBlade",
    equipId: "92983",
    formula: ""
  },
  "金币收集者": {
    // S18 资源名 DA_Artifact_GoldCollector
    name: "金币收集者",
    englishName: "TFT4_Item_OrnnTheCollector",
    equipId: "92984",
    formula: ""
  },
  "恶火小斧": {
    name: "恶火小斧",
    englishName: "DA_Artifact_HellfireHatchet",
    equipId: "92985",
    formula: ""
  },
  "视界专注": {
    // S18 资源名 DA_Artifact_HorizonFocus
    name: "视界专注",
    englishName: "TFT_Item_Artifact_HorizonFocus",
    equipId: "92986",
    formula: ""
  },
  "碎舰者": {
    // S18 资源名 DA_Artifact_Hullcrusher
    name: "碎舰者",
    englishName: "TFT9_Item_OrnnHullbreaker",
    equipId: "92987",
    formula: ""
  },
  "三相之力": {
    // S18 资源名 DA_Artifact_InfinityForce
    name: "三相之力",
    englishName: "TFT4_Item_OrnnInfinityForce",
    equipId: "92988",
    formula: ""
  },
  "巫妖之祸": {
    // S18 资源名 DA_Artifact_LichBane
    name: "巫妖之祸",
    englishName: "TFT_Item_Artifact_LichBane",
    equipId: "92989",
    formula: ""
  },
  "光盾徽章": {
    // S18 资源名 DA_Artifact_LightshieldCrest
    name: "光盾徽章",
    englishName: "TFT_Item_Artifact_LightshieldCrest",
    equipId: "92990",
    formula: ""
  },
  "卢登的激荡": {
    name: "卢登的激荡",
    englishName: "DA_Artifact_LudensTempest",
    equipId: "92991",
    formula: ""
  },
  "魔蕴": {
    // S18 资源名 DA_Artifact_Manazane
    name: "魔蕴",
    englishName: "TFT4_Item_OrnnMuramana",
    equipId: "92992",
    formula: ""
  },
  "连指手套": {
    // S18 资源名 DA_Artifact_Mittens
    name: "连指手套",
    englishName: "TFT_Item_Artifact_Mittens",
    equipId: "92993",
    formula: ""
  },
  "大亨之铠": {
    // S18 资源名 DA_Artifact_MogulsMail
    name: "大亨之铠",
    englishName: "TFT7_Item_ShimmerscaleMogulsMail",
    equipId: "92994",
    formula: ""
  },
  "烁刃": {
    // S18 资源名 DA_Artifact_NavoriFlickerblade
    name: "烁刃",
    englishName: "TFT_Item_Artifact_NavoriFlickerblades",
    equipId: "92995",
    formula: ""
  },
  "疾射火炮": {
    // S18 资源名 DA_Artifact_RapidFireCannon
    name: "疾射火炮",
    englishName: "TFT_Item_Artifact_RapidFirecannon",
    equipId: "92996",
    formula: ""
  },
  "探索者的护臂": {
    // S18 资源名 DA_Artifact_SeekersArmguard
    name: "探索者的护臂",
    englishName: "TFT_Item_Artifact_SeekersArmguard",
    equipId: "92997",
    formula: ""
  },
  "密银黎明": {
    // S18 资源名 DA_Artifact_SilvermereDawn
    name: "密银黎明",
    englishName: "TFT_Item_Artifact_SilvermereDawn",
    equipId: "92998",
    formula: ""
  },
  "斯塔缇克电刃": {
    // S18 资源名 DA_Artifact_StatikkShiv
    name: "斯塔缇克电刃",
    englishName: "TFT_Item_Artifact_StatikkShiv",
    equipId: "92999",
    formula: ""
  },
  "顽强不屈": {
    // S18 资源名 DA_Artifact_TheIndomitable
    name: "顽强不屈",
    englishName: "TFT_Item_Artifact_TheIndomitable",
    equipId: "93000",
    formula: ""
  },
  "巨型九头蛇": {
    // S18 资源名 DA_Artifact_TitanicHydra
    name: "巨型九头蛇",
    englishName: "TFT_Item_Artifact_TitanicHydra",
    equipId: "93001",
    formula: ""
  },
  "虚空护手": {
    name: "虚空护手",
    englishName: "DA_Artifact_VoidGauntlet",
    equipId: "93002",
    formula: ""
  },
  "智慧末刃": {
    // S18 资源名 DA_Artifact_WitsEnd
    name: "智慧末刃",
    englishName: "TFT_Item_Artifact_WitsEnd",
    equipId: "93003",
    formula: ""
  },
  "中娅悖论": {
    // S18 资源名 DA_Artifact_ZhonyasParadox
    name: "中娅悖论",
    englishName: "TFT4_Item_OrnnZhonyasParadox",
    equipId: "93004",
    formula: ""
  },
  "飞升护符": {
    // S18 资源名 DA_Item_Artifact_TalismanOfAscension
    name: "飞升护符",
    englishName: "TFT_Item_Artifact_TalismanOfAscension",
    equipId: "93161",
    formula: ""
  },
  // ==========================================
  // Type 9: 特殊道具 (拆卸器 / 复制器 / 药水 / 补剂等消耗品，equipId 记为 -1) (共 16 个)
  // ==========================================
  "法术加成补剂": {
    // 真实 equipId 92965
    name: "法术加成补剂",
    englishName: "DA_AbilityBooster18",
    equipId: "-1",
    formula: ""
  },
  "护甲和魔抗补剂": {
    // 真实 equipId 92974
    name: "护甲和魔抗补剂",
    englishName: "DA_ArmorMRBooster18",
    equipId: "-1",
    formula: ""
  },
  "物理加成补剂": {
    // 真实 equipId 93007
    name: "物理加成补剂",
    englishName: "DA_AttackBooster18",
    equipId: "-1",
    formula: ""
  },
  "爆炸药水": {
    // 真实 equipId 93021
    name: "爆炸药水",
    englishName: "DA_BlastPotion18",
    equipId: "-1",
    formula: ""
  },
  "英雄复制器": {
    // 真实 equipId 93064
    name: "英雄复制器",
    englishName: "DA_Consumable_ChampionDuplicator",
    equipId: "-1",
    formula: ""
  },
  "金制拆卸器": {
    // S18 资源名 DA_Consumable_GoldenItemRemover，真实 equipId 93065
    name: "金制拆卸器",
    englishName: "TFT_Item_GoldenItemRemover",
    equipId: "-1",
    formula: ""
  },
  "装备拆卸器": {
    // 真实 equipId 93066
    name: "装备拆卸器",
    englishName: "DA_Consumable_ItemRemover",
    equipId: "-1",
    formula: ""
  },
  "次级英雄复制器": {
    // 真实 equipId 93067
    name: "次级英雄复制器",
    englishName: "DA_Consumable_LesserChampionDuplicator",
    equipId: "-1",
    formula: ""
  },
  "生命值补剂": {
    // 真实 equipId 93130
    name: "生命值补剂",
    englishName: "DA_HealthBooster18",
    equipId: "-1",
    formula: ""
  },
  "生命药水": {
    // 真实 equipId 93131
    name: "生命药水",
    englishName: "DA_HealthPotion18",
    equipId: "-1",
    formula: ""
  },
  "幸运装备宝箱": {
    // 真实 equipId 93190
    name: "幸运装备宝箱",
    englishName: "DA_LuckyItemChest",
    equipId: "-1",
    formula: ""
  },
  "法力药水": {
    // 真实 equipId 93191
    name: "法力药水",
    englishName: "DA_ManaPotion18",
    equipId: "-1",
    formula: ""
  },
  "法力回复补剂": {
    // 真实 equipId 93195
    name: "法力回复补剂",
    englishName: "DA_ManaRegenBooster18",
    equipId: "-1",
    formula: ""
  },
  "杰作升级": {
    // 真实 equipId 93202
    name: "杰作升级",
    englishName: "DA_MasterworkUpgrade",
    equipId: "-1",
    formula: ""
  },
  "装备重铸器": {
    // S18 资源名 DA_Reforger，真实 equipId 93255
    name: "装备重铸器",
    englishName: "TFT_Item_Reforger",
    equipId: "-1",
    formula: ""
  },
  "攻击速度补剂": {
    // 真实 equipId 93286
    name: "攻击速度补剂",
    englishName: "DA_SpeedBooster18",
    equipId: "-1",
    formula: ""
  }
};
const _TFT_19_EQUIP_DATA = {
  // ==========================================
  // Type 1: 基础散件 (Base Items) (共 10 个)
  // ==========================================
  "暴风大剑": {
    // S19 资源名 DA_Component_BFSword
    name: "暴风大剑",
    englishName: "TFT_Item_BFSword",
    equipId: "93728",
    formula: ""
  },
  "锁子甲": {
    // S19 资源名 DA_Component_ChainVest
    name: "锁子甲",
    englishName: "TFT_Item_ChainVest",
    equipId: "93729",
    formula: ""
  },
  "金锅锅": {
    // S19 资源名 DA_Component_FryingPan
    name: "金锅锅",
    englishName: "TFT_Item_Frying_pan",
    equipId: "93730",
    formula: ""
  },
  "巨人腰带": {
    // S19 资源名 DA_Component_GiantsBelt
    name: "巨人腰带",
    englishName: "TFT_Item_GiantsBelt",
    equipId: "93731",
    formula: ""
  },
  "无用大棒": {
    // S19 资源名 DA_Component_NeedlesslyLargeRod
    name: "无用大棒",
    englishName: "TFT_Item_NeedlesslyLargeRod",
    equipId: "93732",
    formula: ""
  },
  "负极斗篷": {
    // S19 资源名 DA_Component_NegatronCloak
    name: "负极斗篷",
    englishName: "TFT_Item_NegatronCloak",
    equipId: "93733",
    formula: ""
  },
  "反曲之弓": {
    // S19 资源名 DA_Component_RecurveBow
    name: "反曲之弓",
    englishName: "TFT_Item_RecurveBow",
    equipId: "93734",
    formula: ""
  },
  "拳套": {
    // S19 资源名 DA_Component_SparringGloves
    name: "拳套",
    englishName: "TFT_Item_SparringGloves",
    equipId: "93735",
    formula: ""
  },
  "金铲铲": {
    // S19 资源名 DA_Component_Spatula
    name: "金铲铲",
    englishName: "TFT_Item_Spatula",
    equipId: "93736",
    formula: ""
  },
  "女神之泪": {
    // S19 资源名 DA_Component_TearOfTheGoddess
    name: "女神之泪",
    englishName: "TFT_Item_TearOfTheGoddess",
    equipId: "93737",
    formula: ""
  },
  // ==========================================
  // Type 2: 标准合成装备 (Standard Completed Items) (共 39 个)
  // ==========================================
  "适应性头盔": {
    // S19 资源名 DA_AdaptiveHelm
    name: "适应性头盔",
    englishName: "TFT_Item_AdaptiveHelm",
    equipId: "93686",
    formula: "93737,93733"
  },
  "大天使之杖": {
    // S19 资源名 DA_ArchangelsStaff
    name: "大天使之杖",
    englishName: "TFT_Item_ArchangelsStaff",
    equipId: "93688",
    formula: "93732,93737"
  },
  "饮血剑": {
    // S19 资源名 DA_Bloodthirster
    name: "饮血剑",
    englishName: "TFT_Item_Bloodthirster",
    equipId: "93722",
    formula: "93728,93733"
  },
  "蓝霸符": {
    // S19 资源名 DA_BlueBuff
    name: "蓝霸符",
    englishName: "TFT_Item_BlueBuff",
    equipId: "93724",
    formula: "93737,93737"
  },
  "棘刺背心": {
    // S19 资源名 DA_BrambleVest
    name: "棘刺背心",
    englishName: "TFT_Item_BrambleVest",
    equipId: "93726",
    formula: "93729,93729"
  },
  "冕卫": {
    // S19 资源名 DA_Crownguard
    name: "冕卫",
    englishName: "TFT_Item_Crownguard",
    equipId: "93743",
    formula: "93732,93729"
  },
  "死亡之刃": {
    // S19 资源名 DA_Deathblade
    name: "死亡之刃",
    englishName: "TFT_Item_Deathblade",
    equipId: "93745",
    formula: "93728,93728"
  },
  "巨龙之爪": {
    // S19 资源名 DA_DragonsClaw
    name: "巨龙之爪",
    englishName: "TFT_Item_DragonsClaw",
    equipId: "93747",
    formula: "93733,93733"
  },
  "夜之锋刃": {
    // S19 资源名 DA_EdgeOfNight
    name: "夜之锋刃",
    englishName: "TFT_Item_GuardianAngel",
    equipId: "93749",
    formula: "93728,93729"
  },
  "薄暮法袍": {
    // S19 资源名 DA_Evenshroud
    name: "薄暮法袍",
    englishName: "TFT_Item_SpectralGauntlet",
    equipId: "93751",
    formula: "93733,93731"
  },
  "石像鬼石板甲": {
    // S19 资源名 DA_GargoyleStoneplate
    name: "石像鬼石板甲",
    englishName: "TFT_Item_GargoyleStoneplate",
    equipId: "93753",
    formula: "93729,93733"
  },
  "巨人杀手": {
    // S19 资源名 DA_GiantSlayer
    name: "巨人杀手",
    englishName: "TFT_Item_MadredsBloodrazor",
    equipId: "93755",
    formula: "93734,93728"
  },
  "鬼索的狂暴之刃": {
    // S19 资源名 DA_GuinsoosRageblade
    name: "鬼索的狂暴之刃",
    englishName: "TFT_Item_GuinsoosRageblade",
    equipId: "93757",
    formula: "93734,93732"
  },
  "正义之手": {
    // S19 资源名 DA_HandOfJustice
    name: "正义之手",
    englishName: "TFT_Item_UnstableConcoction",
    equipId: "93759",
    formula: "93737,93735"
  },
  "海克斯科技枪刃": {
    // S19 资源名 DA_HextechGunblade
    name: "海克斯科技枪刃",
    englishName: "TFT_Item_HextechGunblade",
    equipId: "93761",
    formula: "93728,93732"
  },
  "无尽之刃": {
    // S19 资源名 DA_InfinityEdge
    name: "无尽之刃",
    englishName: "TFT_Item_InfinityEdge",
    equipId: "93763",
    formula: "93728,93735"
  },
  "离子火花": {
    // S19 资源名 DA_IonicSpark
    name: "离子火花",
    englishName: "TFT_Item_IonicSpark",
    equipId: "93765",
    formula: "93732,93733"
  },
  "珠光护手": {
    // S19 资源名 DA_JeweledGauntlet
    name: "珠光护手",
    englishName: "TFT_Item_JeweledGauntlet",
    equipId: "93767",
    formula: "93735,93732"
  },
  "海妖之怒": {
    // S19 资源名 DA_KrakensFury
    name: "海妖之怒",
    englishName: "TFT_Item_RunaansHurricane",
    equipId: "93769",
    formula: "93734,93733"
  },
  "最后的轻语": {
    // S19 资源名 DA_LastWhisper
    name: "最后的轻语",
    englishName: "TFT_Item_LastWhisper",
    equipId: "93771",
    formula: "93734,93735"
  },
  "莫雷洛秘典": {
    // S19 资源名 DA_Morellonomicon
    name: "莫雷洛秘典",
    englishName: "TFT_Item_Morellonomicon",
    equipId: "93776",
    formula: "93731,93732"
  },
  "纳什之牙": {
    // S19 资源名 DA_NashorsTooth
    name: "纳什之牙",
    englishName: "TFT_Item_Leviathan",
    equipId: "93778",
    formula: "93734,93731"
  },
  "圣盾使的誓约": {
    // S19 资源名 DA_ProtectorsVow
    name: "圣盾使的誓约",
    englishName: "TFT_Item_FrozenHeart",
    equipId: "93780",
    formula: "93729,93737"
  },
  "水银": {
    // S19 资源名 DA_Quicksilver
    name: "水银",
    englishName: "TFT_Item_Quicksilver",
    equipId: "93782",
    formula: "93733,93735"
  },
  "灭世者的死亡之帽": {
    // S19 资源名 DA_RabadonsDeathcap
    name: "灭世者的死亡之帽",
    englishName: "TFT_Item_RabadonsDeathcap",
    equipId: "93784",
    formula: "93732,93732"
  },
  "红霸符": {
    // S19 资源名 DA_RedBuff
    name: "红霸符",
    englishName: "TFT_Item_RapidFireCannon",
    equipId: "93786",
    formula: "93734,93734"
  },
  "朔极之矛": {
    // S19 资源名 DA_SpearOfShojin
    name: "朔极之矛",
    englishName: "TFT_Item_SpearOfShojin",
    equipId: "93790",
    formula: "93737,93728"
  },
  "振奋盔甲": {
    // S19 资源名 DA_SpiritVisage
    name: "振奋盔甲",
    englishName: "TFT_Item_Redemption",
    equipId: "93792",
    formula: "93731,93737"
  },
  "坚定之心": {
    // S19 资源名 DA_SteadfastHeart
    name: "坚定之心",
    englishName: "TFT_Item_NightHarvester",
    equipId: "93794",
    formula: "93729,93735"
  },
  "斯特拉克的挑战护手": {
    // S19 资源名 DA_SteraksGage
    name: "斯特拉克的挑战护手",
    englishName: "TFT_Item_SteraksGage",
    equipId: "93796",
    formula: "93728,93731"
  },
  "强袭者的链枷": {
    // S19 资源名 DA_StrikersFlail
    name: "强袭者的链枷",
    englishName: "TFT_Item_PowerGauntlet",
    equipId: "93798",
    formula: "93731,93735"
  },
  "日炎斗篷": {
    // S19 资源名 DA_SunfireCape
    name: "日炎斗篷",
    englishName: "TFT_Item_RedBuff",
    equipId: "93800",
    formula: "93729,93731"
  },
  "金锅铲冠冕": {
    // S19 资源名 DA_TacticiansCape
    name: "金锅铲冠冕",
    englishName: "TFT_Item_TacticiansRing",
    equipId: "93802",
    formula: "93736,93730"
  },
  "金铲铲冠冕": {
    // S19 资源名 DA_TacticiansCrown
    name: "金铲铲冠冕",
    englishName: "TFT_Item_ForceOfNature",
    equipId: "93803",
    formula: "93736,93736"
  },
  "金锅锅冠冕": {
    // S19 资源名 DA_TacticiansShield
    name: "金锅锅冠冕",
    englishName: "TFT_Item_TacticiansScepter",
    equipId: "93804",
    formula: "93730,93730"
  },
  "窃贼手套": {
    // S19 资源名 DA_ThiefsGloves
    name: "窃贼手套",
    englishName: "TFT_Item_ThiefsGloves",
    equipId: "93805",
    formula: "93735,93735"
  },
  "泰坦的坚决": {
    // S19 资源名 DA_TitansResolve
    name: "泰坦的坚决",
    englishName: "TFT_Item_TitansResolve",
    equipId: "93807",
    formula: "93734,93729"
  },
  "虚空之杖": {
    name: "虚空之杖",
    englishName: "DA_VoidStaff",
    equipId: "93809",
    formula: "93734,93737"
  },
  "狂徒铠甲": {
    // S19 资源名 DA_WarmogsArmor
    name: "狂徒铠甲",
    englishName: "TFT_Item_WarmogsArmor",
    equipId: "93811",
    formula: "93731,93731"
  },
  // ==========================================
  // Type 2 / 5: 羁绊纹章 (Emblems) (共 22 个)
  // ==========================================
  "法师纹章": {
    name: "法师纹章",
    englishName: "DA_Arcanist19_Emblem",
    equipId: "93814",
    formula: "93730,93732"
  },
  "护卫纹章": {
    name: "护卫纹章",
    englishName: "DA_Bodyguard19_Emblem",
    equipId: "93815",
    formula: "93730,93729"
  },
  "编舞师纹章": {
    name: "编舞师纹章",
    englishName: "DA_Choreographer19_Emblem",
    equipId: "93816",
    formula: ""
  },
  "摇滚恶魔纹章": {
    name: "摇滚恶魔纹章",
    englishName: "DA_DemonVision19_Emblem",
    equipId: "93817",
    formula: "93736,93735"
  },
  "主唱纹章": {
    name: "主唱纹章",
    englishName: "DA_Frontman19_Emblem",
    equipId: "93818",
    formula: "93730,93731"
  },
  "高能流行纹章": {
    name: "高能流行纹章",
    englishName: "DA_GlitterBomb19_Emblem",
    equipId: "93819",
    formula: ""
  },
  "心之钢纹章": {
    name: "心之钢纹章",
    englishName: "DA_Heartsteel19_Emblem",
    equipId: "93820",
    formula: "93736,93729"
  },
  "音乐制作人纹章": {
    name: "音乐制作人纹章",
    englishName: "DA_Hitmaker19_Emblem",
    equipId: "93824",
    formula: "93730,93728"
  },
  "大触打击乐纹章": {
    name: "大触打击乐纹章",
    englishName: "DA_IllBeats19_Emblem",
    equipId: "93825",
    formula: "93736,93731"
  },
  "离子火花纹章": {
    name: "离子火花纹章",
    englishName: "DA_IonicSpark19_Emblem",
    equipId: "93826",
    formula: "93736,93733"
  },
  "爵士乐纹章": {
    name: "爵士乐纹章",
    englishName: "DA_Jazz19_Emblem",
    equipId: "93839",
    formula: ""
  },
  "主宰纹章": {
    // S19 资源名 DA_Juggernaut19_Emblem
    name: "主宰纹章",
    englishName: "DA_18_EmblemJuggernaut",
    equipId: "93840",
    formula: ""
  },
  "K/DA纹章": {
    name: "K/DA纹章",
    englishName: "DA_KDA19_Emblem",
    equipId: "93841",
    formula: "93736,93732"
  },
  "经纪人纹章": {
    name: "经纪人纹章",
    englishName: "DA_Manager19_Emblem",
    equipId: "93843",
    formula: ""
  },
  "舞者纹章": {
    name: "舞者纹章",
    englishName: "DA_Mosher19_Emblem",
    equipId: "93844",
    formula: "93730,93733"
  },
  "海之歌纹章": {
    name: "海之歌纹章",
    englishName: "DA_Oceansong19_Emblem",
    equipId: "93845",
    formula: "93736,93737"
  },
  "五杀乐队纹章": {
    name: "五杀乐队纹章",
    englishName: "DA_Pentakill19_Emblem",
    equipId: "93846",
    formula: "93736,93728"
  },
  "天才纹章": {
    name: "天才纹章",
    englishName: "DA_Prodigy19_Emblem",
    equipId: "93848",
    formula: "93730,93737"
  },
  "非主流纹章": {
    name: "非主流纹章",
    englishName: "DA_Renegade19_Emblem",
    equipId: "93849",
    formula: "93730,93735"
  },
  "迅击鼓手纹章": {
    name: "迅击鼓手纹章",
    englishName: "DA_Swiftstriker19_Emblem",
    equipId: "93850",
    formula: "93730,93734"
  },
  "真实伤害纹章": {
    name: "真实伤害纹章",
    englishName: "DA_TrueDamage19_Emblem",
    equipId: "93851",
    formula: ""
  },
  "古典乐纹章": {
    name: "古典乐纹章",
    englishName: "DA_Virtuosos19_Emblem",
    equipId: "93853",
    formula: "93736,93734"
  },
  // ==========================================
  // Type 3: 光明装备 (Radiant Items) (共 37 个)
  // ==========================================
  "光明版适应性头盔": {
    name: "光明版适应性头盔",
    englishName: "DA_AdaptiveHelm_Radiant",
    equipId: "93687",
    formula: ""
  },
  "光明版大天使之杖": {
    name: "光明版大天使之杖",
    englishName: "DA_ArchangelsStaffRadiant",
    equipId: "93689",
    formula: ""
  },
  "光明版饮血剑": {
    name: "光明版饮血剑",
    englishName: "DA_BloodthirsterRadiant",
    equipId: "93723",
    formula: ""
  },
  "光明版蓝霸符": {
    name: "光明版蓝霸符",
    englishName: "DA_BlueBuffRadiant",
    equipId: "93725",
    formula: ""
  },
  "光明版棘刺背心": {
    name: "光明版棘刺背心",
    englishName: "DA_BrambleVestRadiant",
    equipId: "93727",
    formula: ""
  },
  "棱彩版冕卫": {
    name: "棱彩版冕卫",
    englishName: "DA_CrownguardRadiant",
    equipId: "93744",
    formula: ""
  },
  "光明版死亡之刃": {
    name: "光明版死亡之刃",
    englishName: "DA_DeathbladeRadiant",
    equipId: "93746",
    formula: ""
  },
  "光明版巨龙之爪": {
    name: "光明版巨龙之爪",
    englishName: "DA_DragonsClawRadiant",
    equipId: "93748",
    formula: ""
  },
  "光明版夜之锋刃": {
    name: "光明版夜之锋刃",
    englishName: "DA_EdgeOfNightRadiant",
    equipId: "93750",
    formula: ""
  },
  "光明版薄暮法袍": {
    name: "光明版薄暮法袍",
    englishName: "DA_EvenshroudRadiant",
    equipId: "93752",
    formula: ""
  },
  "光明版石像鬼石板甲": {
    name: "光明版石像鬼石板甲",
    englishName: "DA_GargoyleStoneplate_Radiant",
    equipId: "93754",
    formula: ""
  },
  "光明版巨人杀手": {
    name: "光明版巨人杀手",
    englishName: "DA_GiantSlayer_Radiant",
    equipId: "93756",
    formula: ""
  },
  "光明版鬼索的狂暴之刃": {
    name: "光明版鬼索的狂暴之刃",
    englishName: "DA_GuinsoosRagebladeRadiant",
    equipId: "93758",
    formula: ""
  },
  "光明版正义之手": {
    name: "光明版正义之手",
    englishName: "DA_HandOfJusticeRadiant",
    equipId: "93760",
    formula: ""
  },
  "光明版海克斯科技枪刃": {
    name: "光明版海克斯科技枪刃",
    englishName: "DA_HextechGunbladeRadiant",
    equipId: "93762",
    formula: ""
  },
  "光明版无尽之刃": {
    name: "光明版无尽之刃",
    englishName: "DA_InfinityEdgeRadiant",
    equipId: "93764",
    formula: ""
  },
  "光明版离子火花": {
    name: "光明版离子火花",
    englishName: "DA_IonicSparkRadiant",
    equipId: "93766",
    formula: ""
  },
  "光明版珠光护手": {
    name: "光明版珠光护手",
    englishName: "DA_JeweledGauntletRadiant",
    equipId: "93768",
    formula: ""
  },
  "光明版海妖之怒": {
    name: "光明版海妖之怒",
    englishName: "DA_KrakensFury_Radiant",
    equipId: "93770",
    formula: ""
  },
  "光明版最后的轻语": {
    name: "光明版最后的轻语",
    englishName: "DA_LastWhisperRadiant",
    equipId: "93772",
    formula: ""
  },
  "光明版幸运装备宝箱": {
    // S19 资源名 DA_RadiantLuckyItemChest
    name: "光明版幸运装备宝箱",
    englishName: "DA_RadiantLuckyItemChest_S19",
    equipId: "93774",
    formula: ""
  },
  "光明版莫雷洛秘典": {
    name: "光明版莫雷洛秘典",
    englishName: "DA_MorellonomiconRadiant",
    equipId: "93777",
    formula: ""
  },
  "光明版纳什之牙": {
    name: "光明版纳什之牙",
    englishName: "DA_NashorsToothRadiant",
    equipId: "93779",
    formula: ""
  },
  "光明版圣盾使的誓约": {
    name: "光明版圣盾使的誓约",
    englishName: "DA_ProtectorsVowRadiant",
    equipId: "93781",
    formula: ""
  },
  "光明版水银": {
    name: "光明版水银",
    englishName: "DA_QuicksilverRadiant",
    equipId: "93783",
    formula: ""
  },
  "光明版灭世者的死亡之帽": {
    name: "光明版灭世者的死亡之帽",
    englishName: "DA_RabadonsDeathcap_Radiant",
    equipId: "93785",
    formula: ""
  },
  "光明版红霸符": {
    name: "光明版红霸符",
    englishName: "DA_RedBuffRadiant",
    equipId: "93787",
    formula: ""
  },
  "光明版朔极之矛": {
    name: "光明版朔极之矛",
    englishName: "DA_SpearOfShojinRadiant",
    equipId: "93791",
    formula: ""
  },
  "光明版振奋盔甲": {
    name: "光明版振奋盔甲",
    englishName: "DA_SpiritVisage_Radiant",
    equipId: "93793",
    formula: ""
  },
  "光明版坚定之心": {
    name: "光明版坚定之心",
    englishName: "DA_SteadfastHeartRadiant",
    equipId: "93795",
    formula: ""
  },
  "光明版斯特拉克的挑战护手": {
    name: "光明版斯特拉克的挑战护手",
    englishName: "DA_SteraksGageRadiant",
    equipId: "93797",
    formula: ""
  },
  "光明版强袭者的链枷": {
    name: "光明版强袭者的链枷",
    englishName: "DA_StrikersFlailRadiant",
    equipId: "93799",
    formula: ""
  },
  "光明版日炎斗篷": {
    name: "光明版日炎斗篷",
    englishName: "DA_SunfireCape_Radiant",
    equipId: "93801",
    formula: ""
  },
  "光明版窃贼手套": {
    name: "光明版窃贼手套",
    englishName: "DA_ThiefsGlovesRadiant",
    equipId: "93806",
    formula: ""
  },
  "光明版泰坦的坚决": {
    name: "光明版泰坦的坚决",
    englishName: "DA_TitansResolve_Radiant",
    equipId: "93808",
    formula: ""
  },
  "光明版虚空之杖": {
    // S19 资源名 DA_VoidStaffRadiant
    name: "光明版虚空之杖",
    englishName: "DA_VoidStaffRadiant_S19",
    equipId: "93810",
    formula: ""
  },
  "光明版狂徒铠甲": {
    name: "光明版狂徒铠甲",
    englishName: "DA_WarmogsArmorRadiant",
    equipId: "93812",
    formula: ""
  },
  // ==========================================
  // Type 6 / 7: 奥恩神器 / 金鳞龙装备 (Artifacts) (共 32 个)
  // ==========================================
  "黎明圣盾": {
    // S19 资源名 DA_Artifact_AegisOfDawn
    name: "黎明圣盾",
    englishName: "DA_Artifact_AegisOfDawn_S19",
    equipId: "93690",
    formula: ""
  },
  "黄昏圣盾": {
    // S19 资源名 DA_Artifact_AegisOfDusk
    name: "黄昏圣盾",
    englishName: "DA_Artifact_AegisOfDusk_S19",
    equipId: "93691",
    formula: ""
  },
  "枯萎珠宝": {
    name: "枯萎珠宝",
    englishName: "DA_Artifact_BlightingJewel",
    equipId: "93692",
    formula: ""
  },
  "帽子饮品": {
    name: "帽子饮品",
    englishName: "DA_Artifact_CappaJuice",
    equipId: "93693",
    formula: ""
  },
  "黎明核心": {
    name: "黎明核心",
    englishName: "DA_Artifact_Dawncore",
    equipId: "93694",
    formula: ""
  },
  "死亡蔑视": {
    name: "死亡蔑视",
    englishName: "DA_Artifact_DeathsDefiance",
    equipId: "93695",
    formula: ""
  },
  "永恒契约": {
    // S19 资源名 DA_Artifact_EternalPact
    name: "永恒契约",
    englishName: "DA_Artifact_EternalPact_S19",
    equipId: "93696",
    formula: ""
  },
  "鱼骨头": {
    name: "鱼骨头",
    englishName: "DA_Artifact_Fishbones",
    equipId: "93697",
    formula: ""
  },
  "禁忌雕像": {
    // S19 资源名 DA_Artifact_ForbiddenIdol
    name: "禁忌雕像",
    englishName: "DA_Artifact_ForbiddenIdol_S19",
    equipId: "93698",
    formula: ""
  },
  "投机者之刃": {
    name: "投机者之刃",
    englishName: "DA_Artifact_GamblersBlade",
    equipId: "93699",
    formula: ""
  },
  "金币收集者": {
    name: "金币收集者",
    englishName: "DA_Artifact_GoldCollector",
    equipId: "93700",
    formula: ""
  },
  "恶火小斧": {
    // S19 资源名 DA_Artifact_HellfireHatchet
    name: "恶火小斧",
    englishName: "DA_Artifact_HellfireHatchet_S19",
    equipId: "93701",
    formula: ""
  },
  "视界专注": {
    name: "视界专注",
    englishName: "DA_Artifact_HorizonFocus",
    equipId: "93702",
    formula: ""
  },
  "碎舰者": {
    name: "碎舰者",
    englishName: "DA_Artifact_Hullcrusher",
    equipId: "93703",
    formula: ""
  },
  "三相之力": {
    name: "三相之力",
    englishName: "DA_Artifact_InfinityForce",
    equipId: "93704",
    formula: ""
  },
  "巫妖之祸": {
    name: "巫妖之祸",
    englishName: "DA_Artifact_LichBane",
    equipId: "93705",
    formula: ""
  },
  "光盾徽章": {
    name: "光盾徽章",
    englishName: "DA_Artifact_LightshieldCrest",
    equipId: "93706",
    formula: ""
  },
  "卢登的激荡": {
    // S19 资源名 DA_Artifact_LudensTempest
    name: "卢登的激荡",
    englishName: "DA_Artifact_LudensTempest_S19",
    equipId: "93707",
    formula: ""
  },
  "魔蕴": {
    name: "魔蕴",
    englishName: "DA_Artifact_Manazane",
    equipId: "93708",
    formula: ""
  },
  "连指手套": {
    name: "连指手套",
    englishName: "DA_Artifact_Mittens",
    equipId: "93709",
    formula: ""
  },
  "大亨之铠": {
    name: "大亨之铠",
    englishName: "DA_Artifact_MogulsMail",
    equipId: "93710",
    formula: ""
  },
  "纳沃利烁刃": {
    name: "纳沃利烁刃",
    englishName: "DA_Artifact_NavoriFlickerblade",
    equipId: "93711",
    formula: ""
  },
  "疾射火炮": {
    name: "疾射火炮",
    englishName: "DA_Artifact_RapidFireCannon",
    equipId: "93712",
    formula: ""
  },
  "探索者的护臂": {
    name: "探索者的护臂",
    englishName: "DA_Artifact_SeekersArmguard",
    equipId: "93713",
    formula: ""
  },
  "密银黎明": {
    name: "密银黎明",
    englishName: "DA_Artifact_SilvermereDawn",
    equipId: "93714",
    formula: ""
  },
  "斯塔缇克电刃": {
    name: "斯塔缇克电刃",
    englishName: "DA_Artifact_StatikkShiv",
    equipId: "93715",
    formula: ""
  },
  "飞升护符": {
    name: "飞升护符",
    englishName: "DA_Item_Artifact_TalismanOfAscension",
    equipId: "93716",
    formula: ""
  },
  "顽强不屈": {
    name: "顽强不屈",
    englishName: "DA_Artifact_TheIndomitable",
    equipId: "93717",
    formula: ""
  },
  "巨型九头蛇": {
    name: "巨型九头蛇",
    englishName: "DA_Artifact_TitanicHydra",
    equipId: "93718",
    formula: ""
  },
  "虚空护手": {
    // S19 资源名 DA_Artifact_VoidGauntlet
    name: "虚空护手",
    englishName: "DA_Artifact_VoidGauntlet_S19",
    equipId: "93719",
    formula: ""
  },
  "智慧末刃": {
    name: "智慧末刃",
    englishName: "DA_Artifact_WitsEnd",
    equipId: "93720",
    formula: ""
  },
  "中娅悖论": {
    name: "中娅悖论",
    englishName: "DA_Artifact_ZhonyasParadox",
    equipId: "93721",
    formula: ""
  },
  // ==========================================
  // Type 9: 特殊道具 (拆卸器 / 复制器 / 护符等消耗品、辅助神器，equipId 记为 -1) (共 24 个)
  // ==========================================
  "能量圣杯": {
    // 真实 equipId 93682
    name: "能量圣杯",
    englishName: "DA_ChaliceOfPower",
    equipId: "-1",
    formula: ""
  },
  "兰顿之兆": {
    // 真实 equipId 93683
    name: "兰顿之兆",
    englishName: "DA_RanduinsOmen",
    equipId: "-1",
    formula: ""
  },
  "基克的先驱": {
    // 真实 equipId 93684
    name: "基克的先驱",
    englishName: "DA_ZekesHerald",
    equipId: "-1",
    formula: ""
  },
  "兹若特传送门": {
    // 真实 equipId 93685
    name: "兹若特传送门",
    englishName: "DA_ZZRotPortal",
    equipId: "-1",
    formula: ""
  },
  "英雄复制器": {
    // 真实 equipId 93738
    name: "英雄复制器",
    englishName: "DA_Consumable_ChampionDuplicator",
    equipId: "-1",
    formula: ""
  },
  "次级英雄复制器": {
    // 真实 equipId 93739
    name: "次级英雄复制器",
    englishName: "DA_Consumable_LesserChampionDuplicator",
    equipId: "-1",
    formula: ""
  },
  "微型英雄复制器": {
    // 真实 equipId 93740
    name: "微型英雄复制器",
    englishName: "DA_Consumable_TinyChampionDuplicator",
    equipId: "-1",
    formula: ""
  },
  "装备拆卸器": {
    // 真实 equipId 93741
    name: "装备拆卸器",
    englishName: "DA_Consumable_ItemRemover",
    equipId: "-1",
    formula: ""
  },
  "金制装备拆卸器": {
    // S19 资源名 DA_Consumable_GoldenItemRemover，真实 equipId 93742
    name: "金制装备拆卸器",
    englishName: "TFT_Item_GoldenItemRemover",
    equipId: "-1",
    formula: ""
  },
  "幸运装备宝箱": {
    // 真实 equipId 93773
    name: "幸运装备宝箱",
    englishName: "DA_LuckyItemChest",
    equipId: "-1",
    formula: ""
  },
  "杰作升级": {
    // 真实 equipId 93775
    name: "杰作升级",
    englishName: "DA_MasterworkUpgrade",
    equipId: "-1",
    formula: ""
  },
  "装备重铸器": {
    // S19 资源名 DA_Reforger，真实 equipId 93788
    name: "装备重铸器",
    englishName: "TFT_Item_Reforger",
    equipId: "-1",
    formula: ""
  },
  "打捞术": {
    // 真实 equipId 93789
    name: "打捞术",
    englishName: "DA_ScissorSalvager",
    equipId: "-1",
    formula: ""
  },
  "无畏护符": {
    // 真实 equipId 93827
    name: "无畏护符",
    englishName: "DA_IonicSpark19_SmallADConsumable",
    equipId: "-1",
    formula: ""
  },
  "大型海克斯组合": {
    // 真实 equipId 93828
    name: "大型海克斯组合",
    englishName: "DA_IonicSpark19_LargeAPConsumable",
    equipId: "-1",
    formula: ""
  },
  "热情护符": {
    // S19 资源名 DA_IonicSpark19_SmallAPConsumable，真实 equipId 93829
    name: "热情护符",
    englishName: "DA_IonicSpark19_LargeAPConsumable",
    equipId: "-1",
    formula: ""
  },
  "大型鲨鱼薯片": {
    // 真实 equipId 93830
    name: "大型鲨鱼薯片",
    englishName: "DA_IonicSpark19_LargeASConsumable",
    equipId: "-1",
    formula: ""
  },
  "元气护符": {
    // S19 资源名 DA_IonicSpark19_SmallASConsumable，真实 equipId 93831
    name: "元气护符",
    englishName: "DA_IonicSpark19_LargeASConsumable",
    equipId: "-1",
    formula: ""
  },
  "大型猫咪卷包": {
    // S19 资源名 DA_IonicSpark19_LargeCritConsumable，真实 equipId 93832
    name: "大型猫咪卷包",
    englishName: "DA_IonicSpark19_SmallADConsumable",
    equipId: "-1",
    formula: ""
  },
  "幸运护符": {
    // S19 资源名 DA_IonicSpark19_SmallCritConsumable，真实 equipId 93833
    name: "幸运护符",
    englishName: "DA_IonicSpark19_SmallADConsumable",
    equipId: "-1",
    formula: ""
  },
  "安可": {
    // 真实 equipId 93834
    name: "安可",
    englishName: "DA_IonicSpark19_GreaterEncore",
    equipId: "-1",
    formula: ""
  },
  "小型安可应援": {
    // 真实 equipId 93835
    name: "小型安可应援",
    englishName: "DA_IonicSpark19_LesserEncore",
    equipId: "-1",
    formula: ""
  },
  "大型芹菜碎粒": {
    // 真实 equipId 93836
    name: "大型芹菜碎粒",
    englishName: "DA_IonicSpark19_LargeHPConsumable",
    equipId: "-1",
    formula: ""
  },
  "喜悦护符": {
    // S19 资源名 DA_IonicSpark19_SmallHPConsumable，真实 equipId 93837
    name: "喜悦护符",
    englishName: "DA_IonicSpark19_LargeHPConsumable",
    equipId: "-1",
    formula: ""
  }
};
var UnitOrigin_S16 = /* @__PURE__ */ ((UnitOrigin_S162) => {
  UnitOrigin_S162["Bilgewater"] = "比尔吉沃特";
  UnitOrigin_S162["Darkin"] = "暗裔";
  UnitOrigin_S162["Demacia"] = "德玛西亚";
  UnitOrigin_S162["Freljord"] = "弗雷尔卓德";
  UnitOrigin_S162["Ionia"] = "艾欧尼亚";
  UnitOrigin_S162["Ixtal"] = "以绪塔尔";
  UnitOrigin_S162["Noxus"] = "诺克萨斯";
  UnitOrigin_S162["Piltover"] = "皮尔特沃夫";
  UnitOrigin_S162["ShadowIsles"] = "暗影岛";
  UnitOrigin_S162["Shurima"] = "恕瑞玛";
  UnitOrigin_S162["Targon"] = "巨神峰";
  UnitOrigin_S162["Void"] = "虚空";
  UnitOrigin_S162["Yordle"] = "约德尔人";
  UnitOrigin_S162["Zaun"] = "祖安";
  UnitOrigin_S162["Starforger"] = "铸星龙王";
  UnitOrigin_S162["Baron"] = "纳什男爵";
  UnitOrigin_S162["Blacksmith"] = "山隐之焰";
  UnitOrigin_S162["Caretaker"] = "星界游神";
  UnitOrigin_S162["Chronokeeper"] = "时光守护者";
  UnitOrigin_S162["DarkChild"] = "黑暗之女";
  UnitOrigin_S162["Emperor"] = "沙漠皇帝";
  UnitOrigin_S162["Glutton"] = "河流之王";
  UnitOrigin_S162["Harvester"] = "远古恐惧";
  UnitOrigin_S162["Heroic"] = "正义巨像";
  UnitOrigin_S162["HexMech"] = "海克斯机甲";
  UnitOrigin_S162["Huntress"] = "狂野女猎手";
  UnitOrigin_S162["Assimilator"] = "虚空之女";
  UnitOrigin_S162["Kindred"] = "永猎双子";
  UnitOrigin_S162["RuneMage"] = "符文法师";
  UnitOrigin_S162["Dragonborn"] = "龙血武姬";
  UnitOrigin_S162["Soulbound"] = "系魂圣枪";
  UnitOrigin_S162["Chainbreaker"] = "解脱者";
  UnitOrigin_S162["TheBoss"] = "腕豪";
  UnitOrigin_S162["Ascendant"] = "远古巫灵";
  UnitOrigin_S162["Immortal"] = "不落魔锋";
  UnitOrigin_S162["TeamupJarvanShyvana"] = "巨龙卫士";
  UnitOrigin_S162["TeamupLucianVayne"] = "光明哨兵";
  UnitOrigin_S162["TeamupSingedTeemo"] = "绝命毒师";
  UnitOrigin_S162["TeamupAmbessaKindred"] = "与狼共舞";
  return UnitOrigin_S162;
})(UnitOrigin_S16 || {});
var UnitClass_S16 = /* @__PURE__ */ ((UnitClass_S162) => {
  UnitClass_S162["Bruiser"] = "斗士";
  UnitClass_S162["Defender"] = "护卫";
  UnitClass_S162["Gunslinger"] = "枪手";
  UnitClass_S162["Invoker"] = "神谕者";
  UnitClass_S162["Juggernaut"] = "主宰";
  UnitClass_S162["Longshot"] = "狙神";
  UnitClass_S162["Magus"] = "耀光使";
  UnitClass_S162["Rapidfire"] = "迅击战士";
  UnitClass_S162["Slayer"] = "裁决战士";
  UnitClass_S162["Sorcerer"] = "法师";
  UnitClass_S162["Vanquisher"] = "征服者";
  UnitClass_S162["Warden"] = "神盾使";
  return UnitClass_S162;
})(UnitClass_S16 || {});
var UnitOrigin_S4_5 = /* @__PURE__ */ ((UnitOrigin_S4_52) => {
  UnitOrigin_S4_52["Cultist"] = "腥红之月";
  UnitOrigin_S4_52["Divine"] = "天神";
  UnitOrigin_S4_52["Dragonsoul"] = "龙魂";
  UnitOrigin_S4_52["Elderwood"] = "永恒之森";
  UnitOrigin_S4_52["Enlightened"] = "玉剑仙";
  UnitOrigin_S4_52["Fortune"] = "福星";
  UnitOrigin_S4_52["Spirit"] = "灵魂莲华明昼";
  UnitOrigin_S4_52["Warlord"] = "三国猛将";
  UnitOrigin_S4_52["Exile"] = "浪人";
  UnitOrigin_S4_52["Fabled"] = "山海绘卷";
  UnitOrigin_S4_52["Ninja"] = "忍者";
  UnitOrigin_S4_52["Blacksmith"] = "铁匠";
  UnitOrigin_S4_52["Boss"] = "霸王";
  UnitOrigin_S4_52["Daredevil"] = "主宰";
  UnitOrigin_S4_52["Emperor"] = "枭雄";
  return UnitOrigin_S4_52;
})(UnitOrigin_S4_5 || {});
var UnitClass_S4_5 = /* @__PURE__ */ ((UnitClass_S4_52) => {
  UnitClass_S4_52["Adept"] = "宗师";
  UnitClass_S4_52["Assassin"] = "刺客";
  UnitClass_S4_52["Brawler"] = "斗士";
  UnitClass_S4_52["Duelist"] = "决斗大师";
  UnitClass_S4_52["Executioner"] = "裁决使";
  UnitClass_S4_52["Keeper"] = "神盾使";
  UnitClass_S4_52["Mage"] = "魔法师";
  UnitClass_S4_52["Mystic"] = "秘术师";
  UnitClass_S4_52["Sharpshooter"] = "神射手";
  UnitClass_S4_52["Slayer"] = "战神";
  UnitClass_S4_52["Syphoner"] = "摄魂使";
  UnitClass_S4_52["Vanguard"] = "重装战士";
  return UnitClass_S4_52;
})(UnitClass_S4_5 || {});
const TFT_4_TRAIT_DATA = {
  // === Origins (origins) ===
  "铁匠": { id: "10270", name: "铁匠", type: "origins", levels: [1] },
  "霸王": { id: "10271", name: "霸王", type: "origins", levels: [1] },
  "腥红之月": { id: "10273", name: "腥红之月", type: "origins", levels: [3, 6, 9, 11] },
  "主宰": { id: "10274", name: "主宰", type: "origins", levels: [1] },
  "天神": { id: "10276", name: "天神", type: "origins", levels: [2, 4, 6, 8] },
  "龙魂": { id: "10277", name: "龙魂", type: "origins", levels: [3, 6, 9] },
  "永恒之森": { id: "10279", name: "永恒之森", type: "origins", levels: [3, 6, 9] },
  "枭雄": { id: "10280", name: "枭雄", type: "origins", levels: [1] },
  "玉剑仙": { id: "10281", name: "玉剑仙", type: "origins", levels: [2, 4, 6, 8] },
  "浪人": { id: "10283", name: "浪人", type: "origins", levels: [1, 2] },
  "山海绘卷": { id: "10284", name: "山海绘卷", type: "origins", levels: [3] },
  "福星": { id: "10285", name: "福星", type: "origins", levels: [3, 6, 10] },
  "忍者": { id: "10289", name: "忍者", type: "origins", levels: [1, 4] },
  "灵魂莲华明昼": { id: "10292", name: "灵魂莲华明昼", type: "origins", levels: [2, 4, 6] },
  "三国猛将": { id: "10295", name: "三国猛将", type: "origins", levels: [3, 6, 9, 11] },
  // === Classes (classes) ===
  "宗师": { id: "10268", name: "宗师", type: "classes", levels: [2, 3, 4] },
  "刺客": { id: "10269", name: "刺客", type: "classes", levels: [2, 4, 6] },
  "斗士": { id: "10272", name: "斗士", type: "classes", levels: [2, 4, 6, 8] },
  "决斗大师": { id: "10278", name: "决斗大师", type: "classes", levels: [2, 4, 6, 8] },
  "裁决使": { id: "10282", name: "裁决使", type: "classes", levels: [2, 3, 4] },
  "神盾使": { id: "10286", name: "神盾使", type: "classes", levels: [2, 4, 6, 8] },
  "魔法师": { id: "10287", name: "魔法师", type: "classes", levels: [3, 5, 7, 10] },
  "秘术师": { id: "10288", name: "秘术师", type: "classes", levels: [2, 3, 4, 5] },
  "神射手": { id: "10290", name: "神射手", type: "classes", levels: [2, 4, 6] },
  "战神": { id: "10291", name: "战神", type: "classes", levels: [3, 6, 9] },
  "摄魂使": { id: "10293", name: "摄魂使", type: "classes", levels: [2, 4, 6] },
  "重装战士": { id: "10294", name: "重装战士", type: "classes", levels: [2, 4, 6, 8] }
};
var UnitOrigin_S17 = /* @__PURE__ */ ((UnitOrigin_S172) => {
  UnitOrigin_S172["Admin"] = "法官";
  UnitOrigin_S172["AnimaSquad"] = "幻灵战队";
  UnitOrigin_S172["Astronaut"] = "木灵族";
  UnitOrigin_S172["DRX"] = "新星特攻队";
  UnitOrigin_S172["DarkStar"] = "暗星";
  UnitOrigin_S172["Mecha"] = "霸天机甲";
  UnitOrigin_S172["Primordian"] = "海魔人";
  UnitOrigin_S172["PsyOps"] = "灵能特工";
  UnitOrigin_S172["SpaceGroove"] = "太空律动";
  UnitOrigin_S172["Timebreaker"] = "未来战士";
  UnitOrigin_S172["Stargazer"] = "观星者";
  UnitOrigin_S172["StargazerFountain"] = "观星者:泉水";
  UnitOrigin_S172["StargazerHuntress"] = "观星者:女猎手";
  UnitOrigin_S172["StargazerMedallion"] = "观星者:勋章";
  UnitOrigin_S172["StargazerMountain"] = "观星者:秀山";
  UnitOrigin_S172["StargazerSerpent"] = "观星者:蝰蛇";
  UnitOrigin_S172["StargazerShield"] = "观星者:圣坛";
  UnitOrigin_S172["StargazerWolf"] = "观星者:野猪";
  UnitOrigin_S172["Blitzcrank"] = "汪星机器人";
  UnitOrigin_S172["Fiora"] = "斗神";
  UnitOrigin_S172["Graves"] = "军工1号";
  UnitOrigin_S172["Jhin"] = "灭星尊";
  UnitOrigin_S172["MissFortune"] = "武装战姬";
  UnitOrigin_S172["Morgana"] = "黑暗魔女";
  UnitOrigin_S172["Rhaast"] = "救世主";
  UnitOrigin_S172["Shen"] = "暮光铁壁";
  UnitOrigin_S172["Sona"] = "最高指挥官";
  UnitOrigin_S172["TahmKench"] = "命运祭司";
  UnitOrigin_S172["Vex"] = "末日使者";
  UnitOrigin_S172["Zed"] = "天煞";
  return UnitOrigin_S172;
})(UnitOrigin_S17 || {});
var UnitClass_S17 = /* @__PURE__ */ ((UnitClass_S172) => {
  UnitClass_S172["APTrait"] = "魔术师";
  UnitClass_S172["ASTrait"] = "挑战者";
  UnitClass_S172["Assassin"] = "游侠";
  UnitClass_S172["Fateweaver"] = "织命人";
  UnitClass_S172["Flex"] = "旅人";
  UnitClass_S172["HPTank"] = "斗士";
  UnitClass_S172["Mana"] = "神谕";
  UnitClass_S172["Melee"] = "狂战士";
  UnitClass_S172["Ranged"] = "狙神";
  UnitClass_S172["ResistTank"] = "堡垒卫士";
  UnitClass_S172["ShieldTank"] = "重装战士";
  UnitClass_S172["Summon"] = "牧羊人";
  return UnitClass_S172;
})(UnitClass_S17 || {});
var UnitOrigin_S18 = /* @__PURE__ */ ((UnitOrigin_S182) => {
  UnitOrigin_S182["ApexPredator"] = "顶级掠食者";
  UnitOrigin_S182["Battlemage"] = "魔岩巨兽";
  UnitOrigin_S182["Blackthorn"] = "黑荆棘";
  UnitOrigin_S182["Blossom"] = "灵魂莲华";
  UnitOrigin_S182["Caustic"] = "帝王斑蝶";
  UnitOrigin_S182["Coven"] = "魔女";
  UnitOrigin_S182["Eclipse"] = "日月双蚀";
  UnitOrigin_S182["Elderwood"] = "永恒之森";
  UnitOrigin_S182["Fae"] = "花仙子";
  UnitOrigin_S182["Greenfather"] = "翠神";
  UnitOrigin_S182["Inferno"] = "地狱火";
  UnitOrigin_S182["Lunar"] = "月蚀骑士";
  UnitOrigin_S182["LuxUniqueTrait"] = "自然之力！大元素使";
  UnitOrigin_S182["MaokaiUniqueTrait"] = "远古树精";
  UnitOrigin_S182["Rival"] = "宿敌";
  UnitOrigin_S182["Solar"] = "日蚀骑士";
  UnitOrigin_S182["Sprykin"] = "约德尔人和朋友";
  UnitOrigin_S182["ZyraUniqueTrait"] = "荆棘之兴";
  UnitOrigin_S182["AluneUniqueTrait"] = "月华神女";
  UnitOrigin_S182["DravenUniqueTrait"] = "赏金猎人";
  UnitOrigin_S182["Emerald"] = "宝石骑士";
  UnitOrigin_S182["FloraFatalis"] = "绝命花妖";
  UnitOrigin_S182["Primal"] = "野兽之灵";
  UnitOrigin_S182["Riftbeast"] = "峡谷野怪";
  return UnitOrigin_S182;
})(UnitOrigin_S18 || {});
var UnitClass_S18 = /* @__PURE__ */ ((UnitClass_S182) => {
  UnitClass_S182["Adaptor"] = "魔战士";
  UnitClass_S182["Brawler"] = "斗士";
  UnitClass_S182["Defender"] = "护卫";
  UnitClass_S182["Executioner"] = "裁决使";
  UnitClass_S182["Hunter"] = "猎人";
  UnitClass_S182["Invoker"] = "神谕";
  UnitClass_S182["Rapidfire"] = "迅捷射手";
  UnitClass_S182["Slayer"] = "狂战士";
  UnitClass_S182["Spellweaver"] = "法师";
  UnitClass_S182["Summoner"] = "召唤师";
  UnitClass_S182["Vanguard"] = "重装战士";
  UnitClass_S182["Juggernaut"] = "主宰";
  return UnitClass_S182;
})(UnitClass_S18 || {});
var UnitOrigin_S19 = /* @__PURE__ */ ((UnitOrigin_S192) => {
  UnitOrigin_S192["AkaliTrueDamageUniqueTrait"] = "说唱女王";
  UnitOrigin_S192["AlistarUniqueTrait"] = "乡村音乐";
  UnitOrigin_S192["AmumuUniqueTrait"] = "EMO";
  UnitOrigin_S192["BaronNashorUniqueTrait"] = "一只怪乐团";
  UnitOrigin_S192["DemonVision"] = "摇滚恶魔";
  UnitOrigin_S192["DrMundoUniqueTrait"] = "唱片大亨";
  UnitOrigin_S192["EDM"] = "电子舞曲";
  UnitOrigin_S192["GarenUniqueTrait"] = "合成器浪潮";
  UnitOrigin_S192["GlitterBomb"] = "高能流行";
  UnitOrigin_S192["GwenUniqueTrait"] = "灵罗吉他";
  UnitOrigin_S192["Heartsteel"] = "心之钢";
  UnitOrigin_S192["Heavenscale"] = "国风";
  UnitOrigin_S192["Illbeats"] = "大触打击乐";
  UnitOrigin_S192["IonicSpark"] = "离子火花";
  UnitOrigin_S192["JannaUniqueTrait"] = "乐风仙子";
  UnitOrigin_S192["Jazz"] = "爵士乐";
  UnitOrigin_S192["KDA"] = "K/DA";
  UnitOrigin_S192["MalzaharUniqueTrait"] = "作曲家";
  UnitOrigin_S192["MissFortuneUniqueTrait"] = "8比特音乐";
  UnitOrigin_S192["NidaleeUniqueTrait"] = "马里亚奇";
  UnitOrigin_S192["NunuUniqueTrait"] = "迪斯科";
  UnitOrigin_S192["OceanSong"] = "海之歌";
  UnitOrigin_S192["Pentakill"] = "五杀乐队";
  UnitOrigin_S192["RakanUniqueTrait"] = "幻翎BOYS";
  UnitOrigin_S192["RellUniqueTrait"] = "节奏大师";
  UnitOrigin_S192["RnB"] = "R&B";
  UnitOrigin_S192["SeraphineIndieTrait"] = "独立音乐人";
  UnitOrigin_S192["SeraphineRisingStarTrait"] = "明日新星";
  UnitOrigin_S192["SeraphineSuperstarTrait"] = "超级巨星";
  UnitOrigin_S192["SonaUniqueTrait"] = "音乐总监";
  UnitOrigin_S192["TeemoUniqueTrait"] = "气氛大王";
  UnitOrigin_S192["TrueDamage"] = "真实伤害";
  UnitOrigin_S192["TwistedFateUniqueTrait"] = "探戈";
  UnitOrigin_S192["Virtuosos"] = "古典乐";
  UnitOrigin_S192["ZeriUniqueTrait"] = "哥特";
  return UnitOrigin_S192;
})(UnitOrigin_S19 || {});
var UnitClass_S19 = /* @__PURE__ */ ((UnitClass_S192) => {
  UnitClass_S192["Arcanist"] = "法师";
  UnitClass_S192["Bodyguard"] = "护卫";
  UnitClass_S192["Choreographer"] = "编舞师";
  UnitClass_S192["Collab"] = "合奏";
  UnitClass_S192["Frontman"] = "主唱";
  UnitClass_S192["Juggernaut"] = "主宰";
  UnitClass_S192["Manager"] = "经纪人";
  UnitClass_S192["Mosher"] = "舞者";
  UnitClass_S192["Prodigy"] = "天才";
  UnitClass_S192["Renegade"] = "非主流";
  UnitClass_S192["Swiftstriker"] = "迅击鼓手";
  UnitClass_S192["Trickshot"] = "花式射手";
  UnitClass_S192["Hitmaker"] = "音乐制作人";
  UnitClass_S192["Encore"] = "安可";
  return UnitClass_S192;
})(UnitClass_S19 || {});
const TFT_19_TRAIT_DATA = {
  "说唱女王": { id: "10513", name: "说唱女王", type: "origins", levels: [1] },
  "乡村音乐": { id: "10514", name: "乡村音乐", type: "origins", levels: [1] },
  "EMO": { id: "10515", name: "EMO", type: "origins", levels: [1] },
  "一只怪乐团": { id: "10517", name: "一只怪乐团", type: "origins", levels: [1] },
  "摇滚恶魔": { id: "10521", name: "摇滚恶魔", type: "origins", levels: [3, 4, 5, 7] },
  "唱片大亨": { id: "10522", name: "唱片大亨", type: "origins", levels: [1] },
  "电子舞曲": { id: "10523", name: "电子舞曲", type: "origins", levels: [2] },
  "合成器浪潮": { id: "10526", name: "合成器浪潮", type: "origins", levels: [1] },
  "高能流行": { id: "10527", name: "高能流行", type: "origins", levels: [2, 3, 4, 5] },
  "灵罗吉他": { id: "10528", name: "灵罗吉他", type: "origins", levels: [1] },
  "心之钢": { id: "10529", name: "心之钢", type: "origins", levels: [1, 3, 5, 7] },
  "国风": { id: "10530", name: "国风", type: "origins", levels: [2, 3, 4] },
  "大触打击乐": { id: "10531", name: "大触打击乐", type: "origins", levels: [2, 3, 4] },
  "离子火花": { id: "10532", name: "离子火花", type: "origins", levels: [3, 5, 7, 10] },
  "乐风仙子": { id: "10533", name: "乐风仙子", type: "origins", levels: [1] },
  "爵士乐": { id: "10534", name: "爵士乐", type: "origins", levels: [2, 3, 4] },
  "K/DA": { id: "10536", name: "K/DA", type: "origins", levels: [3, 5, 7, 10, 13, 15, 21] },
  "作曲家": { id: "10537", name: "作曲家", type: "origins", levels: [1] },
  "8比特音乐": { id: "10539", name: "8比特音乐", type: "origins", levels: [1] },
  "马里亚奇": { id: "10542", name: "马里亚奇", type: "origins", levels: [1] },
  "迪斯科": { id: "10543", name: "迪斯科", type: "origins", levels: [1] },
  "海之歌": { id: "10544", name: "海之歌", type: "origins", levels: [3, 5, 7] },
  "五杀乐队": { id: "10545", name: "五杀乐队", type: "origins", levels: [3, 5, 7] },
  "幻翎BOYS": { id: "10547", name: "幻翎BOYS", type: "origins", levels: [1] },
  "节奏大师": { id: "10548", name: "节奏大师", type: "origins", levels: [1] },
  "R&B": { id: "10550", name: "R&B", type: "origins", levels: [1, 2] },
  "独立音乐人": { id: "10551", name: "独立音乐人", type: "origins", levels: [1] },
  "明日新星": { id: "10552", name: "明日新星", type: "origins", levels: [1] },
  "超级巨星": { id: "10553", name: "超级巨星", type: "origins", levels: [1] },
  "音乐总监": { id: "10554", name: "音乐总监", type: "origins", levels: [1] },
  "气氛大王": { id: "10556", name: "气氛大王", type: "origins", levels: [1] },
  "真实伤害": { id: "10558", name: "真实伤害", type: "origins", levels: [3, 5] },
  "探戈": { id: "10559", name: "探戈", type: "origins", levels: [1] },
  "古典乐": { id: "10560", name: "古典乐", type: "origins", levels: [2, 4, 6] },
  "哥特": { id: "10561", name: "哥特", type: "origins", levels: [1] },
  "法师": { id: "10516", name: "法师", type: "classes", levels: [2, 4, 6] },
  "护卫": { id: "10518", name: "护卫", type: "classes", levels: [2, 4, 6] },
  "编舞师": { id: "10519", name: "编舞师", type: "classes", levels: [2, 3, 4, 5] },
  "合奏": { id: "10520", name: "合奏", type: "classes", levels: [3, 5] },
  "主唱": { id: "10525", name: "主唱", type: "classes", levels: [2, 4, 6] },
  "主宰": { id: "10535", name: "主宰", type: "classes", levels: [2, 4, 6] },
  "经纪人": { id: "10538", name: "经纪人", type: "classes", levels: [2, 3, 4] },
  "舞者": { id: "10540", name: "舞者", type: "classes", levels: [2, 4, 6] },
  "天才": { id: "10546", name: "天才", type: "classes", levels: [2, 3, 4, 5] },
  "非主流": { id: "10549", name: "非主流", type: "classes", levels: [2, 3, 4, 5] },
  "迅击鼓手": { id: "10555", name: "迅击鼓手", type: "classes", levels: [2, 3, 4, 5] },
  "花式射手": { id: "10557", name: "花式射手", type: "classes", levels: [2, 3, 4] },
  "音乐制作人": { id: "10562", name: "音乐制作人", type: "classes", levels: [2, 4] },
  "安可": { id: "10564", name: "安可", type: "classes", levels: [2, 4] }
};
const TFT_SPECIAL_CHESS = {
  //  特殊的棋子，比如基础装备锻造器，这种不属于英雄
  "基础装备锻造器": {
    displayName: "基础装备锻造器",
    englishId: "TFT16_ItemForge",
    price: 8,
    // what the fuck? 但数据是这么写的
    traits: [],
    origins: [],
    classes: [],
    attackRange: 0
  },
  "成装锻造器": {
    displayName: "成装锻造器",
    englishId: "TFT_ArmoryKeyCompleted",
    price: 0,
    // what the fuck? 但数据是这么写的
    traits: [],
    origins: [],
    classes: [],
    attackRange: 0
  },
  "神器装备锻造器": {
    displayName: "神器装备锻造器",
    englishId: "TFT_ArmoryKeyOrnn",
    price: 8,
    // what the fuck? 但数据是这么写的
    traits: [],
    origins: [],
    classes: [],
    attackRange: 0
  },
  "辅助装锻造器": {
    displayName: "辅助装锻造器",
    englishId: "TFT_ArmoryKeySupport",
    price: 8,
    // what the fuck? 但数据是这么写的
    traits: [],
    origins: [],
    classes: [],
    attackRange: 0
  },
  "训练假人": {
    displayName: "训练假人",
    englishId: "TFT16_TrainingDummy",
    price: 1,
    // what the fuck? 但数据是这么写的
    traits: [],
    origins: [],
    classes: [],
    attackRange: 0
  },
  "魔像": {
    displayName: "魔像",
    englishId: "TFT16_Golem",
    price: 0,
    traits: [],
    origins: [],
    classes: [],
    attackRange: 1
  },
  // 【S17】未来战士核心（备战席内显示名为"时空核心"）
  // - 由 S17 未来战士羁绊攒经验后在备战席自动生成
  // - 不可购买、不可用作上场战斗的英雄棋子
  // - 唯一可执行的操作就是"出售"，出售后返还 2 经验值
  // - 与锻造器一样：右键时不显示英雄详情面板，而是在鼠标点击位置弹出浮窗
  //   所以归类到"右键弹浮窗"的特殊棋子分组里
  "未来战士核心": {
    displayName: "未来战士核心",
    englishId: "TFT17_Timebreaker_Core",
    price: 0,
    traits: [],
    origins: [],
    classes: [],
    attackRange: 0
  }
  // "提伯斯": {
  //     displayName: "提伯斯",
  //     englishId: "TFT16_AnnieTibbers",
  //     price: 0,
  //     traits: [UnitClass_S16.Sorcerer],
  //     origins: [],
  //     classes: [UnitClass_S16.Sorcerer],
  //     attackRange: 1
  // },
};
const UNSELLABLE_BOARD_UNITS = /* @__PURE__ */ new Set([
  "训练假人",
  "魔像",
  "迷你黑洞",
  "未来战士核心"
]);
const _TFT_16_CHESS_DATA = {
  //  特殊棋子
  ...TFT_SPECIAL_CHESS,
  // 1 费棋子
  "泰达米尔": {
    displayName: "泰达米尔",
    englishId: "TFT16_Tryndamere",
    price: 2,
    traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Slayer],
    origins: [UnitOrigin_S16.Freljord],
    classes: [UnitClass_S16.Slayer],
    attackRange: 1
  },
  "俄洛伊": {
    displayName: "俄洛伊",
    englishId: "TFT16_Illaoi",
    price: 1,
    traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Bruiser],
    origins: [UnitOrigin_S16.Bilgewater],
    classes: [UnitClass_S16.Bruiser],
    attackRange: 1
  },
  "贝蕾亚": {
    displayName: "贝蕾亚",
    englishId: "TFT16_Briar",
    price: 1,
    traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Slayer, UnitClass_S16.Juggernaut],
    origins: [UnitOrigin_S16.Noxus],
    classes: [UnitClass_S16.Slayer, UnitClass_S16.Juggernaut],
    attackRange: 1
  },
  "艾尼维亚": {
    displayName: "艾尼维亚",
    englishId: "TFT16_Anivia",
    price: 1,
    traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Invoker],
    origins: [UnitOrigin_S16.Freljord],
    classes: [UnitClass_S16.Invoker],
    attackRange: 4
  },
  "嘉文四世": {
    displayName: "嘉文四世",
    englishId: "TFT16_JarvanIV",
    price: 1,
    traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Defender],
    origins: [UnitOrigin_S16.Demacia],
    classes: [UnitClass_S16.Defender],
    attackRange: 1
  },
  "烬": {
    displayName: "烬",
    englishId: "TFT16_Jhin",
    price: 1,
    traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Gunslinger],
    origins: [UnitOrigin_S16.Ionia],
    classes: [UnitClass_S16.Gunslinger],
    attackRange: 4
  },
  "凯特琳": {
    displayName: "凯特琳",
    englishId: "TFT16_Caitlyn",
    price: 1,
    traits: [UnitOrigin_S16.Piltover, UnitClass_S16.Longshot],
    origins: [UnitOrigin_S16.Piltover],
    classes: [UnitClass_S16.Longshot],
    attackRange: 6
  },
  "克格莫": {
    displayName: "克格莫",
    englishId: "TFT16_KogMaw",
    price: 1,
    traits: [UnitOrigin_S16.Void, UnitClass_S16.Sorcerer, UnitClass_S16.Longshot],
    origins: [UnitOrigin_S16.Void],
    classes: [UnitClass_S16.Sorcerer, UnitClass_S16.Longshot],
    attackRange: 6
  },
  "璐璐": {
    displayName: "璐璐",
    englishId: "TFT16_Lulu",
    price: 1,
    traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Sorcerer],
    origins: [UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Sorcerer],
    attackRange: 4
  },
  "奇亚娜": {
    displayName: "奇亚娜",
    englishId: "TFT16_Qiyana",
    price: 1,
    traits: [UnitOrigin_S16.Ixtal, UnitClass_S16.Slayer],
    origins: [UnitOrigin_S16.Ixtal],
    classes: [UnitClass_S16.Slayer],
    attackRange: 1
  },
  "兰博": {
    displayName: "兰博",
    englishId: "TFT16_Rumble",
    price: 1,
    traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Defender],
    origins: [UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Defender],
    attackRange: 1
  },
  "慎": {
    displayName: "慎",
    englishId: "TFT16_Shen",
    price: 1,
    traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Bruiser],
    origins: [UnitOrigin_S16.Ionia],
    classes: [UnitClass_S16.Bruiser],
    attackRange: 1
  },
  "娑娜": {
    displayName: "娑娜",
    englishId: "TFT16_Sona",
    price: 1,
    traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Invoker],
    origins: [UnitOrigin_S16.Demacia],
    classes: [UnitClass_S16.Invoker],
    attackRange: 4
  },
  "佛耶戈": {
    displayName: "佛耶戈",
    englishId: "TFT16_Viego",
    price: 1,
    traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Rapidfire],
    origins: [UnitOrigin_S16.ShadowIsles],
    classes: [UnitClass_S16.Rapidfire],
    attackRange: 1
  },
  "布里茨": {
    displayName: "布里茨",
    englishId: "TFT16_Blitzcrank",
    price: 1,
    traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Juggernaut],
    origins: [UnitOrigin_S16.Zaun],
    classes: [UnitClass_S16.Juggernaut],
    attackRange: 1
  },
  // 2 费棋子
  "厄斐琉斯": {
    displayName: "厄斐琉斯",
    englishId: "TFT16_Aphelios",
    price: 2,
    traits: [UnitOrigin_S16.Targon],
    origins: [UnitOrigin_S16.Targon],
    classes: [],
    attackRange: 4
  },
  "艾希": {
    displayName: "艾希",
    englishId: "TFT16_Ashe",
    price: 2,
    traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Rapidfire],
    origins: [UnitOrigin_S16.Freljord],
    classes: [UnitClass_S16.Rapidfire],
    attackRange: 4
  },
  "科加斯": {
    displayName: "科加斯",
    englishId: "TFT16_ChoGath",
    price: 2,
    traits: [UnitOrigin_S16.Void, UnitClass_S16.Juggernaut],
    origins: [UnitOrigin_S16.Void],
    classes: [UnitClass_S16.Juggernaut],
    attackRange: 1
  },
  "崔斯特": {
    displayName: "崔斯特",
    englishId: "TFT16_TwistedFate",
    price: 2,
    traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Rapidfire],
    origins: [UnitOrigin_S16.Bilgewater],
    classes: [UnitClass_S16.Rapidfire],
    attackRange: 4
  },
  "艾克": {
    displayName: "艾克",
    englishId: "TFT16_Ekko",
    price: 2,
    traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Magus],
    origins: [UnitOrigin_S16.Zaun],
    classes: [UnitClass_S16.Magus],
    attackRange: 1
  },
  "格雷福斯": {
    displayName: "格雷福斯",
    englishId: "TFT16_Graves",
    price: 2,
    traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Gunslinger],
    origins: [UnitOrigin_S16.Bilgewater],
    classes: [UnitClass_S16.Gunslinger],
    attackRange: 2
  },
  "妮蔻": {
    displayName: "妮蔻",
    englishId: "TFT16_Neeko",
    price: 2,
    traits: [UnitOrigin_S16.Ixtal, UnitClass_S16.Sorcerer, UnitClass_S16.Defender],
    origins: [UnitOrigin_S16.Ixtal],
    classes: [UnitClass_S16.Sorcerer, UnitClass_S16.Defender],
    attackRange: 1
  },
  "奥莉安娜": {
    displayName: "奥莉安娜",
    englishId: "TFT16_Orianna",
    price: 2,
    traits: [UnitOrigin_S16.Piltover, UnitClass_S16.Invoker],
    origins: [UnitOrigin_S16.Piltover],
    classes: [UnitClass_S16.Invoker],
    attackRange: 4
  },
  "波比": {
    displayName: "波比",
    englishId: "TFT16_Poppy",
    price: 2,
    traits: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Yordle, UnitClass_S16.Juggernaut],
    origins: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Juggernaut],
    attackRange: 1
  },
  "雷克塞": {
    displayName: "雷克塞",
    englishId: "TFT16_RekSai",
    price: 2,
    traits: [UnitOrigin_S16.Void, UnitClass_S16.Vanquisher],
    origins: [UnitOrigin_S16.Void],
    classes: [UnitClass_S16.Vanquisher],
    attackRange: 1
  },
  "赛恩": {
    displayName: "赛恩",
    englishId: "TFT16_Sion",
    price: 2,
    traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Bruiser],
    origins: [UnitOrigin_S16.Noxus],
    classes: [UnitClass_S16.Bruiser],
    attackRange: 1
  },
  "提莫": {
    displayName: "提莫",
    englishId: "TFT16_Teemo",
    price: 2,
    traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Longshot],
    origins: [UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Longshot],
    attackRange: 6
  },
  "崔丝塔娜": {
    displayName: "崔丝塔娜",
    englishId: "TFT16_Tristana",
    price: 2,
    traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Gunslinger],
    origins: [UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Gunslinger],
    attackRange: 4
  },
  "蔚": {
    displayName: "蔚",
    englishId: "TFT16_Vi",
    price: 2,
    traits: [UnitOrigin_S16.Piltover, UnitOrigin_S16.Zaun, UnitClass_S16.Defender],
    origins: [UnitOrigin_S16.Piltover, UnitOrigin_S16.Zaun],
    classes: [UnitClass_S16.Defender],
    attackRange: 1
  },
  "亚索": {
    displayName: "亚索",
    englishId: "TFT16_Yasuo",
    price: 2,
    traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Slayer],
    origins: [UnitOrigin_S16.Ionia],
    classes: [UnitClass_S16.Slayer],
    attackRange: 1
  },
  "约里克": {
    displayName: "约里克",
    englishId: "TFT16_Yorick",
    price: 2,
    traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Warden],
    origins: [UnitOrigin_S16.ShadowIsles],
    classes: [UnitClass_S16.Warden],
    attackRange: 1
  },
  "赵信": {
    displayName: "赵信",
    englishId: "TFT16_XinZhao",
    price: 2,
    traits: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Ionia, UnitClass_S16.Warden],
    origins: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Ionia],
    classes: [UnitClass_S16.Warden],
    attackRange: 1
  },
  // 3 费棋子
  "阿狸": {
    displayName: "阿狸",
    englishId: "TFT16_Ahri",
    price: 3,
    traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Sorcerer],
    origins: [UnitOrigin_S16.Ionia],
    classes: [UnitClass_S16.Sorcerer],
    attackRange: 4
  },
  "巴德": {
    displayName: "巴德",
    englishId: "TFT16_Bard",
    price: 3,
    traits: [UnitOrigin_S16.Caretaker],
    origins: [UnitOrigin_S16.Caretaker],
    classes: [],
    attackRange: 4
  },
  "德莱文": {
    displayName: "德莱文",
    englishId: "TFT16_Draven",
    price: 3,
    traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Rapidfire],
    origins: [UnitOrigin_S16.Noxus],
    classes: [UnitClass_S16.Rapidfire],
    attackRange: 4
  },
  "德莱厄斯": {
    displayName: "德莱厄斯",
    englishId: "TFT16_Darius",
    price: 3,
    traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Defender],
    origins: [UnitOrigin_S16.Noxus],
    classes: [UnitClass_S16.Defender],
    attackRange: 1
  },
  "格温": {
    displayName: "格温",
    englishId: "TFT16_Gwen",
    price: 3,
    traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Magus],
    origins: [UnitOrigin_S16.ShadowIsles],
    classes: [UnitClass_S16.Magus],
    attackRange: 1
  },
  "金克丝": {
    displayName: "金克丝",
    englishId: "TFT16_Jinx",
    price: 3,
    traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Gunslinger],
    origins: [UnitOrigin_S16.Zaun],
    classes: [UnitClass_S16.Gunslinger],
    attackRange: 4
  },
  "凯南": {
    displayName: "凯南",
    englishId: "TFT16_Kennen",
    price: 3,
    traits: [UnitOrigin_S16.Ionia, UnitOrigin_S16.Yordle, UnitClass_S16.Defender],
    origins: [UnitOrigin_S16.Ionia, UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Defender],
    attackRange: 1
  },
  "可酷伯与悠米": {
    displayName: "可酷伯与悠米",
    englishId: "TFT16_Kobuko",
    price: 3,
    traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Bruiser, UnitClass_S16.Invoker],
    origins: [UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Bruiser, UnitClass_S16.Invoker],
    attackRange: 1
  },
  "乐芙兰": {
    displayName: "乐芙兰",
    englishId: "TFT16_Leblanc",
    price: 3,
    traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Invoker],
    origins: [UnitOrigin_S16.Noxus],
    classes: [UnitClass_S16.Invoker],
    attackRange: 4
  },
  "洛里斯": {
    displayName: "洛里斯",
    englishId: "TFT16_Loris",
    price: 3,
    traits: [UnitOrigin_S16.Piltover, UnitClass_S16.Warden],
    origins: [UnitOrigin_S16.Piltover],
    classes: [UnitClass_S16.Warden],
    attackRange: 1
  },
  "玛尔扎哈": {
    displayName: "玛尔扎哈",
    englishId: "TFT16_Malzahar",
    price: 3,
    traits: [UnitOrigin_S16.Void, UnitClass_S16.Magus],
    origins: [UnitOrigin_S16.Void],
    classes: [UnitClass_S16.Magus],
    attackRange: 4
  },
  "米利欧": {
    displayName: "米利欧",
    englishId: "TFT16_Milio",
    price: 3,
    traits: [UnitOrigin_S16.Ixtal, UnitClass_S16.Invoker],
    origins: [UnitOrigin_S16.Ixtal],
    classes: [UnitClass_S16.Invoker],
    attackRange: 4
  },
  "诺提勒斯": {
    displayName: "诺提勒斯",
    englishId: "TFT16_Nautilus",
    price: 3,
    traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Juggernaut, UnitClass_S16.Warden],
    origins: [UnitOrigin_S16.Bilgewater],
    classes: [UnitClass_S16.Juggernaut, UnitClass_S16.Warden],
    attackRange: 1
  },
  "普朗克": {
    displayName: "普朗克",
    englishId: "TFT16_Gangplank",
    price: 3,
    traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Slayer, UnitClass_S16.Vanquisher],
    origins: [UnitOrigin_S16.Bilgewater],
    classes: [UnitClass_S16.Slayer, UnitClass_S16.Vanquisher],
    attackRange: 1
  },
  "瑟庄妮": {
    displayName: "瑟庄妮",
    englishId: "TFT16_Sejuani",
    price: 3,
    traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Defender],
    origins: [UnitOrigin_S16.Freljord],
    classes: [UnitClass_S16.Defender],
    attackRange: 1
  },
  "薇恩": {
    displayName: "薇恩",
    englishId: "TFT16_Vayne",
    price: 3,
    traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Longshot],
    origins: [UnitOrigin_S16.Demacia],
    classes: [UnitClass_S16.Longshot],
    attackRange: 4
  },
  "蒙多医生": {
    displayName: "蒙多医生",
    englishId: "TFT16_DrMundo",
    price: 3,
    traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Bruiser],
    origins: [UnitOrigin_S16.Zaun],
    classes: [UnitClass_S16.Bruiser],
    attackRange: 1
  },
  // 4 费棋子
  "安蓓萨": {
    displayName: "安蓓萨",
    englishId: "TFT16_Ambessa",
    price: 4,
    traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Vanquisher],
    origins: [UnitOrigin_S16.Noxus],
    classes: [UnitClass_S16.Vanquisher],
    attackRange: 1
  },
  "卑尔维斯": {
    displayName: "卑尔维斯",
    englishId: "TFT16_BelVeth",
    price: 4,
    traits: [UnitOrigin_S16.Void, UnitClass_S16.Slayer],
    origins: [UnitOrigin_S16.Void],
    classes: [UnitClass_S16.Slayer],
    attackRange: 2
  },
  "布隆": {
    displayName: "布隆",
    englishId: "TFT16_Braum",
    price: 4,
    traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Warden],
    origins: [UnitOrigin_S16.Freljord],
    classes: [UnitClass_S16.Warden],
    attackRange: 1
  },
  "黛安娜": {
    displayName: "黛安娜",
    englishId: "TFT16_Diana",
    price: 4,
    traits: [UnitOrigin_S16.Targon],
    origins: [UnitOrigin_S16.Targon],
    classes: [],
    attackRange: 1
  },
  "盖伦": {
    displayName: "盖伦",
    englishId: "TFT16_Garen",
    price: 4,
    traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Defender],
    origins: [UnitOrigin_S16.Demacia],
    classes: [UnitClass_S16.Defender],
    attackRange: 1
  },
  "卡莉丝塔": {
    displayName: "卡莉丝塔",
    englishId: "TFT16_Kalista",
    price: 4,
    traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Vanquisher],
    origins: [UnitOrigin_S16.ShadowIsles],
    classes: [UnitClass_S16.Vanquisher],
    attackRange: 4
  },
  "卡莎": {
    displayName: "卡莎",
    englishId: "TFT16_Kaisa",
    price: 4,
    traits: [UnitOrigin_S16.Assimilator, UnitOrigin_S16.Void, UnitClass_S16.Longshot],
    origins: [UnitOrigin_S16.Assimilator, UnitOrigin_S16.Void],
    classes: [UnitClass_S16.Longshot],
    attackRange: 6
  },
  "蕾欧娜": {
    displayName: "蕾欧娜",
    englishId: "TFT16_Leona",
    price: 4,
    traits: [UnitOrigin_S16.Targon],
    origins: [UnitOrigin_S16.Targon],
    classes: [],
    attackRange: 1
  },
  "丽桑卓": {
    displayName: "丽桑卓",
    englishId: "TFT16_Lissandra",
    price: 4,
    traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Invoker],
    origins: [UnitOrigin_S16.Freljord],
    classes: [UnitClass_S16.Invoker],
    attackRange: 4
  },
  "拉克丝": {
    displayName: "拉克丝",
    englishId: "TFT16_Lux",
    price: 4,
    traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Sorcerer],
    origins: [UnitOrigin_S16.Demacia],
    classes: [UnitClass_S16.Sorcerer],
    attackRange: 4
  },
  "厄运小姐": {
    displayName: "厄运小姐",
    englishId: "TFT16_MissFortune",
    price: 4,
    traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Gunslinger],
    origins: [UnitOrigin_S16.Bilgewater],
    classes: [UnitClass_S16.Gunslinger],
    attackRange: 4
  },
  "内瑟斯": {
    displayName: "内瑟斯",
    englishId: "TFT16_Nasus",
    price: 4,
    traits: [UnitOrigin_S16.Shurima],
    origins: [UnitOrigin_S16.Shurima],
    classes: [],
    attackRange: 1
  },
  "奈德丽": {
    displayName: "奈德丽",
    englishId: "TFT16_Nidalee",
    price: 4,
    traits: [UnitOrigin_S16.Ixtal, UnitOrigin_S16.Huntress],
    origins: [UnitOrigin_S16.Ixtal, UnitOrigin_S16.Huntress],
    classes: [],
    attackRange: 1
  },
  "雷克顿": {
    displayName: "雷克顿",
    englishId: "TFT16_Renekton",
    price: 4,
    traits: [UnitOrigin_S16.Shurima],
    origins: [UnitOrigin_S16.Shurima],
    classes: [],
    attackRange: 1
  },
  "萨勒芬妮": {
    displayName: "萨勒芬妮",
    englishId: "TFT16_Seraphine",
    price: 4,
    traits: [UnitOrigin_S16.Piltover, UnitClass_S16.Magus],
    origins: [UnitOrigin_S16.Piltover],
    classes: [UnitClass_S16.Magus],
    attackRange: 4
  },
  "辛吉德": {
    displayName: "辛吉德",
    englishId: "TFT16_Singed",
    price: 4,
    traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Juggernaut],
    origins: [UnitOrigin_S16.Zaun],
    classes: [UnitClass_S16.Juggernaut],
    attackRange: 1
  },
  "斯卡纳": {
    displayName: "斯卡纳",
    englishId: "TFT16_Skarner",
    price: 4,
    traits: [UnitOrigin_S16.Ixtal],
    origins: [UnitOrigin_S16.Ixtal],
    classes: [],
    attackRange: 1
  },
  "斯维因": {
    displayName: "斯维因",
    englishId: "TFT16_Swain",
    price: 4,
    traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Sorcerer, UnitClass_S16.Juggernaut],
    origins: [UnitOrigin_S16.Noxus],
    classes: [UnitClass_S16.Sorcerer, UnitClass_S16.Juggernaut],
    attackRange: 2
  },
  "孙悟空": {
    displayName: "孙悟空",
    englishId: "TFT16_Wukong",
    price: 4,
    traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Bruiser],
    origins: [UnitOrigin_S16.Ionia],
    classes: [UnitClass_S16.Bruiser],
    attackRange: 1
  },
  "塔里克": {
    displayName: "塔里克",
    englishId: "TFT16_Taric",
    price: 4,
    traits: [UnitOrigin_S16.Targon],
    origins: [UnitOrigin_S16.Targon],
    classes: [],
    attackRange: 1
  },
  "维迦": {
    displayName: "维迦",
    englishId: "TFT16_Veigar",
    price: 4,
    traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Sorcerer],
    origins: [UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Sorcerer],
    attackRange: 4
  },
  "沃里克": {
    displayName: "沃里克",
    englishId: "TFT16_Warwick",
    price: 4,
    traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Rapidfire],
    origins: [UnitOrigin_S16.Zaun],
    classes: [UnitClass_S16.Rapidfire],
    attackRange: 1
  },
  "永恩": {
    displayName: "永恩",
    englishId: "TFT16_Yone",
    price: 4,
    traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Slayer],
    origins: [UnitOrigin_S16.Ionia],
    classes: [UnitClass_S16.Slayer],
    attackRange: 1
  },
  "芸阿娜": {
    displayName: "芸阿娜",
    englishId: "TFT16_Yunara",
    price: 4,
    traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Rapidfire],
    origins: [UnitOrigin_S16.Ionia],
    classes: [UnitClass_S16.Rapidfire],
    attackRange: 4
  },
  // 5 费棋子
  "亚托克斯": {
    displayName: "亚托克斯",
    englishId: "TFT16_Aatrox",
    price: 5,
    traits: [UnitOrigin_S16.Darkin, UnitClass_S16.Slayer],
    origins: [UnitOrigin_S16.Darkin],
    classes: [UnitClass_S16.Slayer],
    attackRange: 1
  },
  "安妮": {
    displayName: "安妮",
    englishId: "TFT16_Annie",
    price: 5,
    traits: [UnitOrigin_S16.DarkChild, UnitClass_S16.Sorcerer],
    origins: [UnitOrigin_S16.DarkChild],
    classes: [UnitClass_S16.Sorcerer],
    attackRange: 4
  },
  "阿兹尔": {
    displayName: "阿兹尔",
    englishId: "TFT16_Azir",
    price: 5,
    traits: [UnitOrigin_S16.Shurima, UnitOrigin_S16.Emperor, UnitClass_S16.Magus],
    origins: [UnitOrigin_S16.Shurima, UnitOrigin_S16.Emperor],
    classes: [UnitClass_S16.Magus],
    attackRange: 4
  },
  "费德提克": {
    displayName: "费德提克",
    englishId: "TFT16_Fiddlesticks",
    price: 5,
    traits: [UnitOrigin_S16.Harvester, UnitClass_S16.Vanquisher],
    origins: [UnitOrigin_S16.Harvester],
    classes: [UnitClass_S16.Vanquisher],
    attackRange: 2
  },
  "吉格斯": {
    displayName: "吉格斯",
    englishId: "TFT16_Ziggs",
    price: 5,
    traits: [UnitOrigin_S16.Zaun, UnitOrigin_S16.Yordle, UnitClass_S16.Longshot],
    origins: [UnitOrigin_S16.Zaun, UnitOrigin_S16.Yordle],
    classes: [UnitClass_S16.Longshot],
    attackRange: 6
  },
  "加里奥": {
    displayName: "加里奥",
    englishId: "TFT16_Galio",
    price: 5,
    traits: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Heroic],
    origins: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Heroic],
    classes: [],
    attackRange: 1
  },
  "基兰": {
    displayName: "基兰",
    englishId: "TFT16_Zilean",
    price: 5,
    traits: [UnitOrigin_S16.Chronokeeper, UnitClass_S16.Invoker],
    origins: [UnitOrigin_S16.Chronokeeper],
    classes: [UnitClass_S16.Invoker],
    attackRange: 4
  },
  "千珏": {
    displayName: "千珏",
    englishId: "TFT16_Kindred",
    price: 5,
    traits: [UnitOrigin_S16.Kindred, UnitClass_S16.Rapidfire],
    origins: [UnitOrigin_S16.Kindred],
    classes: [UnitClass_S16.Rapidfire],
    attackRange: 4
  },
  "卢锡安与赛娜": {
    displayName: "卢锡安与赛娜",
    englishId: "TFT16_Lucian",
    price: 5,
    traits: [UnitOrigin_S16.Soulbound, UnitClass_S16.Gunslinger],
    origins: [UnitOrigin_S16.Soulbound],
    classes: [UnitClass_S16.Gunslinger],
    attackRange: 4
  },
  "梅尔": {
    displayName: "梅尔",
    englishId: "TFT16_Mel",
    price: 5,
    traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Magus],
    origins: [UnitOrigin_S16.Noxus],
    classes: [UnitClass_S16.Magus],
    attackRange: 4
  },
  "奥恩": {
    displayName: "奥恩",
    englishId: "TFT16_Ornn",
    price: 5,
    traits: [UnitOrigin_S16.Blacksmith, UnitClass_S16.Warden],
    origins: [UnitOrigin_S16.Blacksmith],
    classes: [UnitClass_S16.Warden],
    attackRange: 1
  },
  "瑟提": {
    displayName: "瑟提",
    englishId: "TFT16_Sett",
    price: 5,
    traits: [UnitOrigin_S16.Ionia, UnitOrigin_S16.TheBoss],
    origins: [UnitOrigin_S16.Ionia, UnitOrigin_S16.TheBoss],
    classes: [],
    attackRange: 1
  },
  "希瓦娜": {
    displayName: "希瓦娜",
    englishId: "TFT16_Shyvana",
    price: 5,
    traits: [UnitOrigin_S16.Dragonborn, UnitClass_S16.Juggernaut],
    origins: [UnitOrigin_S16.Dragonborn],
    classes: [UnitClass_S16.Juggernaut],
    attackRange: 1
  },
  "塔姆": {
    displayName: "塔姆",
    englishId: "TFT16_TahmKench",
    price: 5,
    traits: [UnitOrigin_S16.Bilgewater, UnitOrigin_S16.Glutton, UnitClass_S16.Bruiser],
    origins: [UnitOrigin_S16.Bilgewater, UnitOrigin_S16.Glutton],
    classes: [UnitClass_S16.Bruiser],
    attackRange: 1
  },
  "锤石": {
    displayName: "锤石",
    englishId: "TFT16_Thresh",
    price: 5,
    traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Warden],
    origins: [UnitOrigin_S16.ShadowIsles],
    classes: [UnitClass_S16.Warden],
    attackRange: 1
  },
  "沃利贝尔": {
    displayName: "沃利贝尔",
    englishId: "TFT16_Volibear",
    price: 5,
    traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Bruiser],
    origins: [UnitOrigin_S16.Freljord],
    classes: [UnitClass_S16.Bruiser],
    attackRange: 1
  },
  // 特殊/高费羁绊单位（价格 7）
  "奥瑞利安·索尔": {
    displayName: "奥瑞利安·索尔",
    englishId: "TFT16_AurelionSol",
    price: 7,
    traits: [UnitOrigin_S16.Starforger, UnitOrigin_S16.Targon],
    origins: [UnitOrigin_S16.Starforger, UnitOrigin_S16.Targon],
    classes: [],
    attackRange: 4
  },
  "纳什男爵": {
    displayName: "纳什男爵",
    englishId: "TFT16_BaronNashor",
    price: 7,
    traits: [UnitOrigin_S16.Void, UnitOrigin_S16.Baron],
    origins: [UnitOrigin_S16.Void, UnitOrigin_S16.Baron],
    classes: [],
    attackRange: 2
  },
  "瑞兹": {
    displayName: "瑞兹",
    englishId: "TFT16_Ryze",
    price: 7,
    traits: [UnitOrigin_S16.RuneMage],
    origins: [UnitOrigin_S16.RuneMage],
    classes: [],
    attackRange: 4
  },
  "亚恒": {
    displayName: "亚恒",
    englishId: "tft16_Zaahen",
    price: 7,
    traits: [UnitOrigin_S16.Darkin, UnitOrigin_S16.Immortal],
    origins: [UnitOrigin_S16.Darkin, UnitOrigin_S16.Immortal],
    classes: [],
    attackRange: 2
  },
  // 特殊召唤物/机甲/其他
  "海克斯霸龙": {
    displayName: "海克斯霸龙",
    englishId: "TFT16_THex",
    price: 5,
    // 官方数据是5费
    traits: [UnitOrigin_S16.HexMech, UnitOrigin_S16.Piltover, UnitClass_S16.Gunslinger],
    origins: [UnitOrigin_S16.HexMech, UnitOrigin_S16.Piltover],
    classes: [UnitClass_S16.Gunslinger],
    attackRange: 2
  },
  "佐伊": {
    displayName: "佐伊",
    englishId: "TFT16_Zoe",
    price: 3,
    // 官方数据是3费
    traits: [UnitOrigin_S16.Targon],
    origins: [UnitOrigin_S16.Targon],
    classes: [],
    attackRange: 4
  },
  "菲兹": {
    displayName: "菲兹",
    englishId: "TFT16_Fizz",
    price: 4,
    // 官方数据是4费
    traits: [UnitOrigin_S16.Bilgewater, UnitOrigin_S16.Yordle],
    origins: [UnitOrigin_S16.Bilgewater, UnitOrigin_S16.Yordle],
    classes: [],
    // 官方数据 jobs 为空
    attackRange: 1
  }
};
const _TFT_4_CHESS_DATA = {
  //  特殊棋子
  ...TFT_SPECIAL_CHESS,
  // 1 费棋子
  "内瑟斯": {
    displayName: "内瑟斯",
    englishId: "TFT4_Nasus",
    price: 1,
    traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Syphoner],
    origins: [UnitOrigin_S4_5.Divine],
    classes: [UnitClass_S4_5.Syphoner],
    attackRange: 1
  },
  "崔丝塔娜": {
    displayName: "崔丝塔娜",
    englishId: "TFT4_Tristana",
    price: 1,
    traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Sharpshooter],
    origins: [UnitOrigin_S4_5.Dragonsoul],
    classes: [UnitClass_S4_5.Sharpshooter],
    attackRange: 5
  },
  "黛安娜": {
    displayName: "黛安娜",
    englishId: "TFT4b_Diana",
    price: 1,
    traits: [UnitOrigin_S4_5.Spirit, UnitClass_S4_5.Assassin],
    origins: [UnitOrigin_S4_5.Spirit],
    classes: [UnitClass_S4_5.Assassin],
    attackRange: 1
  },
  "伊莉丝": {
    displayName: "伊莉丝",
    englishId: "TFT4_Elise",
    price: 1,
    traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Keeper],
    origins: [UnitOrigin_S4_5.Cultist],
    classes: [UnitClass_S4_5.Keeper],
    attackRange: 2
  },
  "盖伦": {
    displayName: "盖伦",
    englishId: "TFT4_Garen",
    price: 1,
    traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Vanguard],
    origins: [UnitOrigin_S4_5.Warlord],
    classes: [UnitClass_S4_5.Vanguard],
    attackRange: 1
  },
  "茂凯": {
    displayName: "茂凯",
    englishId: "TFT4_Maokai",
    price: 1,
    traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Brawler],
    origins: [UnitOrigin_S4_5.Elderwood],
    classes: [UnitClass_S4_5.Brawler],
    attackRange: 1
  },
  "奈德丽": {
    displayName: "奈德丽",
    englishId: "TFT4_Nidalee",
    price: 1,
    traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Sharpshooter],
    origins: [UnitOrigin_S4_5.Warlord],
    classes: [UnitClass_S4_5.Sharpshooter],
    attackRange: 5
  },
  "崔斯特": {
    displayName: "崔斯特",
    englishId: "TFT4_TwistedFate",
    price: 1,
    traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Mage],
    origins: [UnitOrigin_S4_5.Cultist],
    classes: [UnitClass_S4_5.Mage],
    attackRange: 5
  },
  "孙悟空": {
    displayName: "孙悟空",
    englishId: "TFT4_Wukong",
    price: 1,
    traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Vanguard],
    origins: [UnitOrigin_S4_5.Divine],
    classes: [UnitClass_S4_5.Vanguard],
    attackRange: 1
  },
  "亚索": {
    displayName: "亚索",
    englishId: "TFT4_Yasuo",
    price: 1,
    traits: [UnitOrigin_S4_5.Exile, UnitClass_S4_5.Duelist],
    origins: [UnitOrigin_S4_5.Exile],
    classes: [UnitClass_S4_5.Duelist],
    attackRange: 1
  },
  "布兰德": {
    displayName: "布兰德",
    englishId: "TFT4_Brand",
    price: 1,
    traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Mage],
    origins: [UnitOrigin_S4_5.Dragonsoul],
    classes: [UnitClass_S4_5.Mage],
    attackRange: 5
  },
  "菲奥娜": {
    displayName: "菲奥娜",
    englishId: "TFT4_Fiora",
    price: 1,
    traits: [UnitOrigin_S4_5.Enlightened, UnitClass_S4_5.Duelist],
    origins: [UnitOrigin_S4_5.Enlightened],
    classes: [UnitClass_S4_5.Duelist],
    attackRange: 1
  },
  "塔姆": {
    displayName: "塔姆",
    englishId: "TFT4_TahmKench",
    price: 1,
    traits: [UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Brawler],
    origins: [UnitOrigin_S4_5.Fortune],
    classes: [UnitClass_S4_5.Brawler],
    attackRange: 1
  },
  // 2 费棋子
  "安妮": {
    displayName: "安妮",
    englishId: "TFT4_Annie",
    price: 2,
    traits: [UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Mage],
    origins: [UnitOrigin_S4_5.Fortune],
    classes: [UnitClass_S4_5.Mage],
    attackRange: 2
  },
  "劫": {
    displayName: "劫",
    englishId: "TFT4b_Zed",
    price: 2,
    traits: [UnitOrigin_S4_5.Ninja, UnitClass_S4_5.Slayer],
    origins: [UnitOrigin_S4_5.Ninja],
    classes: [UnitClass_S4_5.Slayer],
    attackRange: 1
  },
  "迦娜": {
    displayName: "迦娜",
    englishId: "TFT4_Janna",
    price: 2,
    traits: [UnitOrigin_S4_5.Enlightened, UnitClass_S4_5.Mystic],
    origins: [UnitOrigin_S4_5.Enlightened],
    classes: [UnitClass_S4_5.Mystic],
    attackRange: 5
  },
  "弗拉基米尔": {
    displayName: "弗拉基米尔",
    englishId: "TFT4_Vladimir",
    price: 2,
    traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Syphoner],
    origins: [UnitOrigin_S4_5.Cultist],
    classes: [UnitClass_S4_5.Syphoner],
    attackRange: 2
  },
  "派克": {
    displayName: "派克",
    englishId: "TFT4_Pyke",
    price: 2,
    traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Assassin, UnitClass_S4_5.Slayer],
    origins: [UnitOrigin_S4_5.Cultist],
    classes: [UnitClass_S4_5.Assassin, UnitClass_S4_5.Slayer],
    attackRange: 1
  },
  "蔚": {
    displayName: "蔚",
    englishId: "TFT4_Vi",
    price: 2,
    traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Brawler],
    origins: [UnitOrigin_S4_5.Warlord],
    classes: [UnitClass_S4_5.Brawler],
    attackRange: 1
  },
  "提莫": {
    displayName: "提莫",
    englishId: "TFT4_Teemo",
    price: 2,
    traits: [UnitOrigin_S4_5.Spirit, UnitClass_S4_5.Sharpshooter],
    origins: [UnitOrigin_S4_5.Spirit],
    classes: [UnitClass_S4_5.Sharpshooter],
    attackRange: 5
  },
  "诺提勒斯": {
    displayName: "诺提勒斯",
    englishId: "TFT4_Nautilus",
    price: 2,
    traits: [UnitOrigin_S4_5.Fabled, UnitClass_S4_5.Vanguard],
    origins: [UnitOrigin_S4_5.Fabled],
    classes: [UnitClass_S4_5.Vanguard],
    attackRange: 1
  },
  "璐璐": {
    displayName: "璐璐",
    englishId: "TFT4_Lulu",
    price: 2,
    traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Mage],
    origins: [UnitOrigin_S4_5.Elderwood],
    classes: [UnitClass_S4_5.Mage],
    attackRange: 5
  },
  "嘉文四世": {
    displayName: "嘉文四世",
    englishId: "TFT4_JarvanIV",
    price: 2,
    traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Keeper],
    origins: [UnitOrigin_S4_5.Warlord],
    classes: [UnitClass_S4_5.Keeper],
    attackRange: 1
  },
  "贾克斯": {
    displayName: "贾克斯",
    englishId: "TFT4_Jax",
    price: 2,
    traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Duelist],
    origins: [UnitOrigin_S4_5.Divine],
    classes: [UnitClass_S4_5.Duelist],
    attackRange: 1
  },
  "洛": {
    displayName: "洛",
    englishId: "TFT4_Rakan",
    price: 2,
    traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Keeper],
    origins: [UnitOrigin_S4_5.Elderwood],
    classes: [UnitClass_S4_5.Keeper],
    attackRange: 2
  },
  "布隆": {
    displayName: "布隆",
    englishId: "TFT4_Braum",
    price: 2,
    traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Vanguard],
    origins: [UnitOrigin_S4_5.Dragonsoul],
    classes: [UnitClass_S4_5.Vanguard],
    attackRange: 1
  },
  // 3 费棋子
  "阿卡丽": {
    displayName: "阿卡丽",
    englishId: "TFT4_Akali",
    price: 3,
    traits: [UnitOrigin_S4_5.Ninja, UnitClass_S4_5.Assassin],
    origins: [UnitOrigin_S4_5.Ninja],
    classes: [UnitClass_S4_5.Assassin],
    attackRange: 1
  },
  "千珏": {
    displayName: "千珏",
    englishId: "TFT4b_Kindred",
    price: 3,
    traits: [UnitOrigin_S4_5.Spirit, UnitClass_S4_5.Executioner],
    origins: [UnitOrigin_S4_5.Spirit],
    classes: [UnitClass_S4_5.Executioner],
    attackRange: 3
  },
  "艾瑞莉娅": {
    displayName: "艾瑞莉娅",
    englishId: "TFT4_Irelia",
    price: 3,
    traits: [UnitOrigin_S4_5.Enlightened, UnitOrigin_S4_5.Divine, UnitClass_S4_5.Adept],
    origins: [UnitOrigin_S4_5.Enlightened, UnitOrigin_S4_5.Divine],
    classes: [UnitClass_S4_5.Adept],
    attackRange: 1
  },
  "希瓦娜": {
    displayName: "希瓦娜",
    englishId: "TFT4_Shyvana",
    price: 3,
    traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Brawler],
    origins: [UnitOrigin_S4_5.Dragonsoul],
    classes: [UnitClass_S4_5.Brawler],
    attackRange: 1
  },
  "卡莉丝塔": {
    displayName: "卡莉丝塔",
    englishId: "TFT4_Kalista",
    price: 3,
    traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Duelist],
    origins: [UnitOrigin_S4_5.Cultist],
    classes: [UnitClass_S4_5.Duelist],
    attackRange: 5
  },
  "凯南": {
    displayName: "凯南",
    englishId: "TFT4_Kennen",
    price: 3,
    traits: [UnitOrigin_S4_5.Ninja, UnitClass_S4_5.Keeper],
    origins: [UnitOrigin_S4_5.Ninja],
    classes: [UnitClass_S4_5.Keeper],
    attackRange: 2
  },
  "努努和威朗普": {
    displayName: "努努和威朗普",
    englishId: "TFT4_Nunu",
    price: 3,
    traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Brawler],
    origins: [UnitOrigin_S4_5.Elderwood],
    classes: [UnitClass_S4_5.Brawler],
    attackRange: 1
  },
  "希维尔": {
    displayName: "希维尔",
    englishId: "TFT4_Sivir",
    price: 3,
    traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Sharpshooter],
    origins: [UnitOrigin_S4_5.Cultist],
    classes: [UnitClass_S4_5.Sharpshooter],
    attackRange: 5
  },
  "妮蔻": {
    displayName: "妮蔻",
    englishId: "TFT4_Neeko",
    price: 3,
    traits: [UnitOrigin_S4_5.Fabled, UnitClass_S4_5.Mystic],
    origins: [UnitOrigin_S4_5.Fabled],
    classes: [UnitClass_S4_5.Mystic],
    attackRange: 5
  },
  "德莱厄斯": {
    displayName: "德莱厄斯",
    englishId: "TFT4_Darius",
    price: 3,
    traits: [UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Slayer],
    origins: [UnitOrigin_S4_5.Fortune],
    classes: [UnitClass_S4_5.Slayer],
    attackRange: 1
  },
  "维迦": {
    displayName: "维迦",
    englishId: "TFT4_Veigar",
    price: 3,
    traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Mage],
    origins: [UnitOrigin_S4_5.Elderwood],
    classes: [UnitClass_S4_5.Mage],
    attackRange: 5
  },
  "悠米": {
    displayName: "悠米",
    englishId: "TFT4_Yuumi",
    price: 3,
    traits: [UnitOrigin_S4_5.Spirit, UnitClass_S4_5.Mystic],
    origins: [UnitOrigin_S4_5.Spirit],
    classes: [UnitClass_S4_5.Mystic],
    attackRange: 3
  },
  "卡特琳娜": {
    displayName: "卡特琳娜",
    englishId: "TFT4_Katarina",
    price: 3,
    traits: [UnitOrigin_S4_5.Warlord, UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Assassin],
    origins: [UnitOrigin_S4_5.Warlord, UnitOrigin_S4_5.Fortune],
    classes: [UnitClass_S4_5.Assassin],
    attackRange: 1
  },
  // 4 费棋子
  "亚托克斯": {
    displayName: "亚托克斯",
    englishId: "TFT4_Aatrox",
    price: 4,
    traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Vanguard],
    origins: [UnitOrigin_S4_5.Cultist],
    classes: [UnitClass_S4_5.Vanguard],
    attackRange: 1
  },
  "莫甘娜": {
    displayName: "莫甘娜",
    englishId: "TFT4b_Morgana",
    price: 4,
    traits: [UnitOrigin_S4_5.Enlightened, UnitClass_S4_5.Syphoner],
    origins: [UnitOrigin_S4_5.Enlightened],
    classes: [UnitClass_S4_5.Syphoner],
    attackRange: 2
  },
  "奥瑞利安 · 索尔": {
    displayName: "奥瑞利安 · 索尔",
    englishId: "TFT4_AurelionSol",
    price: 4,
    traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Mage],
    origins: [UnitOrigin_S4_5.Dragonsoul],
    classes: [UnitClass_S4_5.Mage],
    attackRange: 5
  },
  "科加斯": {
    displayName: "科加斯",
    englishId: "TFT4_ChoGath",
    price: 4,
    traits: [UnitOrigin_S4_5.Fabled, UnitClass_S4_5.Brawler],
    origins: [UnitOrigin_S4_5.Fabled],
    classes: [UnitClass_S4_5.Brawler],
    attackRange: 1
  },
  "霞": {
    displayName: "霞",
    englishId: "TFT4_Xayah",
    price: 4,
    traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Executioner, UnitClass_S4_5.Keeper],
    origins: [UnitOrigin_S4_5.Elderwood],
    classes: [UnitClass_S4_5.Executioner, UnitClass_S4_5.Keeper],
    attackRange: 5
  },
  "奥拉夫": {
    displayName: "奥拉夫",
    englishId: "TFT4_Olaf",
    price: 4,
    traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Slayer],
    origins: [UnitOrigin_S4_5.Dragonsoul],
    classes: [UnitClass_S4_5.Slayer],
    attackRange: 1
  },
  "凯尔": {
    displayName: "凯尔",
    englishId: "TFT4_Kayle",
    price: 4,
    traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Executioner],
    origins: [UnitOrigin_S4_5.Divine],
    classes: [UnitClass_S4_5.Executioner],
    attackRange: 5
  },
  "瑟庄妮": {
    displayName: "瑟庄妮",
    englishId: "TFT4_Sejuani",
    price: 4,
    traits: [UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Vanguard],
    origins: [UnitOrigin_S4_5.Fortune],
    classes: [UnitClass_S4_5.Vanguard],
    attackRange: 1
  },
  "慎": {
    displayName: "慎",
    englishId: "TFT4_Shen",
    price: 4,
    traits: [UnitOrigin_S4_5.Ninja, UnitClass_S4_5.Adept, UnitClass_S4_5.Mystic],
    origins: [UnitOrigin_S4_5.Ninja],
    classes: [UnitClass_S4_5.Adept, UnitClass_S4_5.Mystic],
    attackRange: 1
  },
  "泰隆": {
    displayName: "泰隆",
    englishId: "TFT4_Talon",
    price: 4,
    traits: [UnitOrigin_S4_5.Enlightened, UnitClass_S4_5.Assassin],
    origins: [UnitOrigin_S4_5.Enlightened],
    classes: [UnitClass_S4_5.Assassin],
    attackRange: 1
  },
  "泰达米尔": {
    displayName: "泰达米尔",
    englishId: "TFT4_Tryndamere",
    price: 4,
    traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Slayer, UnitClass_S4_5.Duelist],
    origins: [UnitOrigin_S4_5.Warlord],
    classes: [UnitClass_S4_5.Slayer, UnitClass_S4_5.Duelist],
    attackRange: 1
  },
  // 5 费棋子
  "阿兹尔": {
    displayName: "阿兹尔",
    englishId: "TFT4_Azir",
    price: 5,
    traits: [UnitOrigin_S4_5.Warlord, UnitOrigin_S4_5.Emperor, UnitClass_S4_5.Keeper],
    origins: [UnitOrigin_S4_5.Warlord, UnitOrigin_S4_5.Emperor],
    classes: [UnitClass_S4_5.Keeper],
    attackRange: 5
  },
  "奥恩": {
    displayName: "奥恩",
    englishId: "TFT4_Ornn",
    price: 5,
    traits: [UnitOrigin_S4_5.Elderwood, UnitOrigin_S4_5.Blacksmith, UnitClass_S4_5.Vanguard],
    origins: [UnitOrigin_S4_5.Elderwood, UnitOrigin_S4_5.Blacksmith],
    classes: [UnitClass_S4_5.Vanguard],
    attackRange: 1
  },
  "斯维因": {
    displayName: "斯维因",
    englishId: "TFT4_Swain",
    price: 5,
    traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Syphoner],
    origins: [UnitOrigin_S4_5.Dragonsoul],
    classes: [UnitClass_S4_5.Syphoner],
    attackRange: 2
  },
  "莎弥拉": {
    displayName: "莎弥拉",
    englishId: "TFT4_Samira",
    price: 5,
    traits: [UnitOrigin_S4_5.Daredevil, UnitClass_S4_5.Sharpshooter, UnitClass_S4_5.Slayer],
    origins: [UnitOrigin_S4_5.Daredevil],
    classes: [UnitClass_S4_5.Sharpshooter, UnitClass_S4_5.Slayer],
    attackRange: 2
  },
  "李青": {
    displayName: "李青",
    englishId: "TFT4_LeeSin",
    price: 5,
    traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Duelist],
    origins: [UnitOrigin_S4_5.Divine],
    classes: [UnitClass_S4_5.Duelist],
    attackRange: 1
  },
  "瑟提": {
    displayName: "瑟提",
    englishId: "TFT4_Sett",
    price: 5,
    traits: [UnitOrigin_S4_5.Boss, UnitClass_S4_5.Brawler],
    origins: [UnitOrigin_S4_5.Boss],
    classes: [UnitClass_S4_5.Brawler],
    attackRange: 1
  },
  "永恩": {
    displayName: "永恩",
    englishId: "TFT4_Yone",
    price: 5,
    traits: [UnitOrigin_S4_5.Exile, UnitClass_S4_5.Adept],
    origins: [UnitOrigin_S4_5.Exile],
    classes: [UnitClass_S4_5.Adept],
    attackRange: 1
  },
  "基兰": {
    displayName: "基兰",
    englishId: "TFT4_Zilean",
    price: 5,
    traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Mystic],
    origins: [UnitOrigin_S4_5.Cultist],
    classes: [UnitClass_S4_5.Mystic],
    attackRange: 5
  }
};
const _TFT_17_CHESS_DATA = {
  //  特殊棋子（魔像、锻造器、训练假人等）跨赛季共用
  ...TFT_SPECIAL_CHESS,
  // ====================================================================
  // 1 费棋子 (共 15 个)
  // ====================================================================
  "贝蕾亚": {
    displayName: "贝蕾亚",
    englishId: "TFT17_Briar",
    price: 1,
    traits: [UnitOrigin_S17.AnimaSquad, UnitOrigin_S17.Primordian, UnitClass_S17.Assassin],
    origins: [UnitOrigin_S17.AnimaSquad, UnitOrigin_S17.Primordian],
    classes: [UnitClass_S17.Assassin],
    attackRange: 1
  },
  "波比": {
    displayName: "波比",
    englishId: "TFT17_Poppy",
    price: 1,
    traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.ResistTank],
    origins: [UnitOrigin_S17.Astronaut],
    classes: [UnitClass_S17.ResistTank],
    attackRange: 1
  },
  "维迦": {
    displayName: "维迦",
    englishId: "TFT17_Veigar",
    price: 1,
    traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.APTrait],
    origins: [UnitOrigin_S17.Astronaut],
    classes: [UnitClass_S17.APTrait],
    attackRange: 4
  },
  "亚托克斯": {
    displayName: "亚托克斯",
    englishId: "TFT17_Aatrox",
    price: 1,
    traits: [UnitOrigin_S17.DRX, UnitClass_S17.ResistTank],
    origins: [UnitOrigin_S17.DRX],
    classes: [UnitClass_S17.ResistTank],
    attackRange: 1
  },
  "凯特琳": {
    displayName: "凯特琳",
    englishId: "TFT17_Caitlyn",
    price: 1,
    traits: [UnitOrigin_S17.DRX, UnitClass_S17.Fateweaver],
    origins: [UnitOrigin_S17.DRX],
    classes: [UnitClass_S17.Fateweaver],
    attackRange: 4
  },
  "提莫": {
    displayName: "提莫",
    englishId: "TFT17_Teemo",
    price: 1,
    traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.Summon],
    origins: [UnitOrigin_S17.SpaceGroove],
    classes: [UnitClass_S17.Summon],
    attackRange: 4
  },
  "内瑟斯": {
    displayName: "内瑟斯",
    englishId: "TFT17_Nasus",
    price: 1,
    traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.ShieldTank],
    origins: [UnitOrigin_S17.SpaceGroove],
    classes: [UnitClass_S17.ShieldTank],
    attackRange: 1
  },
  "崔斯特": {
    displayName: "崔斯特",
    englishId: "TFT17_TwistedFate",
    price: 1,
    traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.Fateweaver],
    origins: [UnitOrigin_S17.Stargazer],
    classes: [UnitClass_S17.Fateweaver],
    attackRange: 4
  },
  "泰隆": {
    displayName: "泰隆",
    englishId: "TFT17_Talon",
    price: 1,
    traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.Assassin],
    origins: [UnitOrigin_S17.Stargazer],
    classes: [UnitClass_S17.Assassin],
    attackRange: 1
  },
  "伊泽瑞尔": {
    displayName: "伊泽瑞尔",
    englishId: "TFT17_Ezreal",
    price: 1,
    traits: [UnitOrigin_S17.Timebreaker, UnitClass_S17.Ranged],
    origins: [UnitOrigin_S17.Timebreaker],
    classes: [UnitClass_S17.Ranged],
    attackRange: 6
  },
  "蕾欧娜": {
    displayName: "蕾欧娜",
    englishId: "TFT17_Leona",
    price: 1,
    traits: [UnitOrigin_S17.Admin, UnitClass_S17.ShieldTank],
    origins: [UnitOrigin_S17.Admin],
    classes: [UnitClass_S17.ShieldTank],
    attackRange: 1
  },
  "科加斯": {
    displayName: "科加斯",
    englishId: "TFT17_Chogath",
    price: 1,
    traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.HPTank],
    origins: [UnitOrigin_S17.DarkStar],
    classes: [UnitClass_S17.HPTank],
    attackRange: 1
  },
  "丽桑卓": {
    displayName: "丽桑卓",
    englishId: "TFT17_Lissandra",
    price: 1,
    traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.Summon, UnitClass_S17.APTrait],
    origins: [UnitOrigin_S17.DarkStar],
    classes: [UnitClass_S17.Summon, UnitClass_S17.APTrait],
    attackRange: 4
  },
  "雷克塞": {
    displayName: "雷克塞",
    englishId: "TFT17_Reksai",
    price: 1,
    traits: [UnitOrigin_S17.Primordian, UnitClass_S17.HPTank],
    origins: [UnitOrigin_S17.Primordian],
    classes: [UnitClass_S17.HPTank],
    attackRange: 1
  },
  // 迷你黑洞：暗星羁绊场上生成的召唤物，不可购买
  "迷你黑洞": {
    displayName: "迷你黑洞",
    englishId: "TFT17_DarkStar_FakeUnit",
    price: 1,
    traits: [],
    origins: [],
    classes: [],
    attackRange: 0
  },
  // ====================================================================
  // 2 费棋子 (共 13 个)
  // ====================================================================
  "卑尔维斯": {
    displayName: "卑尔维斯",
    englishId: "TFT17_Belveth",
    price: 2,
    traits: [UnitOrigin_S17.Primordian, UnitClass_S17.ASTrait, UnitClass_S17.Melee],
    origins: [UnitOrigin_S17.Primordian],
    classes: [UnitClass_S17.ASTrait, UnitClass_S17.Melee],
    attackRange: 2
  },
  "阿卡丽": {
    displayName: "阿卡丽",
    englishId: "TFT17_Akali",
    price: 2,
    traits: [UnitOrigin_S17.DRX, UnitClass_S17.Melee],
    origins: [UnitOrigin_S17.DRX],
    classes: [UnitClass_S17.Melee],
    attackRange: 1
  },
  "金克丝": {
    displayName: "金克丝",
    englishId: "TFT17_Jinx",
    price: 2,
    traits: [UnitOrigin_S17.AnimaSquad, UnitClass_S17.ASTrait],
    origins: [UnitOrigin_S17.AnimaSquad],
    classes: [UnitClass_S17.ASTrait],
    attackRange: 4
  },
  "纳尔": {
    displayName: "纳尔",
    englishId: "TFT17_Gnar",
    price: 2,
    traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Ranged],
    origins: [UnitOrigin_S17.Astronaut],
    classes: [UnitClass_S17.Ranged],
    attackRange: 6
  },
  "派克": {
    displayName: "派克",
    englishId: "TFT17_Pyke",
    price: 2,
    traits: [UnitOrigin_S17.PsyOps, UnitClass_S17.Flex],
    origins: [UnitOrigin_S17.PsyOps],
    classes: [UnitClass_S17.Flex],
    attackRange: 1
  },
  "古拉加斯": {
    displayName: "古拉加斯",
    englishId: "TFT17_Gragas",
    price: 2,
    traits: [UnitOrigin_S17.PsyOps, UnitClass_S17.HPTank],
    origins: [UnitOrigin_S17.PsyOps],
    classes: [UnitClass_S17.HPTank],
    attackRange: 1
  },
  "格温": {
    displayName: "格温",
    englishId: "TFT17_Gwen",
    price: 2,
    traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.Assassin],
    origins: [UnitOrigin_S17.SpaceGroove],
    classes: [UnitClass_S17.Assassin],
    attackRange: 2
  },
  "贾克斯": {
    displayName: "贾克斯",
    englishId: "TFT17_Jax",
    price: 2,
    traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.ResistTank],
    origins: [UnitOrigin_S17.Stargazer],
    classes: [UnitClass_S17.ResistTank],
    attackRange: 1
  },
  "米利欧": {
    displayName: "米利欧",
    englishId: "TFT17_Milio",
    price: 2,
    traits: [UnitOrigin_S17.Timebreaker, UnitClass_S17.Fateweaver],
    origins: [UnitOrigin_S17.Timebreaker],
    classes: [UnitClass_S17.Fateweaver],
    attackRange: 4
  },
  "佐伊": {
    displayName: "佐伊",
    englishId: "TFT17_Zoe",
    price: 2,
    traits: [UnitOrigin_S17.Admin, UnitClass_S17.Mana],
    origins: [UnitOrigin_S17.Admin],
    classes: [UnitClass_S17.Mana],
    attackRange: 4
  },
  "小木灵": {
    displayName: "小木灵",
    englishId: "TFT17_IvernMinion",
    price: 2,
    traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Summon, UnitClass_S17.Flex],
    origins: [UnitOrigin_S17.Astronaut],
    classes: [UnitClass_S17.Summon, UnitClass_S17.Flex],
    attackRange: 1
  },
  "莫德凯撒": {
    displayName: "莫德凯撒",
    englishId: "TFT17_Mordekaiser",
    price: 2,
    traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.Mana, UnitClass_S17.ShieldTank],
    origins: [UnitOrigin_S17.DarkStar],
    classes: [UnitClass_S17.Mana, UnitClass_S17.ShieldTank],
    attackRange: 1
  },
  "潘森": {
    displayName: "潘森",
    englishId: "TFT17_Pantheon",
    price: 2,
    traits: [UnitOrigin_S17.Timebreaker, UnitClass_S17.HPTank, UnitClass_S17.APTrait],
    origins: [UnitOrigin_S17.Timebreaker],
    classes: [UnitClass_S17.HPTank, UnitClass_S17.APTrait],
    attackRange: 1
  },
  // ====================================================================
  // 3 费棋子 (共 13 个)
  // ====================================================================
  "厄运小姐": {
    displayName: "厄运小姐",
    englishId: "TFT17_MissFortune",
    price: 3,
    traits: [UnitOrigin_S17.MissFortune],
    origins: [UnitOrigin_S17.MissFortune],
    classes: [],
    attackRange: 6
  },
  "俄洛伊": {
    displayName: "俄洛伊",
    englishId: "TFT17_Illaoi",
    price: 3,
    traits: [UnitOrigin_S17.AnimaSquad, UnitClass_S17.ShieldTank, UnitClass_S17.Summon],
    origins: [UnitOrigin_S17.AnimaSquad],
    classes: [UnitClass_S17.ShieldTank, UnitClass_S17.Summon],
    attackRange: 1
  },
  "阿萝拉": {
    displayName: "阿萝拉",
    englishId: "TFT17_Aurora",
    price: 3,
    traits: [UnitOrigin_S17.AnimaSquad, UnitClass_S17.Flex],
    origins: [UnitOrigin_S17.AnimaSquad],
    classes: [UnitClass_S17.Flex],
    attackRange: 4
  },
  "菲兹": {
    displayName: "菲兹",
    englishId: "TFT17_Fizz",
    price: 3,
    traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Assassin],
    origins: [UnitOrigin_S17.Astronaut],
    classes: [UnitClass_S17.Assassin],
    attackRange: 1
  },
  "茂凯": {
    displayName: "茂凯",
    englishId: "TFT17_Maokai",
    price: 3,
    traits: [UnitOrigin_S17.DRX, UnitClass_S17.HPTank],
    origins: [UnitOrigin_S17.DRX],
    classes: [UnitClass_S17.HPTank],
    attackRange: 1
  },
  "卡莎": {
    displayName: "卡莎",
    englishId: "TFT17_Kaisa",
    price: 3,
    traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.Assassin],
    origins: [UnitOrigin_S17.DarkStar],
    classes: [UnitClass_S17.Assassin],
    attackRange: 4
  },
  "厄加特": {
    displayName: "厄加特",
    englishId: "TFT17_Urgot",
    price: 3,
    traits: [UnitOrigin_S17.Mecha, UnitClass_S17.HPTank, UnitClass_S17.Melee],
    origins: [UnitOrigin_S17.Mecha],
    classes: [UnitClass_S17.HPTank, UnitClass_S17.Melee],
    attackRange: 2
  },
  "维克托": {
    displayName: "维克托",
    englishId: "TFT17_Viktor",
    price: 3,
    traits: [UnitOrigin_S17.PsyOps, UnitClass_S17.Mana],
    origins: [UnitOrigin_S17.PsyOps],
    classes: [UnitClass_S17.Mana],
    attackRange: 4
  },
  "莎弥拉": {
    displayName: "莎弥拉",
    englishId: "TFT17_Samira",
    price: 3,
    traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.Ranged],
    origins: [UnitOrigin_S17.SpaceGroove],
    classes: [UnitClass_S17.Ranged],
    attackRange: 6
  },
  "奥恩": {
    displayName: "奥恩",
    englishId: "TFT17_Ornn",
    price: 3,
    traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.ResistTank],
    origins: [UnitOrigin_S17.SpaceGroove],
    classes: [UnitClass_S17.ResistTank],
    attackRange: 1
  },
  "璐璐": {
    displayName: "璐璐",
    englishId: "TFT17_Lulu",
    price: 3,
    traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.APTrait],
    origins: [UnitOrigin_S17.Stargazer],
    classes: [UnitClass_S17.APTrait],
    attackRange: 4
  },
  "黛安娜": {
    displayName: "黛安娜",
    englishId: "TFT17_Diana",
    price: 3,
    traits: [UnitOrigin_S17.Admin, UnitClass_S17.ASTrait],
    origins: [UnitOrigin_S17.Admin],
    classes: [UnitClass_S17.ASTrait],
    attackRange: 1
  },
  "拉亚斯特": {
    displayName: "拉亚斯特",
    englishId: "TFT17_Rhaast",
    price: 3,
    traits: [UnitOrigin_S17.Rhaast],
    origins: [UnitOrigin_S17.Rhaast],
    classes: [],
    attackRange: 1
  },
  // ====================================================================
  // 4 费棋子 (共 13 个)
  // ====================================================================
  "拉莫斯": {
    displayName: "拉莫斯",
    englishId: "TFT17_Rammus",
    price: 4,
    traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.ResistTank],
    origins: [UnitOrigin_S17.Astronaut],
    classes: [UnitClass_S17.ResistTank],
    attackRange: 1
  },
  "库奇": {
    displayName: "库奇",
    englishId: "TFT17_Corki",
    price: 4,
    traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Fateweaver],
    origins: [UnitOrigin_S17.Astronaut],
    classes: [UnitClass_S17.Fateweaver],
    attackRange: 4
  },
  "千珏": {
    displayName: "千珏",
    englishId: "TFT17_Kindred",
    price: 4,
    traits: [UnitOrigin_S17.DRX, UnitClass_S17.ASTrait],
    origins: [UnitOrigin_S17.DRX],
    classes: [UnitClass_S17.ASTrait],
    attackRange: 6
  },
  "卡尔玛": {
    displayName: "卡尔玛",
    englishId: "TFT17_Karma",
    price: 4,
    traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.Flex],
    origins: [UnitOrigin_S17.DarkStar],
    classes: [UnitClass_S17.Flex],
    attackRange: 4
  },
  "奥瑞利安·索尔": {
    displayName: "奥瑞利安·索尔",
    englishId: "TFT17_AurelionSol",
    price: 4,
    traits: [UnitOrigin_S17.Mecha, UnitClass_S17.Mana],
    origins: [UnitOrigin_S17.Mecha],
    classes: [UnitClass_S17.Mana],
    attackRange: 6
  },
  "超级机甲": {
    displayName: "超级机甲",
    englishId: "TFT17_Galio",
    price: 4,
    traits: [UnitOrigin_S17.Mecha, UnitClass_S17.Flex],
    origins: [UnitOrigin_S17.Mecha],
    classes: [UnitClass_S17.Flex],
    attackRange: 1
  },
  "易": {
    displayName: "易",
    englishId: "TFT17_MasterYi",
    price: 4,
    traits: [UnitOrigin_S17.PsyOps, UnitClass_S17.Melee],
    origins: [UnitOrigin_S17.PsyOps],
    classes: [UnitClass_S17.Melee],
    attackRange: 1
  },
  "娜美": {
    displayName: "娜美",
    englishId: "TFT17_Nami",
    price: 4,
    traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.APTrait],
    origins: [UnitOrigin_S17.SpaceGroove],
    classes: [UnitClass_S17.APTrait],
    attackRange: 4
  },
  "努努和威朗普": {
    displayName: "努努和威朗普",
    englishId: "TFT17_Nunu",
    price: 4,
    traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.ShieldTank],
    origins: [UnitOrigin_S17.Stargazer],
    classes: [UnitClass_S17.ShieldTank],
    attackRange: 1
  },
  "锐雯": {
    displayName: "锐雯",
    englishId: "TFT17_Riven",
    price: 4,
    traits: [UnitOrigin_S17.Timebreaker, UnitClass_S17.Assassin],
    origins: [UnitOrigin_S17.Timebreaker],
    classes: [UnitClass_S17.Assassin],
    attackRange: 1
  },
  "乐芙兰": {
    displayName: "乐芙兰",
    englishId: "TFT17_Leblanc",
    price: 4,
    traits: [UnitOrigin_S17.Admin, UnitClass_S17.Summon],
    origins: [UnitOrigin_S17.Admin],
    classes: [UnitClass_S17.Summon],
    attackRange: 4
  },
  "霞": {
    displayName: "霞",
    englishId: "TFT17_Xayah",
    price: 4,
    traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.Ranged],
    origins: [UnitOrigin_S17.Stargazer],
    classes: [UnitClass_S17.Ranged],
    attackRange: 6
  },
  "塔姆": {
    displayName: "塔姆",
    englishId: "TFT17_TahmKench",
    price: 4,
    traits: [UnitOrigin_S17.TahmKench, UnitClass_S17.HPTank],
    origins: [UnitOrigin_S17.TahmKench],
    classes: [UnitClass_S17.HPTank],
    attackRange: 1
  },
  // ====================================================================
  // 5 费棋子 (共 10 个)
  // ====================================================================
  "巴德": {
    displayName: "巴德",
    englishId: "TFT17_Bard",
    price: 5,
    traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Mana],
    origins: [UnitOrigin_S17.Astronaut],
    classes: [UnitClass_S17.Mana],
    attackRange: 4
  },
  "菲奥娜": {
    displayName: "菲奥娜",
    englishId: "TFT17_Fiora",
    price: 5,
    traits: [UnitOrigin_S17.Fiora, UnitOrigin_S17.AnimaSquad, UnitClass_S17.Melee],
    origins: [UnitOrigin_S17.Fiora, UnitOrigin_S17.AnimaSquad],
    classes: [UnitClass_S17.Melee],
    attackRange: 1
  },
  "烬": {
    displayName: "烬",
    englishId: "TFT17_Jhin",
    price: 5,
    traits: [UnitOrigin_S17.DarkStar, UnitOrigin_S17.Jhin, UnitClass_S17.Ranged],
    origins: [UnitOrigin_S17.DarkStar, UnitOrigin_S17.Jhin],
    classes: [UnitClass_S17.Ranged],
    attackRange: 6
  },
  "布里茨": {
    displayName: "布里茨",
    englishId: "TFT17_Blitzcrank",
    price: 5,
    traits: [UnitOrigin_S17.Blitzcrank, UnitOrigin_S17.SpaceGroove, UnitClass_S17.ShieldTank],
    origins: [UnitOrigin_S17.Blitzcrank, UnitOrigin_S17.SpaceGroove],
    classes: [UnitClass_S17.ShieldTank],
    attackRange: 1
  },
  "娑娜": {
    displayName: "娑娜",
    englishId: "TFT17_Sona",
    price: 5,
    traits: [UnitOrigin_S17.Sona, UnitOrigin_S17.PsyOps, UnitClass_S17.Summon],
    origins: [UnitOrigin_S17.Sona, UnitOrigin_S17.PsyOps],
    classes: [UnitClass_S17.Summon],
    attackRange: 4
  },
  "薇古丝": {
    displayName: "薇古丝",
    englishId: "TFT17_Vex",
    price: 5,
    traits: [UnitOrigin_S17.Vex],
    origins: [UnitOrigin_S17.Vex],
    classes: [],
    attackRange: 10
  },
  "慎": {
    displayName: "慎",
    englishId: "TFT17_Shen",
    price: 5,
    traits: [UnitOrigin_S17.Shen, UnitClass_S17.ResistTank],
    origins: [UnitOrigin_S17.Shen],
    classes: [UnitClass_S17.ResistTank],
    attackRange: 1
  },
  "劫": {
    displayName: "劫",
    englishId: "TFT17_Zed",
    price: 5,
    traits: [UnitOrigin_S17.Zed],
    origins: [UnitOrigin_S17.Zed],
    classes: [],
    attackRange: 1
  },
  "格雷福斯": {
    displayName: "格雷福斯",
    englishId: "TFT17_Graves",
    price: 5,
    traits: [UnitOrigin_S17.Graves],
    origins: [UnitOrigin_S17.Graves],
    classes: [],
    attackRange: 4
  },
  "莫甘娜": {
    displayName: "莫甘娜",
    englishId: "TFT17_Morgana",
    price: 5,
    traits: [UnitOrigin_S17.Morgana],
    origins: [UnitOrigin_S17.Morgana],
    classes: [],
    attackRange: 2
  }
  // ====================================================================
  // PVE 专属单位 (野怪/召唤物/核心，原始数据 price=11，不进商店)
  // 这些单位在战斗中作为敌人或召唤物出现，无法被玩家购买/售卖
  // ====================================================================
  // "羊咩咩 & 咩咩羊": {
  //     displayName: "羊咩咩 & 咩咩羊",
  //     englishId: "TFT17_Bard_Meep",
  //     price: 0,
  //     traits: [],
  //     origins: [],
  //     classes: [],
  //     attackRange: 1
  // },
  // 【已迁移】"未来战士核心" 已移至 TFT_SPECIAL_CHESS（特殊棋子分组），
  // 通过 _TFT_17_CHESS_DATA 顶部的 ...TFT_SPECIAL_CHESS 自动包含进来
  // "星界鱿鱼": {
  //     displayName: "星界鱿鱼",
  //     englishId: "TFT17_PVE_Minion",
  //     price: 0,
  //     traits: [],
  //     origins: [],
  //     classes: [],
  //     attackRange: 1
  // },
  // "星界拆拆怪": {
  //     displayName: "星界拆拆怪",
  //     englishId: "TFT17_PVE_Raptor",
  //     price: 0,
  //     traits: [],
  //     origins: [],
  //     classes: [],
  //     attackRange: 1
  // },
  // "星界格斗怪": {
  //     displayName: "星界格斗怪",
  //     englishId: "TFT17_PVE_Krug",
  //     price: 0,
  //     traits: [],
  //     origins: [],
  //     classes: [],
  //     attackRange: 1
  // },
  // "星界蝶灵": {
  //     displayName: "星界蝶灵",
  //     englishId: "TFT17_PVE_Pix",
  //     price: 0,
  //     traits: [],
  //     origins: [],
  //     classes: [],
  //     attackRange: 1
  // },
  // "星界魔沼蛙": {
  //     displayName: "星界魔沼蛙",
  //     englishId: "TFT17_PVE_Gromp",
  //     price: 0,
  //     traits: [],
  //     origins: [],
  //     classes: [],
  //     attackRange: 1
  // },
  // "星界远古巨龙": {
  //     displayName: "星界远古巨龙",
  //     englishId: "TFT17_PVE_ElderDragon",
  //     price: 0,
  //     traits: [],
  //     origins: [],
  //     classes: [],
  //     attackRange: 1
  // },
};
const _TFT_18_CHESS_DATA = {
  //  特殊棋子（魔像、锻造器、训练假人等）跨赛季共用
  ...TFT_SPECIAL_CHESS,
  // ====================================================================
  // 1 费棋子 (共 14 个)
  // ====================================================================
  "阿卡丽": {
    displayName: "阿卡丽",
    englishId: "DA_18_Akali_AD",
    price: 1,
    traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Adaptor, UnitClass_S18.Slayer],
    origins: [UnitOrigin_S18.Inferno],
    classes: [UnitClass_S18.Adaptor, UnitClass_S18.Slayer],
    attackRange: 1
  },
  "卡蜜尔": {
    displayName: "卡蜜尔",
    englishId: "DA_18_Camille",
    price: 1,
    traits: [UnitOrigin_S18.Coven, UnitClass_S18.Slayer],
    origins: [UnitOrigin_S18.Coven],
    classes: [UnitClass_S18.Slayer],
    attackRange: 1
  },
  "可酷伯": {
    displayName: "可酷伯",
    englishId: "DA_18_Kobuko",
    price: 1,
    traits: [UnitOrigin_S18.Sprykin, UnitClass_S18.Brawler],
    origins: [UnitOrigin_S18.Sprykin],
    classes: [UnitClass_S18.Brawler],
    attackRange: 1
  },
  "蕾欧娜": {
    displayName: "蕾欧娜",
    englishId: "DA_18_Leona",
    price: 1,
    traits: [UnitOrigin_S18.Solar, UnitClass_S18.Defender],
    origins: [UnitOrigin_S18.Solar],
    classes: [UnitClass_S18.Defender],
    attackRange: 1
  },
  "奥恩": {
    displayName: "奥恩",
    englishId: "DA_18_Ornn",
    price: 1,
    traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Defender],
    origins: [UnitOrigin_S18.Elderwood],
    classes: [UnitClass_S18.Defender],
    attackRange: 1
  },
  "洛": {
    displayName: "洛",
    englishId: "DA_18_Rakan",
    price: 1,
    traits: [UnitOrigin_S18.Fae, UnitClass_S18.Juggernaut, UnitClass_S18.Vanguard],
    origins: [UnitOrigin_S18.Fae],
    classes: [UnitClass_S18.Juggernaut, UnitClass_S18.Vanguard],
    attackRange: 1
  },
  "雷克塞": {
    displayName: "雷克塞",
    englishId: "DA_18_RekSai",
    price: 1,
    traits: [UnitOrigin_S18.Blackthorn, UnitClass_S18.Brawler],
    origins: [UnitOrigin_S18.Blackthorn],
    classes: [UnitClass_S18.Brawler],
    attackRange: 1
  },
  "苍蓝哨戒": {
    displayName: "苍蓝哨戒",
    englishId: "DA_18_Sentry",
    price: 1,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Invoker],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Invoker],
    attackRange: 4
  },
  "韦鲁斯": {
    displayName: "韦鲁斯",
    englishId: "DA_18_Varus",
    price: 1,
    traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Rapidfire],
    origins: [UnitOrigin_S18.Inferno],
    classes: [UnitClass_S18.Rapidfire],
    attackRange: 4
  },
  "维迦": {
    displayName: "维迦",
    englishId: "DA_18_Veigar",
    price: 1,
    traits: [UnitOrigin_S18.Blackthorn, UnitOrigin_S18.Sprykin, UnitClass_S18.Spellweaver],
    origins: [UnitOrigin_S18.Blackthorn, UnitOrigin_S18.Sprykin],
    classes: [UnitClass_S18.Spellweaver],
    attackRange: 4
  },
  "霞": {
    displayName: "霞",
    englishId: "DA_18_Xayah",
    price: 1,
    traits: [UnitOrigin_S18.Elderwood, UnitOrigin_S18.Fae, UnitClass_S18.Rapidfire],
    origins: [UnitOrigin_S18.Elderwood, UnitOrigin_S18.Fae],
    classes: [UnitClass_S18.Rapidfire],
    attackRange: 4
  },
  "约里克": {
    displayName: "约里克",
    englishId: "DA_18_Yorick",
    price: 1,
    traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Juggernaut, UnitClass_S18.Summoner],
    origins: [UnitOrigin_S18.Blossom],
    classes: [UnitClass_S18.Juggernaut, UnitClass_S18.Summoner],
    attackRange: 1
  },
  "绯红树怪": {
    displayName: "绯红树怪",
    englishId: "DA_Cinderling18",
    price: 1,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Hunter],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Hunter],
    attackRange: 4
  },
  "卡尔玛": {
    displayName: "卡尔玛",
    englishId: "DA_Karma18",
    price: 1,
    traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Spellweaver],
    origins: [UnitOrigin_S18.Blossom],
    classes: [UnitClass_S18.Spellweaver],
    attackRange: 4
  },
  // ====================================================================
  // 2 费棋子 (共 13 个)
  // ====================================================================
  "阿利斯塔": {
    displayName: "阿利斯塔",
    englishId: "DA_18_Alistar",
    price: 2,
    traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Brawler],
    origins: [UnitOrigin_S18.Elderwood],
    classes: [UnitClass_S18.Brawler],
    attackRange: 1
  },
  "凯特琳": {
    displayName: "凯特琳",
    englishId: "DA_18_Caitlyn",
    price: 2,
    traits: [UnitOrigin_S18.Coven, UnitClass_S18.Hunter],
    origins: [UnitOrigin_S18.Coven],
    classes: [UnitClass_S18.Hunter],
    attackRange: 4
  },
  "伊莉丝": {
    displayName: "伊莉丝",
    englishId: "DA_18_Elise",
    price: 2,
    traits: [UnitOrigin_S18.Coven, UnitClass_S18.Vanguard],
    origins: [UnitOrigin_S18.Coven],
    classes: [UnitClass_S18.Vanguard],
    attackRange: 1
  },
  "凯尔": {
    displayName: "凯尔",
    englishId: "DA_18_Kayle",
    price: 2,
    traits: [UnitOrigin_S18.Solar, UnitClass_S18.Rapidfire],
    origins: [UnitOrigin_S18.Solar],
    classes: [UnitClass_S18.Rapidfire],
    attackRange: 4
  },
  "乐芙兰": {
    displayName: "乐芙兰",
    englishId: "DA_18_LeBlanc",
    price: 2,
    traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Spellweaver],
    origins: [UnitOrigin_S18.Elderwood],
    classes: [UnitClass_S18.Spellweaver],
    attackRange: 4
  },
  "瑟庄妮": {
    displayName: "瑟庄妮",
    englishId: "DA_18_Sejuani",
    price: 2,
    traits: [UnitOrigin_S18.Solar, UnitClass_S18.Juggernaut],
    origins: [UnitOrigin_S18.Solar],
    classes: [UnitClass_S18.Juggernaut],
    attackRange: 1
  },
  "慎": {
    displayName: "慎",
    englishId: "DA_18_Shen",
    price: 2,
    traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Defender],
    origins: [UnitOrigin_S18.Inferno],
    classes: [UnitClass_S18.Defender],
    attackRange: 1
  },
  "提莫": {
    displayName: "提莫",
    englishId: "DA_18_Teemo",
    price: 2,
    traits: [UnitOrigin_S18.Sprykin, UnitClass_S18.Invoker],
    origins: [UnitOrigin_S18.Sprykin],
    classes: [UnitClass_S18.Invoker],
    attackRange: 4
  },
  "沃里克": {
    displayName: "沃里克",
    englishId: "DA_18_Warwick",
    price: 2,
    traits: [UnitOrigin_S18.Blackthorn, UnitClass_S18.Slayer],
    origins: [UnitOrigin_S18.Blackthorn],
    classes: [UnitClass_S18.Slayer],
    attackRange: 1
  },
  "芸阿娜": {
    displayName: "芸阿娜",
    englishId: "DA_18_Yunara",
    price: 2,
    traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Executioner],
    origins: [UnitOrigin_S18.Blossom],
    classes: [UnitClass_S18.Executioner],
    attackRange: 4
  },
  "魔沼蛙": {
    displayName: "魔沼蛙",
    englishId: "DA_Gromp18_AP",
    price: 2,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Adaptor],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Adaptor],
    attackRange: 4
  },
  "暗影狼": {
    displayName: "暗影狼",
    englishId: "DA_Murkwolf18",
    price: 2,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Slayer],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Slayer],
    attackRange: 1
  },
  "峡谷迅捷蟹": {
    displayName: "峡谷迅捷蟹",
    englishId: "DA_Scuttlecrab18",
    price: 2,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Juggernaut],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Juggernaut],
    attackRange: 1
  },
  // ====================================================================
  // 3 费棋子 (共 14 个)
  // ====================================================================
  "阿兹尔": {
    displayName: "阿兹尔",
    englishId: "DA_18_Azir",
    price: 3,
    traits: [UnitOrigin_S18.Blackthorn, UnitClass_S18.Executioner, UnitClass_S18.Summoner],
    origins: [UnitOrigin_S18.Blackthorn],
    classes: [UnitClass_S18.Executioner, UnitClass_S18.Summoner],
    attackRange: 4
  },
  "卡西奥佩娅": {
    displayName: "卡西奥佩娅",
    englishId: "DA_18_Cassiopeia",
    price: 3,
    traits: [UnitOrigin_S18.Coven, UnitClass_S18.Spellweaver],
    origins: [UnitOrigin_S18.Coven],
    classes: [UnitClass_S18.Spellweaver],
    attackRange: 4
  },
  "黛安娜": {
    displayName: "黛安娜",
    englishId: "DA_18_Diana",
    price: 3,
    traits: [UnitOrigin_S18.Lunar, UnitClass_S18.Slayer, UnitClass_S18.Vanguard],
    origins: [UnitOrigin_S18.Lunar],
    classes: [UnitClass_S18.Slayer, UnitClass_S18.Vanguard],
    attackRange: 1
  },
  "赫卡里姆": {
    displayName: "赫卡里姆",
    englishId: "DA_18_Hecarim",
    price: 3,
    traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Vanguard],
    origins: [UnitOrigin_S18.Elderwood],
    classes: [UnitClass_S18.Vanguard],
    attackRange: 1
  },
  "卡兹克": {
    displayName: "卡兹克",
    englishId: "DA_18_KhaZix",
    price: 3,
    traits: [UnitOrigin_S18.Rival],
    origins: [UnitOrigin_S18.Rival],
    classes: [],
    attackRange: 1
  },
  "易": {
    displayName: "易",
    englishId: "DA_18_MasterYi_AD",
    price: 3,
    traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Adaptor],
    origins: [UnitOrigin_S18.Blossom],
    classes: [UnitClass_S18.Adaptor],
    attackRange: 1
  },
  "拉莫斯": {
    displayName: "拉莫斯",
    englishId: "DA_18_Rammus",
    price: 3,
    traits: [UnitOrigin_S18.Sprykin, UnitClass_S18.Defender],
    origins: [UnitOrigin_S18.Sprykin],
    classes: [UnitClass_S18.Defender],
    attackRange: 1
  },
  "雷恩加尔": {
    displayName: "雷恩加尔",
    englishId: "DA_18_Rengar",
    price: 3,
    traits: [UnitOrigin_S18.Rival],
    origins: [UnitOrigin_S18.Rival],
    classes: [],
    attackRange: 1
  },
  "崔丝塔娜": {
    displayName: "崔丝塔娜",
    englishId: "DA_18_Tristana",
    price: 3,
    traits: [UnitOrigin_S18.Fae, UnitOrigin_S18.Sprykin, UnitClass_S18.Hunter],
    origins: [UnitOrigin_S18.Fae, UnitOrigin_S18.Sprykin],
    classes: [UnitClass_S18.Hunter],
    attackRange: 4
  },
  "深红锋喙鸟": {
    displayName: "深红锋喙鸟",
    englishId: "DA_CrimsonRaptor18",
    price: 3,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Summoner, UnitClass_S18.Rapidfire],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Summoner, UnitClass_S18.Rapidfire],
    attackRange: 4
  },
  "费德提克": {
    displayName: "费德提克",
    englishId: "DA_Fiddlesticks18",
    price: 3,
    traits: [UnitOrigin_S18.FloraFatalis, UnitClass_S18.Defender, UnitClass_S18.Spellweaver],
    origins: [UnitOrigin_S18.FloraFatalis],
    classes: [UnitClass_S18.Defender, UnitClass_S18.Spellweaver],
    attackRange: 1
  },
  "克格莫": {
    displayName: "克格莫",
    englishId: "DA_KogMaw18_AD",
    price: 3,
    traits: [UnitOrigin_S18.Caustic, UnitClass_S18.Adaptor, UnitClass_S18.Invoker],
    origins: [UnitOrigin_S18.Caustic],
    classes: [UnitClass_S18.Adaptor, UnitClass_S18.Invoker],
    attackRange: 4
  },
  "远古石甲虫": {
    displayName: "远古石甲虫",
    englishId: "DA_Krug18",
    price: 3,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Brawler],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Brawler],
    attackRange: 1
  },
  "蔚": {
    displayName: "蔚",
    englishId: "DA_Vi18",
    price: 3,
    traits: [UnitOrigin_S18.Primal, UnitClass_S18.Juggernaut],
    origins: [UnitOrigin_S18.Primal],
    classes: [UnitClass_S18.Juggernaut],
    attackRange: 1
  },
  // ====================================================================
  // 4 费棋子 (共 14 个)
  // ====================================================================
  "阿狸": {
    displayName: "阿狸",
    englishId: "DA_18_Ahri",
    price: 4,
    traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Spellweaver],
    origins: [UnitOrigin_S18.Blossom],
    classes: [UnitClass_S18.Spellweaver],
    attackRange: 4
  },
  "厄斐琉斯": {
    displayName: "厄斐琉斯",
    englishId: "DA_18_Aphelios",
    price: 4,
    traits: [UnitOrigin_S18.Lunar, UnitClass_S18.Rapidfire],
    origins: [UnitOrigin_S18.Lunar],
    classes: [UnitClass_S18.Rapidfire],
    attackRange: 4
  },
  "伊泽瑞尔": {
    displayName: "伊泽瑞尔",
    englishId: "DA_18_Ezreal",
    price: 4,
    traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Executioner],
    origins: [UnitOrigin_S18.Elderwood],
    classes: [UnitClass_S18.Executioner],
    attackRange: 4
  },
  "莉莉娅": {
    displayName: "莉莉娅",
    englishId: "DA_18_Lillia",
    price: 4,
    traits: [UnitOrigin_S18.Fae, UnitClass_S18.Defender],
    origins: [UnitOrigin_S18.Fae],
    classes: [UnitClass_S18.Defender],
    attackRange: 1
  },
  "墨菲特": {
    displayName: "墨菲特",
    englishId: "DA_18_Malphite",
    price: 4,
    traits: [UnitOrigin_S18.Blackthorn, UnitOrigin_S18.Battlemage],
    origins: [UnitOrigin_S18.Blackthorn, UnitOrigin_S18.Battlemage],
    classes: [],
    attackRange: 1
  },
  "莫甘娜": {
    displayName: "莫甘娜",
    englishId: "DA_18_Morgana",
    price: 4,
    traits: [UnitOrigin_S18.Coven, UnitClass_S18.Invoker],
    origins: [UnitOrigin_S18.Coven],
    classes: [UnitClass_S18.Invoker],
    attackRange: 2
  },
  "瑟提": {
    displayName: "瑟提",
    englishId: "DA_18_Sett",
    price: 4,
    traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Brawler],
    origins: [UnitOrigin_S18.Blossom],
    classes: [UnitClass_S18.Brawler],
    attackRange: 1
  },
  "希维尔": {
    displayName: "希维尔",
    englishId: "DA_18_Sivir",
    price: 4,
    traits: [UnitOrigin_S18.Primal, UnitClass_S18.Hunter],
    origins: [UnitOrigin_S18.Primal],
    classes: [UnitClass_S18.Hunter],
    attackRange: 4
  },
  "索拉卡": {
    displayName: "索拉卡",
    englishId: "DA_18_Soraka",
    price: 4,
    traits: [UnitOrigin_S18.FloraFatalis, UnitClass_S18.Executioner],
    origins: [UnitOrigin_S18.FloraFatalis],
    classes: [UnitClass_S18.Executioner],
    attackRange: 4
  },
  "婕拉": {
    displayName: "婕拉",
    englishId: "DA_18_Zyra",
    price: 4,
    traits: [UnitOrigin_S18.ZyraUniqueTrait, UnitClass_S18.Summoner],
    origins: [UnitOrigin_S18.ZyraUniqueTrait],
    classes: [UnitClass_S18.Summoner],
    attackRange: 4
  },
  "阿木木": {
    displayName: "阿木木",
    englishId: "DA_Amumu18",
    price: 4,
    traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Juggernaut],
    origins: [UnitOrigin_S18.Inferno],
    classes: [UnitClass_S18.Juggernaut],
    attackRange: 1
  },
  "绯红印记树怪": {
    displayName: "绯红印记树怪",
    englishId: "DA_Brambleback18",
    price: 4,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Slayer],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Slayer],
    attackRange: 1
  },
  "奈德丽": {
    displayName: "奈德丽",
    englishId: "DA_Nidalee18_AP",
    price: 4,
    traits: [UnitOrigin_S18.Primal, UnitClass_S18.Adaptor],
    origins: [UnitOrigin_S18.Primal],
    classes: [UnitClass_S18.Adaptor],
    attackRange: 1
  },
  "苍蓝雕纹魔像": {
    displayName: "苍蓝雕纹魔像",
    englishId: "DA_Sentinel18",
    price: 4,
    traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Vanguard, UnitClass_S18.Invoker],
    origins: [UnitOrigin_S18.Riftbeast],
    classes: [UnitClass_S18.Vanguard, UnitClass_S18.Invoker],
    attackRange: 1
  },
  // ====================================================================
  // 5 费棋子 (共 10 个)
  // ====================================================================
  "拉露恩": {
    displayName: "拉露恩",
    englishId: "DA_18_Alune",
    price: 5,
    traits: [UnitOrigin_S18.AluneUniqueTrait, UnitOrigin_S18.Lunar, UnitClass_S18.Spellweaver],
    origins: [UnitOrigin_S18.AluneUniqueTrait, UnitOrigin_S18.Lunar],
    classes: [UnitClass_S18.Spellweaver],
    attackRange: 4
  },
  "艾希": {
    displayName: "艾希",
    englishId: "DA_18_Ashe",
    price: 5,
    traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Hunter],
    origins: [UnitOrigin_S18.Blossom],
    classes: [UnitClass_S18.Hunter],
    attackRange: 6
  },
  "远古巨龙": {
    displayName: "远古巨龙",
    englishId: "DA_18_ElderDragon",
    price: 5,
    traits: [UnitOrigin_S18.ApexPredator, UnitOrigin_S18.Riftbeast],
    origins: [UnitOrigin_S18.ApexPredator, UnitOrigin_S18.Riftbeast],
    classes: [],
    attackRange: 2
  },
  "纳尔": {
    displayName: "纳尔",
    englishId: "DA_18_GnarSmall",
    price: 5,
    traits: [UnitOrigin_S18.Elderwood, UnitOrigin_S18.Sprykin, UnitClass_S18.Brawler],
    origins: [UnitOrigin_S18.Elderwood, UnitOrigin_S18.Sprykin],
    classes: [UnitClass_S18.Brawler],
    attackRange: 2
  },
  "艾翁": {
    displayName: "艾翁",
    englishId: "DA_18_Ivern",
    price: 5,
    traits: [UnitOrigin_S18.Greenfather],
    origins: [UnitOrigin_S18.Greenfather],
    classes: [],
    attackRange: 3
  },
  "凯南": {
    displayName: "凯南",
    englishId: "DA_18_Kennen",
    price: 5,
    traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Executioner],
    origins: [UnitOrigin_S18.Inferno],
    classes: [UnitClass_S18.Executioner],
    attackRange: 2
  },
  "茂凯": {
    displayName: "茂凯",
    englishId: "DA_18_Maokai",
    price: 5,
    traits: [UnitOrigin_S18.MaokaiUniqueTrait, UnitClass_S18.Juggernaut],
    origins: [UnitOrigin_S18.MaokaiUniqueTrait],
    classes: [UnitClass_S18.Juggernaut],
    attackRange: 1
  },
  "德莱文": {
    displayName: "德莱文",
    englishId: "DA_Draven18",
    price: 5,
    traits: [UnitOrigin_S18.DravenUniqueTrait],
    origins: [UnitOrigin_S18.DravenUniqueTrait],
    classes: [],
    attackRange: 6
  },
  "拉克丝": {
    displayName: "拉克丝",
    englishId: "DA_Lux18_Base",
    price: 5,
    traits: [UnitOrigin_S18.LuxUniqueTrait],
    origins: [UnitOrigin_S18.LuxUniqueTrait],
    classes: [],
    attackRange: 6
  },
  "塔里克": {
    displayName: "塔里克",
    englishId: "DA_Taric18",
    price: 5,
    traits: [UnitOrigin_S18.Emerald, UnitClass_S18.Vanguard],
    origins: [UnitOrigin_S18.Emerald],
    classes: [UnitClass_S18.Vanguard],
    attackRange: 1
  }
};
const _TFT_19_CHESS_DATA = {
  //  特殊棋子（魔像、锻造器、训练假人等）跨赛季共用
  ...TFT_SPECIAL_CHESS,
  // ====================================================================
  // 1 费棋子 (共 15 个)
  // ====================================================================
  "伊莉丝": {
    displayName: "伊莉丝",
    englishId: "DA_Elise19",
    price: 1,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "纳尔": {
    displayName: "纳尔",
    englishId: "DA_Gnar19",
    price: 1,
    traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Trickshot],
    origins: [UnitOrigin_S19.Pentakill],
    classes: [UnitClass_S19.Trickshot],
    attackRange: 4
  },
  "卡特琳娜": {
    displayName: "卡特琳娜",
    englishId: "DA_Katarina19",
    price: 1,
    traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Mosher],
    origins: [UnitOrigin_S19.Virtuosos],
    classes: [UnitClass_S19.Mosher],
    attackRange: 1
  },
  "凯隐": {
    displayName: "凯隐",
    englishId: "DA_Kayn19",
    price: 1,
    traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Mosher],
    origins: [UnitOrigin_S19.Heartsteel],
    classes: [UnitClass_S19.Mosher],
    attackRange: 1
  },
  "凯南": {
    displayName: "凯南",
    englishId: "DA_Kennen19",
    price: 1,
    traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Bodyguard],
    origins: [UnitOrigin_S19.TrueDamage],
    classes: [UnitClass_S19.Bodyguard],
    attackRange: 1
  },
  "可酷伯": {
    displayName: "可酷伯",
    englishId: "DA_Kobuko19",
    price: 1,
    traits: [UnitOrigin_S19.GlitterBomb, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.GlitterBomb],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "莉莉娅": {
    displayName: "莉莉娅",
    englishId: "DA_Lillia19",
    price: 1,
    traits: [UnitOrigin_S19.KDA, UnitClass_S19.Bodyguard],
    origins: [UnitOrigin_S19.KDA],
    classes: [UnitClass_S19.Bodyguard],
    attackRange: 1
  },
  "妮蔻": {
    displayName: "妮蔻",
    englishId: "DA_Neeko19",
    price: 1,
    traits: [UnitOrigin_S19.KDA, UnitClass_S19.Encore, UnitClass_S19.Prodigy],
    origins: [UnitOrigin_S19.KDA],
    classes: [UnitClass_S19.Encore, UnitClass_S19.Prodigy],
    attackRange: 4
  },
  "奥拉夫": {
    displayName: "奥拉夫",
    englishId: "DA_Olaf19",
    price: 1,
    traits: [UnitOrigin_S19.Pentakill, UnitOrigin_S19.DemonVision, UnitClass_S19.Juggernaut],
    origins: [UnitOrigin_S19.Pentakill, UnitOrigin_S19.DemonVision],
    classes: [UnitClass_S19.Juggernaut],
    attackRange: 1
  },
  "瑟提": {
    displayName: "瑟提",
    englishId: "DA_Sett19",
    price: 1,
    traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.Heartsteel],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "塔里克": {
    displayName: "塔里克",
    englishId: "DA_Taric19",
    price: 1,
    traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Juggernaut],
    origins: [UnitOrigin_S19.OceanSong],
    classes: [UnitClass_S19.Juggernaut],
    attackRange: 1
  },
  "韦鲁斯": {
    displayName: "韦鲁斯",
    englishId: "DA_Varus19",
    price: 1,
    traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Encore],
    origins: [UnitOrigin_S19.DemonVision],
    classes: [UnitClass_S19.Encore],
    attackRange: 4
  },
  "芸阿娜": {
    displayName: "芸阿娜",
    englishId: "DA_Yunara19",
    price: 1,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Swiftstriker],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Swiftstriker],
    attackRange: 4
  },
  "吉格斯": {
    displayName: "吉格斯",
    englishId: "DA_Ziggs19",
    price: 1,
    traits: [UnitOrigin_S19.GlitterBomb, UnitClass_S19.Arcanist, UnitClass_S19.Swiftstriker],
    origins: [UnitOrigin_S19.GlitterBomb],
    classes: [UnitClass_S19.Arcanist, UnitClass_S19.Swiftstriker],
    attackRange: 4
  },
  "佐伊": {
    displayName: "佐伊",
    englishId: "DA_Zoe19",
    price: 1,
    traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Arcanist],
    origins: [UnitOrigin_S19.OceanSong],
    classes: [UnitClass_S19.Arcanist],
    attackRange: 4
  },
  // ====================================================================
  // 2 费棋子 (共 18 个)
  // ====================================================================
  "安妮": {
    displayName: "安妮",
    englishId: "DA_Annie19",
    price: 2,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Arcanist, UnitClass_S19.Juggernaut],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Arcanist, UnitClass_S19.Juggernaut],
    attackRange: 1
  },
  "艾希": {
    displayName: "艾希",
    englishId: "DA_Ashe19",
    price: 2,
    traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Swiftstriker],
    origins: [UnitOrigin_S19.OceanSong],
    classes: [UnitClass_S19.Swiftstriker],
    attackRange: 5
  },
  "卡蜜尔": {
    displayName: "卡蜜尔",
    englishId: "DA_Camille19",
    price: 2,
    traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Mosher],
    origins: [UnitOrigin_S19.DemonVision],
    classes: [UnitClass_S19.Mosher],
    attackRange: 1
  },
  "伊泽瑞尔": {
    displayName: "伊泽瑞尔",
    englishId: "DA_Ezreal19",
    price: 2,
    traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Encore],
    origins: [UnitOrigin_S19.Heartsteel],
    classes: [UnitClass_S19.Encore],
    attackRange: 4
  },
  "古拉加斯": {
    displayName: "古拉加斯",
    englishId: "DA_Gragas19",
    price: 2,
    traits: [UnitOrigin_S19.KDA, UnitClass_S19.Juggernaut],
    origins: [UnitOrigin_S19.KDA],
    classes: [UnitClass_S19.Juggernaut],
    attackRange: 1
  },
  "俄洛伊": {
    displayName: "俄洛伊",
    englishId: "DA_Illaoi19",
    price: 2,
    traits: [UnitOrigin_S19.Illbeats, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.Illbeats],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "贾克斯": {
    displayName: "贾克斯",
    englishId: "DA_Jax19",
    price: 2,
    traits: [UnitOrigin_S19.EDM, UnitClass_S19.Bodyguard, UnitClass_S19.Swiftstriker],
    origins: [UnitOrigin_S19.EDM],
    classes: [UnitClass_S19.Bodyguard, UnitClass_S19.Swiftstriker],
    attackRange: 1
  },
  "卡尔萨斯": {
    displayName: "卡尔萨斯",
    englishId: "DA_Karthus19",
    price: 2,
    traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Arcanist],
    origins: [UnitOrigin_S19.Pentakill],
    classes: [UnitClass_S19.Arcanist],
    attackRange: 4
  },
  "卢锡安": {
    displayName: "卢锡安",
    englishId: "DA_Lucian19",
    price: 2,
    traits: [UnitOrigin_S19.Jazz, UnitClass_S19.Hitmaker, UnitClass_S19.Encore],
    origins: [UnitOrigin_S19.Jazz],
    classes: [UnitClass_S19.Hitmaker, UnitClass_S19.Encore],
    attackRange: 4
  },
  "璐璐": {
    displayName: "璐璐",
    englishId: "DA_Lulu19",
    price: 2,
    traits: [UnitOrigin_S19.GlitterBomb, UnitClass_S19.Choreographer],
    origins: [UnitOrigin_S19.GlitterBomb],
    classes: [UnitClass_S19.Choreographer],
    attackRange: 4
  },
  "拉克丝": {
    displayName: "拉克丝",
    englishId: "DA_Lux19",
    price: 2,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Prodigy],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Prodigy],
    attackRange: 4
  },
  "内瑟斯": {
    displayName: "内瑟斯",
    englishId: "DA_Nasus19",
    price: 2,
    traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Bodyguard],
    origins: [UnitOrigin_S19.Virtuosos],
    classes: [UnitClass_S19.Bodyguard],
    attackRange: 1
  },
  "奇亚娜": {
    displayName: "奇亚娜",
    englishId: "DA_Qiyana19",
    price: 2,
    traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Renegade],
    origins: [UnitOrigin_S19.TrueDamage],
    classes: [UnitClass_S19.Renegade],
    attackRange: 1
  },
  "烈娜塔·戈拉斯克": {
    displayName: "烈娜塔·戈拉斯克",
    englishId: "DA_RenataGlasc19",
    price: 2,
    traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Choreographer],
    origins: [UnitOrigin_S19.Virtuosos],
    classes: [UnitClass_S19.Choreographer],
    attackRange: 4
  },
  "雷克顿": {
    displayName: "雷克顿",
    englishId: "DA_Renekton19",
    price: 2,
    traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.OceanSong],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "莎弥拉": {
    displayName: "莎弥拉",
    englishId: "DA_Samira19",
    price: 2,
    traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Renegade, UnitClass_S19.Trickshot],
    origins: [UnitOrigin_S19.Virtuosos],
    classes: [UnitClass_S19.Renegade, UnitClass_S19.Trickshot],
    attackRange: 4
  },
  "萨勒芬妮": {
    displayName: "萨勒芬妮",
    englishId: "DA_Seraphine19_Indie",
    price: 2,
    traits: [UnitOrigin_S19.SeraphineIndieTrait],
    origins: [UnitOrigin_S19.SeraphineIndieTrait],
    classes: [],
    attackRange: 4
  },
  "崔丝塔娜": {
    displayName: "崔丝塔娜",
    englishId: "DA_Tristana19",
    price: 2,
    traits: [UnitOrigin_S19.GlitterBomb, UnitClass_S19.Hitmaker],
    origins: [UnitOrigin_S19.GlitterBomb],
    classes: [UnitClass_S19.Hitmaker],
    attackRange: 4
  },
  // ====================================================================
  // 3 费棋子 (共 16 个)
  // ====================================================================
  "阿木木": {
    displayName: "阿木木",
    englishId: "DA_Amumu19",
    price: 3,
    traits: [UnitOrigin_S19.AmumuUniqueTrait],
    origins: [UnitOrigin_S19.AmumuUniqueTrait],
    classes: [],
    attackRange: 1
  },
  "巴德": {
    displayName: "巴德",
    englishId: "DA_Bard19",
    price: 3,
    traits: [UnitOrigin_S19.Jazz, UnitClass_S19.Swiftstriker],
    origins: [UnitOrigin_S19.Jazz],
    classes: [UnitClass_S19.Swiftstriker],
    attackRange: 4
  },
  "布隆": {
    displayName: "布隆",
    englishId: "DA_Braum19",
    price: 3,
    traits: [UnitOrigin_S19.Illbeats, UnitClass_S19.Juggernaut],
    origins: [UnitOrigin_S19.Illbeats],
    classes: [UnitClass_S19.Juggernaut],
    attackRange: 1
  },
  "贝蕾亚": {
    displayName: "贝蕾亚",
    englishId: "DA_Briar19",
    price: 3,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Mosher],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Mosher],
    attackRange: 1
  },
  "德莱文": {
    displayName: "德莱文",
    englishId: "DA_Draven19",
    price: 3,
    traits: [UnitOrigin_S19.Illbeats, UnitClass_S19.Trickshot],
    origins: [UnitOrigin_S19.Illbeats],
    classes: [UnitClass_S19.Trickshot],
    attackRange: 4
  },
  "艾克": {
    displayName: "艾克",
    englishId: "DA_Ekko19",
    price: 3,
    traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Juggernaut, UnitClass_S19.Prodigy],
    origins: [UnitOrigin_S19.TrueDamage],
    classes: [UnitClass_S19.Juggernaut, UnitClass_S19.Prodigy],
    attackRange: 1
  },
  "伊芙琳": {
    displayName: "伊芙琳",
    englishId: "DA_Evelynn19",
    price: 3,
    traits: [UnitOrigin_S19.KDA, UnitClass_S19.Renegade],
    origins: [UnitOrigin_S19.KDA],
    classes: [UnitClass_S19.Renegade],
    attackRange: 1
  },
  "加里奥": {
    displayName: "加里奥",
    englishId: "DA_Galio19",
    price: 3,
    traits: [UnitOrigin_S19.Jazz, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.Jazz],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "卡莎": {
    displayName: "卡莎",
    englishId: "DA_Kaisa19",
    price: 3,
    traits: [UnitOrigin_S19.KDA, UnitClass_S19.Trickshot],
    origins: [UnitOrigin_S19.KDA],
    classes: [UnitClass_S19.Trickshot],
    attackRange: 5
  },
  "奎桑提": {
    displayName: "奎桑提",
    englishId: "DA_KSante19",
    price: 3,
    traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Bodyguard],
    origins: [UnitOrigin_S19.Heartsteel],
    classes: [UnitClass_S19.Bodyguard],
    attackRange: 1
  },
  "玛尔扎哈": {
    displayName: "玛尔扎哈",
    englishId: "DA_Malzahar19",
    price: 3,
    traits: [UnitOrigin_S19.MalzaharUniqueTrait, UnitClass_S19.Prodigy],
    origins: [UnitOrigin_S19.MalzaharUniqueTrait],
    classes: [UnitClass_S19.Prodigy],
    attackRange: 4
  },
  "赛娜": {
    displayName: "赛娜",
    englishId: "DA_Senna19",
    price: 3,
    traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Hitmaker],
    origins: [UnitOrigin_S19.TrueDamage],
    classes: [UnitClass_S19.Hitmaker],
    attackRange: 4
  },
  "斯维因": {
    displayName: "斯维因",
    englishId: "DA_Swain19",
    price: 3,
    traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Arcanist, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.DemonVision],
    classes: [UnitClass_S19.Arcanist, UnitClass_S19.Frontman],
    attackRange: 1
  },
  "辛德拉": {
    displayName: "辛德拉",
    englishId: "DA_Syndra19",
    price: 3,
    traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Choreographer],
    origins: [UnitOrigin_S19.OceanSong],
    classes: [UnitClass_S19.Choreographer],
    attackRange: 4
  },
  "提伯斯": {
    displayName: "提伯斯",
    englishId: "DA_Tibbers19",
    price: 3,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Bodyguard],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Bodyguard],
    attackRange: 1
  },
  "佛耶戈": {
    displayName: "佛耶戈",
    englishId: "DA_Viego19",
    price: 3,
    traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Choreographer, UnitClass_S19.Mosher],
    origins: [UnitOrigin_S19.Pentakill],
    classes: [UnitClass_S19.Choreographer, UnitClass_S19.Mosher],
    attackRange: 1
  },
  // ====================================================================
  // 4 费棋子 (共 22 个)
  // ====================================================================
  "阿狸": {
    displayName: "阿狸",
    englishId: "DA_19_Ahri",
    price: 4,
    traits: [UnitOrigin_S19.KDA, UnitClass_S19.Choreographer],
    origins: [UnitOrigin_S19.KDA],
    classes: [UnitClass_S19.Choreographer],
    attackRange: 4
  },
  "阿利斯塔": {
    displayName: "阿利斯塔",
    englishId: "DA_Alistar19",
    price: 4,
    traits: [UnitOrigin_S19.AlistarUniqueTrait],
    origins: [UnitOrigin_S19.AlistarUniqueTrait],
    classes: [],
    attackRange: 1
  },
  "拉露恩": {
    displayName: "拉露恩",
    englishId: "DA_Alune19",
    price: 4,
    traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Manager, UnitClass_S19.Prodigy],
    origins: [UnitOrigin_S19.Heartsteel],
    classes: [UnitClass_S19.Manager, UnitClass_S19.Prodigy],
    attackRange: 4
  },
  "阿萝拉": {
    displayName: "阿萝拉",
    englishId: "DA_Aurora19",
    price: 4,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Renegade],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Renegade],
    attackRange: 4
  },
  "盖伦": {
    displayName: "盖伦",
    englishId: "DA_Garen19",
    price: 4,
    traits: [UnitOrigin_S19.GarenUniqueTrait, UnitClass_S19.Choreographer],
    origins: [UnitOrigin_S19.GarenUniqueTrait],
    classes: [UnitClass_S19.Choreographer],
    attackRange: 1
  },
  "格雷福斯": {
    displayName: "格雷福斯",
    englishId: "DA_Graves19",
    price: 4,
    traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Renegade],
    origins: [UnitOrigin_S19.OceanSong],
    classes: [UnitClass_S19.Renegade],
    attackRange: 2
  },
  "烬": {
    displayName: "烬",
    englishId: "DA_Jhin19",
    price: 4,
    traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Encore],
    origins: [UnitOrigin_S19.Virtuosos],
    classes: [UnitClass_S19.Encore],
    attackRange: 5
  },
  "金克丝": {
    displayName: "金克丝",
    englishId: "DA_Jinx19",
    price: 4,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Hitmaker],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Hitmaker],
    attackRange: 4
  },
  "凯尔": {
    displayName: "凯尔",
    englishId: "DA_Kayle19",
    price: 4,
    traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Swiftstriker],
    origins: [UnitOrigin_S19.Pentakill],
    classes: [UnitClass_S19.Swiftstriker],
    attackRange: 4
  },
  "蕾欧娜": {
    displayName: "蕾欧娜",
    englishId: "DA_Leona19",
    price: 4,
    traits: [UnitOrigin_S19.KDA, UnitClass_S19.Bodyguard, UnitClass_S19.Manager],
    origins: [UnitOrigin_S19.KDA],
    classes: [UnitClass_S19.Bodyguard, UnitClass_S19.Manager],
    attackRange: 1
  },
  "洛克": {
    displayName: "洛克",
    englishId: "DA_Locke19",
    price: 4,
    traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Swiftstriker],
    origins: [UnitOrigin_S19.DemonVision],
    classes: [UnitClass_S19.Swiftstriker],
    attackRange: 1
  },
  "梅尔": {
    displayName: "梅尔",
    englishId: "DA_Mel19",
    price: 4,
    traits: [UnitOrigin_S19.RnB, UnitClass_S19.Arcanist],
    origins: [UnitOrigin_S19.RnB],
    classes: [UnitClass_S19.Arcanist],
    attackRange: 4
  },
  "希瓦娜": {
    displayName: "希瓦娜",
    englishId: "DA_Shyvana19",
    price: 4,
    traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.IonicSpark],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "锤石": {
    displayName: "锤石",
    englishId: "DA_Thresh19",
    price: 4,
    traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.Virtuosos],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "薇恩": {
    displayName: "薇恩",
    englishId: "DA_Vayne19",
    price: 4,
    traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Trickshot],
    origins: [UnitOrigin_S19.DemonVision],
    classes: [UnitClass_S19.Trickshot],
    attackRange: 5
  },
  "孙悟空": {
    displayName: "孙悟空",
    englishId: "DA_Wukong19",
    price: 4,
    traits: [UnitOrigin_S19.Heavenscale],
    origins: [UnitOrigin_S19.Heavenscale],
    classes: [],
    attackRange: 1
  },
  "霞": {
    displayName: "霞",
    englishId: "DA_Xayah19",
    price: 4,
    traits: [UnitOrigin_S19.Heavenscale, UnitClass_S19.Hitmaker],
    origins: [UnitOrigin_S19.Heavenscale],
    classes: [UnitClass_S19.Hitmaker],
    attackRange: 4
  },
  "亚索": {
    displayName: "亚索",
    englishId: "DA_Yasuo19",
    price: 4,
    traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Mosher],
    origins: [UnitOrigin_S19.TrueDamage],
    classes: [UnitClass_S19.Mosher],
    attackRange: 1
  },
  "永恩": {
    displayName: "永恩",
    englishId: "DA_Yone19",
    price: 4,
    traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Mosher],
    origins: [UnitOrigin_S19.Heartsteel],
    classes: [UnitClass_S19.Mosher],
    attackRange: 1
  },
  "约里克": {
    displayName: "约里克",
    englishId: "DA_Yorick19",
    price: 4,
    traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Juggernaut],
    origins: [UnitOrigin_S19.Pentakill],
    classes: [UnitClass_S19.Juggernaut],
    attackRange: 1
  },
  "悠米": {
    displayName: "悠米",
    englishId: "DA_Yuumi19",
    price: 4,
    traits: [UnitOrigin_S19.Illbeats, UnitClass_S19.Encore],
    origins: [UnitOrigin_S19.Illbeats],
    classes: [UnitClass_S19.Encore],
    attackRange: 4
  },
  "扎克": {
    displayName: "扎克",
    englishId: "DA_Zac19",
    price: 4,
    traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Juggernaut],
    origins: [UnitOrigin_S19.OceanSong],
    classes: [UnitClass_S19.Juggernaut],
    attackRange: 1
  },
  // ====================================================================
  // 5 费棋子 (共 19 个)
  // ====================================================================
  "阿卡丽": {
    displayName: "阿卡丽",
    englishId: "DA_AkaliKDA19",
    price: 5,
    traits: [UnitOrigin_S19.KDA],
    origins: [UnitOrigin_S19.KDA],
    classes: [],
    attackRange: 1
  },
  "真实伤害阿卡丽": {
    displayName: "真实伤害阿卡丽",
    englishId: "DA_Akali_TrueDamage19",
    price: 5,
    traits: [UnitOrigin_S19.TrueDamage, UnitOrigin_S19.AkaliTrueDamageUniqueTrait],
    origins: [UnitOrigin_S19.TrueDamage, UnitOrigin_S19.AkaliTrueDamageUniqueTrait],
    classes: [],
    attackRange: 1
  },
  "厄斐琉斯": {
    displayName: "厄斐琉斯",
    englishId: "DA_Aphelios19",
    price: 5,
    traits: [UnitOrigin_S19.Heartsteel],
    origins: [UnitOrigin_S19.Heartsteel],
    classes: [],
    attackRange: 5
  },
  "蒙多医生": {
    displayName: "蒙多医生",
    englishId: "DA_DrMundo19",
    price: 5,
    traits: [UnitOrigin_S19.DrMundoUniqueTrait, UnitClass_S19.Manager],
    origins: [UnitOrigin_S19.DrMundoUniqueTrait],
    classes: [UnitClass_S19.Manager],
    attackRange: 1
  },
  "格温": {
    displayName: "格温",
    englishId: "DA_Gwen19",
    price: 5,
    traits: [UnitOrigin_S19.IonicSpark, UnitOrigin_S19.GwenUniqueTrait],
    origins: [UnitOrigin_S19.IonicSpark, UnitOrigin_S19.GwenUniqueTrait],
    classes: [],
    attackRange: 2
  },
  "迦娜": {
    displayName: "迦娜",
    englishId: "DA_Janna19",
    price: 5,
    traits: [UnitOrigin_S19.JannaUniqueTrait, UnitOrigin_S19.Heavenscale, UnitClass_S19.Prodigy],
    origins: [UnitOrigin_S19.JannaUniqueTrait, UnitOrigin_S19.Heavenscale],
    classes: [UnitClass_S19.Prodigy],
    attackRange: 4
  },
  "李青": {
    displayName: "李青",
    englishId: "DA_LeeSin19",
    price: 5,
    traits: [UnitOrigin_S19.Heavenscale],
    origins: [UnitOrigin_S19.Heavenscale],
    classes: [],
    attackRange: 1
  },
  "厄运小姐": {
    displayName: "厄运小姐",
    englishId: "DA_MissFortune19",
    price: 5,
    traits: [UnitOrigin_S19.MissFortuneUniqueTrait, UnitClass_S19.Hitmaker],
    origins: [UnitOrigin_S19.MissFortuneUniqueTrait],
    classes: [UnitClass_S19.Hitmaker],
    attackRange: 4
  },
  "莫德凯撒": {
    displayName: "莫德凯撒",
    englishId: "DA_Mordekaiser19",
    price: 5,
    traits: [UnitOrigin_S19.Pentakill],
    origins: [UnitOrigin_S19.Pentakill],
    classes: [],
    attackRange: 1
  },
  "奈德丽": {
    displayName: "奈德丽",
    englishId: "DA_Nidalee19",
    price: 5,
    traits: [UnitOrigin_S19.NidaleeUniqueTrait, UnitClass_S19.Choreographer],
    origins: [UnitOrigin_S19.NidaleeUniqueTrait],
    classes: [UnitClass_S19.Choreographer],
    attackRange: 6
  },
  "努努和威朗普": {
    displayName: "努努和威朗普",
    englishId: "DA_Nunu19",
    price: 5,
    traits: [UnitOrigin_S19.NunuUniqueTrait, UnitClass_S19.Frontman],
    origins: [UnitOrigin_S19.NunuUniqueTrait],
    classes: [UnitClass_S19.Frontman],
    attackRange: 1
  },
  "派克": {
    displayName: "派克",
    englishId: "DA_Pyke19",
    price: 5,
    traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Renegade],
    origins: [UnitOrigin_S19.DemonVision],
    classes: [UnitClass_S19.Renegade],
    attackRange: 1
  },
  "芮尔": {
    displayName: "芮尔",
    englishId: "DA_Rell19",
    price: 5,
    traits: [UnitOrigin_S19.RnB, UnitOrigin_S19.RellUniqueTrait],
    origins: [UnitOrigin_S19.RnB, UnitOrigin_S19.RellUniqueTrait],
    classes: [],
    attackRange: 1
  },
  "塔莉垭": {
    displayName: "塔莉垭",
    englishId: "DA_Taliyah19",
    price: 5,
    traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Encore],
    origins: [UnitOrigin_S19.OceanSong],
    classes: [UnitClass_S19.Encore],
    attackRange: 4
  },
  "提莫": {
    displayName: "提莫",
    englishId: "DA_Teemo19",
    price: 5,
    traits: [UnitOrigin_S19.GlitterBomb, UnitOrigin_S19.TeemoUniqueTrait],
    origins: [UnitOrigin_S19.GlitterBomb, UnitOrigin_S19.TeemoUniqueTrait],
    classes: [],
    attackRange: 4
  },
  "崔斯特": {
    displayName: "崔斯特",
    englishId: "DA_TwistedFate19",
    price: 5,
    traits: [UnitOrigin_S19.TwistedFateUniqueTrait, UnitClass_S19.Trickshot],
    origins: [UnitOrigin_S19.TwistedFateUniqueTrait],
    classes: [UnitClass_S19.Trickshot],
    attackRange: 4
  },
  "蔚": {
    displayName: "蔚",
    englishId: "DA_Vi19",
    price: 5,
    traits: [UnitOrigin_S19.EDM, UnitClass_S19.Juggernaut],
    origins: [UnitOrigin_S19.EDM],
    classes: [UnitClass_S19.Juggernaut],
    attackRange: 1
  },
  "弗拉基米尔": {
    displayName: "弗拉基米尔",
    englishId: "DA_Vladimir19",
    price: 5,
    traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Arcanist],
    origins: [UnitOrigin_S19.Virtuosos],
    classes: [UnitClass_S19.Arcanist],
    attackRange: 2
  },
  "泽丽": {
    displayName: "泽丽",
    englishId: "DA_Zeri19",
    price: 5,
    traits: [UnitOrigin_S19.ZeriUniqueTrait, UnitClass_S19.Swiftstriker],
    origins: [UnitOrigin_S19.ZeriUniqueTrait],
    classes: [UnitClass_S19.Swiftstriker],
    attackRange: 4
  },
  // ====================================================================
  // 7 费棋子 (共 4 个)
  // ====================================================================
  "纳什男爵": {
    displayName: "纳什男爵",
    englishId: "DA_BaronNashor19",
    price: 7,
    traits: [UnitOrigin_S19.BaronNashorUniqueTrait],
    origins: [UnitOrigin_S19.BaronNashorUniqueTrait],
    classes: [],
    attackRange: 2
  },
  "洛": {
    displayName: "洛",
    englishId: "DA_Rakan19",
    price: 7,
    traits: [UnitOrigin_S19.RakanUniqueTrait, UnitClass_S19.Choreographer],
    origins: [UnitOrigin_S19.RakanUniqueTrait],
    classes: [UnitClass_S19.Choreographer],
    attackRange: 2
  },
  "史密奇": {
    displayName: "史密奇",
    englishId: "DA_Smeech19",
    price: 7,
    traits: [UnitOrigin_S19.Jazz, UnitClass_S19.Mosher],
    origins: [UnitOrigin_S19.Jazz],
    classes: [UnitClass_S19.Mosher],
    attackRange: 1
  },
  "娑娜": {
    displayName: "娑娜",
    englishId: "DA_Sona19",
    price: 7,
    traits: [UnitOrigin_S19.SonaUniqueTrait, UnitClass_S19.Collab],
    origins: [UnitOrigin_S19.SonaUniqueTrait],
    classes: [UnitClass_S19.Collab],
    attackRange: 10
  }
};
var GameStageType = /* @__PURE__ */ ((GameStageType2) => {
  GameStageType2["EARLY_PVE"] = "EARLY_PVE";
  GameStageType2["PVE"] = "PVE";
  GameStageType2["CAROUSEL"] = "CAROUSEL";
  GameStageType2["AUGMENT"] = "AUGMENT";
  GameStageType2["STAR_GOD_CHOOSE"] = "STAR_GOD_CHOOSE";
  GameStageType2["GRAND_BLESSING"] = "GRAND_BLESSING";
  GameStageType2["MINOR_BLESSING"] = "MINOR_BLESSING";
  GameStageType2["PVP"] = "PVP";
  GameStageType2["UNKNOWN"] = "UNKNOWN";
  return GameStageType2;
})(GameStageType || {});
var TFTMode = /* @__PURE__ */ ((TFTMode2) => {
  TFTMode2["CLASSIC"] = "CLASSIC";
  TFTMode2["NORMAL"] = "NORMAL";
  TFTMode2["RANK"] = "RANK";
  TFTMode2["CLOCKWORK_TRAILS"] = "CLOCKWORK_TRAILS";
  TFTMode2["S4_RUISHOU"] = "S4_RUISHOU";
  return TFTMode2;
})(TFTMode || {});
const fightBoardSlotPoint = {
  // x+=80
  //  第一行的棋子位置
  R1_C1: { x: 230, y: 300 },
  R1_C2: { x: 310, y: 300 },
  R1_C3: { x: 390, y: 300 },
  R1_C4: { x: 470, y: 300 },
  R1_C5: { x: 550, y: 300 },
  R1_C6: { x: 630, y: 300 },
  R1_C7: { x: 710, y: 300 },
  //  第二行的棋子位置        //  x+=85
  R2_C1: { x: 260, y: 355 },
  R2_C2: { x: 345, y: 355 },
  R2_C3: { x: 430, y: 355 },
  R2_C4: { x: 515, y: 355 },
  R2_C5: { x: 600, y: 355 },
  R2_C6: { x: 685, y: 355 },
  R2_C7: { x: 770, y: 355 },
  //  第三行棋子的位置        //  x+=90
  R3_C1: { x: 200, y: 405 },
  R3_C2: { x: 290, y: 405 },
  R3_C3: { x: 380, y: 405 },
  R3_C4: { x: 470, y: 405 },
  R3_C5: { x: 560, y: 405 },
  R3_C6: { x: 650, y: 405 },
  R3_C7: { x: 740, y: 405 },
  //  第四行棋子的位置        //  x+=90
  R4_C1: { x: 240, y: 460 },
  R4_C2: { x: 330, y: 460 },
  R4_C3: { x: 420, y: 460 },
  R4_C4: { x: 510, y: 460 },
  R4_C5: { x: 600, y: 460 },
  R4_C6: { x: 690, y: 460 },
  R4_C7: { x: 780, y: 460 }
};
const starGodSlot = {
  SLOT_1: { x: 370, y: 440 },
  SLOT_2: { x: 650, y: 440 }
};
const grandBlessingPoint = { x: 790, y: 670 };
const minorBlessingSlot = {
  SLOT_1: { x: 200, y: 700 },
  SLOT_2: { x: 370, y: 700 },
  SLOT_3: { x: 540, y: 700 },
  SLOT_4: { x: 700, y: 700 }
};
const clockworkTrailsQuitNowButtonRegion = {
  leftTop: { x: 780, y: 555 },
  rightBottom: { x: 845, y: 570 }
};
const clockworkTrailsQuitNowButtonPoint = {
  x: 815,
  y: 560
};
var ItemForgeType = /* @__PURE__ */ ((ItemForgeType2) => {
  ItemForgeType2["NONE"] = "NONE";
  ItemForgeType2["BASIC"] = "BASIC";
  ItemForgeType2["COMPLETED"] = "COMPLETED";
  ItemForgeType2["ARTIFACT"] = "ARTIFACT";
  ItemForgeType2["SUPPORT"] = "SUPPORT";
  ItemForgeType2["TIMEBREAKER_CORE"] = "TIMEBREAKER_CORE";
  return ItemForgeType2;
})(ItemForgeType || {});
const TFT_16_CHESS_DATA = _TFT_16_CHESS_DATA;
const TFT_17_CHESS_DATA = _TFT_17_CHESS_DATA;
const TFT_18_CHESS_DATA = _TFT_18_CHESS_DATA;
const TFT_19_CHESS_DATA = _TFT_19_CHESS_DATA;
const TFT_4_CHESS_DATA = _TFT_4_CHESS_DATA;
const TFT_16_EQUIP_DATA = _TFT_16_EQUIP_DATA;
const TFT_17_EQUIP_DATA = _TFT_17_EQUIP_DATA;
const TFT_18_EQUIP_DATA = _TFT_18_EQUIP_DATA;
const TFT_19_EQUIP_DATA = _TFT_19_EQUIP_DATA;
const TFT_4_EQUIP_DATA = _TFT_4_EQUIP_DATA;
const CHAMPION_EN_TO_CN = {};
for (const [cnName, champion] of Object.entries(TFT_16_CHESS_DATA)) {
  if (champion.englishId) {
    CHAMPION_EN_TO_CN[champion.englishId] = cnName;
  }
}
for (const [cnName, champion] of Object.entries(TFT_4_CHESS_DATA)) {
  if (champion.englishId) {
    CHAMPION_EN_TO_CN[champion.englishId] = cnName;
  }
}
for (const [cnName, champion] of Object.entries(TFT_17_CHESS_DATA)) {
  if (champion.englishId) {
    CHAMPION_EN_TO_CN[champion.englishId] = cnName;
  }
}
for (const [cnName, champion] of Object.entries(TFT_18_CHESS_DATA)) {
  if (champion.englishId) {
    CHAMPION_EN_TO_CN[champion.englishId] = cnName;
  }
}
for (const [cnName, champion] of Object.entries(TFT_19_CHESS_DATA)) {
  if (champion.englishId) {
    CHAMPION_EN_TO_CN[champion.englishId] = cnName;
  }
}
const EQUIP_EN_TO_CN = {};
for (const equipData of [TFT_17_EQUIP_DATA, TFT_18_EQUIP_DATA, TFT_19_EQUIP_DATA]) {
  for (const [cnName, equip] of Object.entries(equipData)) {
    const englishNames = equip.englishName.split(",");
    for (const enName of englishNames) {
      EQUIP_EN_TO_CN[enName.trim()] = cnName;
    }
  }
}
const EQUIP_ALIASES = {
  "TFT16_Item_Bilgewater_DeadmansDagger": "亡者的短剑",
  "TFT16_Item_Bilgewater_FirstMatesFlintlock": "大副的燧发枪",
  "TFT16_Item_Bilgewater_PileOCitrus": "成堆柑橘"
};
Object.assign(EQUIP_EN_TO_CN, EQUIP_ALIASES);
function isStandardChessMode(mode) {
  return mode === "NORMAL" || mode === "RANK" || mode === "S4_RUISHOU";
}
var LogMode = /* @__PURE__ */ ((LogMode2) => {
  LogMode2["SIMPLE"] = "SIMPLE";
  LogMode2["DETAILED"] = "DETAILED";
  return LogMode2;
})(LogMode || {});
class SettingsStore {
  static instance;
  store;
  static getInstance() {
    if (!SettingsStore.instance) {
      SettingsStore.instance = new SettingsStore();
    }
    return SettingsStore.instance;
  }
  constructor() {
    const defaults = {
      isFirstLaunch: true,
      //  首次启动默认为 true，用户确认后设为 false
      tftMode: TFTMode.NORMAL,
      //  默认是主赛季匹配模式
      logMode: LogMode.SIMPLE,
      //  默认是简略日志模式
      logAutoCleanThreshold: 500,
      //  默认超过 500 条时自动清理
      toggleHotkeyAccelerator: "F1",
      //  默认快捷键是 F1
      stopAfterGameHotkeyAccelerator: "F2",
      //  默认快捷键是 F2
      showOverlay: true,
      //  默认显示游戏浮窗
      hideQueueTip: false,
      //  默认会提醒，用户点"不再显示"后设为 true
      showDebugPage: false,
      //  默认隐藏调试页面
      debugScreenshotHotkeyEnabled: true,
      //  默认启用截图快捷键（只在开发版注册）
      window: {
        bounds: null,
        //  第一次启动，默认为null
        isMaximized: false
        //  默认不最大化窗口
      },
      selectedLineupIds: [],
      //  默认没有选中任何阵容
      statistics: {
        totalGamesPlayed: 0
        //  默认历史总局数为 0
      },
      queueRandomDelay: {
        enabled: false,
        //  默认关闭排队随机间隔
        minSeconds: 0,
        //  默认最小 0 秒
        maxSeconds: 0
        //  默认最大 0 秒
      },
      queueTimeout: {
        enabled: false,
        //  默认关闭排队超时
        minutes: 5
        //  默认 5 分钟
      },
      autoSurrender: {
        enabled: false,
        //  默认关闭定时投降
        ...EARLIEST_SURRENDER
      },
      analyticsClientId: ""
      //  默认为空，首次启动时由 AnalyticsManager 生成
    };
    this.store = new Store({ defaults });
    const previous = this.store.get("autoSurrender");
    const target = clampSurrenderRound(previous.stage, previous.round);
    if (previous.stage !== target.stage || previous.round !== target.round) {
      this.store.set("autoSurrender", { ...previous, ...target });
    }
  }
  /**
   * 获取配置项（支持点号路径访问嵌套属性）
   * @param key 配置 key，支持 "window.bounds" 这样的点号路径
   * @returns 对应的配置值
   * 
   * @example
   * settingsStore.get('tftMode')           // 返回 TFTMode
   * settingsStore.get('window')            // 返回整个 window 对象
   * settingsStore.get('window.bounds')     // 返回 WindowBounds | null
   * settingsStore.get('window.isMaximized') // 返回 boolean
   */
  get(key) {
    return this.store.get(key);
  }
  /**
   * 设置配置项（支持点号路径访问嵌套属性）
   * @param key 配置 key，支持 "window.bounds" 这样的点号路径
   * @param value 要设置的值
   * 
   * @example
   * settingsStore.set('tftMode', TFTMode.CLASSIC)
   * settingsStore.set('window.isMaximized', true)
   * settingsStore.set('window.bounds', { x: 0, y: 0, width: 800, height: 600 })
   */
  set(key, value) {
    this.store.set(key, value);
  }
  getRawStore() {
    return this.store;
  }
  /**
   * 【批量设置】
   * (类型安全) 一次性写入 *多个* 设置项。
   * @param settings 要合并的设置对象 (Partial 意味着 "部分的", 允许你只传一个子集)
   */
  setMultiple(settings) {
    this.store.set(settings);
  }
  //  返回的是unsubscribe，方便取消订阅
  onDidChange(key, callback) {
    return this.store.onDidChange(key, callback);
  }
}
const settingsStore = SettingsStore.getInstance();
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function debounce(func, delay) {
  let timeoutId = null;
  return (...args) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
}
const GA_MEASUREMENT_ID = "G-NBEKXB38M4";
const GA_API_SECRET = "OIxU8BZSTYKfCOo9YNLzqg";
const GA_ENDPOINT = `https://www.google-analytics.com/mp/collect?measurement_id=${GA_MEASUREMENT_ID}&api_secret=${GA_API_SECRET}`;
const GA_DEBUG_ENDPOINT = `https://www.google-analytics.com/debug/mp/collect?measurement_id=${GA_MEASUREMENT_ID}&api_secret=${GA_API_SECRET}`;
var AnalyticsEvent = /* @__PURE__ */ ((AnalyticsEvent2) => {
  AnalyticsEvent2["APP_START"] = "app_start";
  AnalyticsEvent2["HEX_START"] = "hex_start";
  AnalyticsEvent2["HEX_STOP"] = "hex_stop";
  AnalyticsEvent2["GAME_COMPLETED"] = "game_completed";
  AnalyticsEvent2["MODE_CHANGED"] = "mode_changed";
  AnalyticsEvent2["LINEUP_SELECTED"] = "lineup_selected";
  return AnalyticsEvent2;
})(AnalyticsEvent || {});
class AnalyticsManager {
  static instance;
  /** 当前设备的唯一标识（持久化到 SettingsStore） */
  clientId = "";
  /** 是否已完成初始化 */
  initialized = false;
  /** 是否启用调试模式（发送到调试端点，不记录真实数据） */
  debugMode = false;
  constructor() {
  }
  /**
   * 获取 AnalyticsManager 单例
   */
  static getInstance() {
    if (!AnalyticsManager.instance) {
      AnalyticsManager.instance = new AnalyticsManager();
    }
    return AnalyticsManager.instance;
  }
  /**
   * 初始化分析管理器
   * @param debug 是否启用调试模式（默认 false）
   * 
   * @description 必须在 app.whenReady() 之后调用，因为需要：
   *   1. 读取 SettingsStore 获取/生成 client_id
   *   2. 使用 app.getVersion() 获取应用版本
   */
  init(debug = false) {
    if (this.initialized) {
      console.log("📊 [Analytics] 已经初始化过了，跳过");
      return;
    }
    this.debugMode = debug;
    let clientId = settingsStore.get("analyticsClientId");
    if (!clientId) {
      clientId = this.generateUUID();
      settingsStore.set("analyticsClientId", clientId);
      console.log("📊 [Analytics] 生成新的 client_id:", clientId);
    }
    this.clientId = clientId;
    this.initialized = true;
    console.log(`📊 [Analytics] 初始化完成 (debug=${debug}, clientId=${this.clientId})`);
    console.log("📊 [Analytics] 正在发送 app_start 事件...");
    this.trackEvent("app_start", {
      app_version: app.getVersion()
    });
  }
  /**
   * 上报自定义事件
   * @param eventName 事件名称（推荐使用 AnalyticsEvent 枚举）
   * @param params 事件参数（可选，键值对形式）
   * 
   * @description
   * 这是一个 fire-and-forget 方法：
   * - 不会阻塞调用方
   * - 发送失败只会打印警告日志，不会抛出异常
   * - 适合在业务逻辑中随意插入，不影响主流程
   * 
   * @example
   * // 上报简单事件
   * analyticsManager.trackEvent(AnalyticsEvent.HEX_START);
   * 
   * // 上报带参数的事件
   * analyticsManager.trackEvent(AnalyticsEvent.GAME_COMPLETED, {
   *     session_games: 5,
   *     total_games: 100,
   *     tft_mode: 'NORMAL'
   * });
   */
  trackEvent(eventName, params = {}) {
    if (!this.initialized) {
      console.warn("📊 [Analytics] 尚未初始化，跳过事件:", eventName);
      return;
    }
    const payload = {
      // client_id: 必须字段，用于标识用户/设备
      client_id: this.clientId,
      // events: 事件数组，每次请求可以发送多个事件（这里只发一个）
      events: [
        {
          name: eventName,
          params: {
            // 把自定义参数展开到 params 里
            ...params,
            // engagement_time_msec: GA4 要求的参数，
            // 表示用户参与时长（毫秒），至少 1ms 才会被 GA 统计
            engagement_time_msec: "100",
            // session_id: 用当前时间戳作为简易的 session 标识
            // （GA4 自动 session 在 MP 中不可用，需要手动提供）
            session_id: this.getSessionId()
          }
        }
      ]
    };
    this.sendToGA(payload).catch((error) => {
      console.warn("📊 [Analytics] 发送事件失败:", eventName, error.message);
    });
  }
  // ========================================================================
  // 私有方法
  // ========================================================================
  /**
   * 发送数据到 GA4 Measurement Protocol 端点
   * @param payload 请求体（JSON 格式）
   * 
   * @description 使用 Electron 的 net.fetch 发送请求
   *              net.fetch 的优势：会自动使用系统代理设置
   */
  async sendToGA(payload) {
    const endpoint = this.debugMode ? GA_DEBUG_ENDPOINT : GA_ENDPOINT;
    if (this.debugMode) {
      const events = payload.events;
      const eventNames = events?.map((e) => e.name).join(", ") ?? "未知";
      console.log(`📊 [Analytics] 正在发送到: ${this.debugMode ? "调试端点" : "正式端点"}`);
      console.log(`📊 [Analytics] 事件: ${eventNames}`);
    }
    try {
      const response = await net.fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      console.log(`📊 [Analytics] 请求完成, HTTP 状态码: ${response.status}`);
      if (this.debugMode) {
        const debugResult = await response.json();
        console.log("📊 [Analytics] 调试响应:", JSON.stringify(debugResult, null, 2));
      }
      if (!response.ok && response.status !== 204) {
        console.warn(`📊 [Analytics] 请求返回非成功状态: ${response.status}`);
      }
    } catch (error) {
      console.warn("📊 [Analytics] 网络请求失败:", error);
    }
  }
  /**
   * 生成一个随机 UUID (v4 格式)
   * @returns 形如 "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx" 的字符串
   * 
   * @description 用于生成 client_id，不依赖外部库
   *              使用 crypto.randomUUID() 如果可用，否则手动生成
   */
  generateUUID() {
    try {
      return require2("crypto").randomUUID();
    } catch {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = Math.random() * 16 | 0;
        const v = c === "x" ? r : r & 3 | 8;
        return v.toString(16);
      });
    }
  }
  /**
   * 获取当前会话 ID
   * @returns 基于应用启动时间的会话标识字符串
   * 
   * @description GA4 的 Measurement Protocol 不支持自动 session 管理
   *              我们用一个简单的时间戳作为 session_id
   *              同一次应用生命周期内的所有事件共享同一个 session_id
   */
  sessionId = null;
  getSessionId() {
    if (!this.sessionId) {
      this.sessionId = Math.floor(Date.now() / 1e3).toString();
    }
    return this.sessionId;
  }
}
const analyticsManager = AnalyticsManager.getInstance();
let callbacks = null;
function registerOverlayCallbacks(cbs) {
  callbacks = cbs;
  logger.debug("[OverlayBridge] 浮窗回调已注册");
}
function showOverlay(gameWindowInfo) {
  if (!callbacks) {
    logger.warn("[OverlayBridge] 浮窗回调未注册，无法打开浮窗");
    return;
  }
  callbacks.create(gameWindowInfo);
}
function closeOverlay() {
  if (!callbacks) {
    logger.warn("[OverlayBridge] 浮窗回调未注册，无法关闭浮窗");
    return;
  }
  callbacks.close();
}
function sendOverlayPlayers(players) {
  const win2 = callbacks?.getWindow();
  if (!win2 || win2.isDestroyed()) return;
  const doSend = () => {
    if (win2.isDestroyed()) return;
    win2.webContents.send(IpcChannel.OVERLAY_UPDATE_PLAYERS, players);
    logger.debug(`[OverlayBridge] 已发送 ${players.length} 个玩家数据到浮窗`);
  };
  if (!win2.webContents.isLoading()) {
    doSend();
  } else {
    logger.debug("[OverlayBridge] 浮窗尚未加载完成，等待 did-finish-load...");
    win2.webContents.once("did-finish-load", () => {
      doSend();
    });
  }
}
initGlobalCrashHandler();
gpuFallback.init();
app.commandLine.appendSwitch("disable-gpu-sandbox");
function checkNativeModules() {
  const failedModules = [];
  try {
    require2("sharp");
  } catch (error) {
    failedModules.push("sharp");
    writeCrashLog(error, "加载 sharp 模块失败 - 可能缺少 VC++ 运行库");
  }
  try {
    require2("@nut-tree-fork/nut-js");
  } catch (error) {
    failedModules.push("@nut-tree-fork/nut-js");
    writeCrashLog(error, "加载 nut-js 模块失败 - 可能缺少 VC++ 运行库");
  }
  try {
    require2("uiohook-napi");
  } catch (error) {
    failedModules.push("uiohook-napi");
    writeCrashLog(error, "加载 uiohook-napi 模块失败 - 可能缺少 VC++ 运行库");
  }
  return {
    success: failedModules.length === 0,
    failedModules
  };
}
let hexService;
let tftOperator;
let lineupLoader;
let globalHotkeyManager;
let tftWindowCapture;
let tftWindowLocator;
process.env.APP_ROOT = path__default.join(__dirname, "..");
const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
const MAIN_DIST = path__default.join(process.env.APP_ROOT, "dist-electron");
const RENDERER_DIST = path__default.join(process.env.APP_ROOT);
process.env.VITE_PUBLIC = is.dev ? path__default.join(process.env.APP_ROOT, "../public") : process.resourcesPath;
let win;
let overlayWindow = null;
let currentToggleHotkey = null;
let currentStopAfterGameHotkey = null;
function registerToggleHotkey(accelerator) {
  if (currentToggleHotkey) {
    globalHotkeyManager.unregister(currentToggleHotkey);
    currentToggleHotkey = null;
  }
  if (!accelerator) {
    console.log("🎮 [Main] 挂机快捷键已取消绑定");
    return true;
  }
  const success = globalHotkeyManager.register(accelerator, async () => {
    console.log(`🎮 [Main] 快捷键 ${accelerator} 被触发，切换挂机状态`);
    const wasRunning = hexService.isRunning;
    if (wasRunning) {
      await hexService.stop();
    } else {
      await hexService.start();
    }
    const newState = !wasRunning;
    win?.webContents.send(IpcChannel.HEX_TOGGLE_TRIGGERED, newState);
  });
  if (success) {
    currentToggleHotkey = accelerator;
  }
  return success;
}
function registerStopAfterGameHotkey(accelerator) {
  if (currentStopAfterGameHotkey) {
    globalHotkeyManager.unregister(currentStopAfterGameHotkey);
    currentStopAfterGameHotkey = null;
  }
  if (!accelerator) {
    console.log('🎮 [Main] "本局结束后停止"快捷键已取消绑定');
    return true;
  }
  const success = globalHotkeyManager.register(accelerator, () => {
    console.log(`🎮 [Main] 快捷键 ${accelerator} 被触发，切换"本局结束后停止"状态`);
    const newState = hexService.toggleStopAfterCurrentGame();
    win?.webContents.send(IpcChannel.HEX_STOP_AFTER_GAME_TRIGGERED, newState);
  });
  if (success) {
    currentStopAfterGameHotkey = accelerator;
  }
  return success;
}
const DEBUG_SCREENSHOT_HOTKEY = "F3";
let currentDebugScreenshotHotkey = null;
function getDebugScreenshotDir() {
  return path__default.join(process.env.VITE_PUBLIC || ".", "resources/debug/tft_window_snapshots");
}
async function captureTftWindow() {
  try {
    const data = await tftWindowCapture.capture(getDebugScreenshotDir());
    return { data };
  } catch (e) {
    logger.warn(`[Main] TFT 窗口截图失败: ${e.message}`);
    return { error: e.message };
  }
}
function setDebugScreenshotHotkey(enabled) {
  if (currentDebugScreenshotHotkey) {
    const takenByOthers = currentDebugScreenshotHotkey === currentToggleHotkey || currentDebugScreenshotHotkey === currentStopAfterGameHotkey;
    if (!takenByOthers) {
      globalHotkeyManager.unregister(currentDebugScreenshotHotkey);
    }
    currentDebugScreenshotHotkey = null;
  }
  if (!enabled) {
    return { success: true };
  }
  if (!is.dev) {
    return { success: false, error: "截图快捷键仅在开发版可用" };
  }
  if (DEBUG_SCREENSHOT_HOTKEY === currentToggleHotkey || DEBUG_SCREENSHOT_HOTKEY === currentStopAfterGameHotkey) {
    return { success: false, error: `${DEBUG_SCREENSHOT_HOTKEY} 已被其他快捷键占用，请先在设置页改绑` };
  }
  const success = globalHotkeyManager.register(DEBUG_SCREENSHOT_HOTKEY, async () => {
    console.log(`🎮 [Main] 快捷键 ${DEBUG_SCREENSHOT_HOTKEY} 被触发，截取 TFT 窗口`);
    const result = await captureTftWindow();
    win?.webContents.send(IpcChannel.DEBUG_SCREENSHOT_TAKEN, result);
  });
  if (!success) {
    return { success: false, error: `${DEBUG_SCREENSHOT_HOTKEY} 注册失败` };
  }
  currentDebugScreenshotHotkey = DEBUG_SCREENSHOT_HOTKEY;
  return { success: true };
}
const OVERLAY_WIDTH = 160;
function createOverlayWindow(gameWindowInfo) {
  if (overlayWindow && !overlayWindow.isDestroyed()) {
    overlayWindow.close();
    overlayWindow = null;
  }
  const { screen: electronScreen } = require2("electron");
  const primaryDisplay = electronScreen.getPrimaryDisplay();
  const scaleFactor = primaryDisplay.scaleFactor;
  const logicalLeft = Math.round(gameWindowInfo.left / scaleFactor);
  const logicalTop = Math.round(gameWindowInfo.top / scaleFactor);
  const logicalGameWidth = Math.round(gameWindowInfo.width / scaleFactor);
  const logicalGameHeight = Math.round(gameWindowInfo.height / scaleFactor);
  const overlayX = logicalLeft + logicalGameWidth;
  const overlayY = logicalTop;
  console.log(
    `🪟 [Overlay] 创建浮窗: 游戏窗口(${logicalLeft}, ${logicalTop}, ${logicalGameWidth}x${logicalGameHeight}) → 浮窗(${overlayX}, ${overlayY}, ${OVERLAY_WIDTH}x${logicalGameHeight}) scaleFactor=${scaleFactor}`
  );
  overlayWindow = new BrowserWindow({
    x: overlayX,
    y: overlayY,
    width: OVERLAY_WIDTH,
    height: logicalGameHeight,
    frame: false,
    // 无边框
    transparent: true,
    // 背景透明
    alwaysOnTop: false,
    // 始终置顶
    resizable: false,
    // 不可拉伸
    focusable: false,
    // 不可聚焦（不会抢走游戏的焦点）
    skipTaskbar: true,
    // 不在任务栏显示
    show: false,
    // 先不显示，等内容加载完再显示
    webPreferences: {
      preload: path__default.join(__dirname, "../preload/preload.cjs"),
      sandbox: false
    }
  });
  if (is.dev && process.env["ELECTRON_RENDERER_URL"]) {
    overlayWindow.loadURL(`${process.env["ELECTRON_RENDERER_URL"]}/overlay/overlay.html`);
  } else {
    overlayWindow.loadFile(path__default.join(__dirname, "../renderer/overlay/overlay.html"));
  }
  overlayWindow.once("ready-to-show", () => {
    overlayWindow?.show();
    console.log("🪟 [Overlay] 浮窗已显示");
  });
  overlayWindow.on("closed", () => {
    overlayWindow = null;
    console.log("🪟 [Overlay] 浮窗已关闭");
  });
}
function closeOverlayWindow() {
  if (overlayWindow && !overlayWindow.isDestroyed()) {
    overlayWindow.close();
    overlayWindow = null;
    console.log("🪟 [Overlay] 浮窗已主动关闭");
  }
}
function sendOverlayPlayerData(players) {
  if (overlayWindow && !overlayWindow.isDestroyed()) {
    overlayWindow.webContents.send(IpcChannel.OVERLAY_UPDATE_PLAYERS, players);
  }
}
function createWindow() {
  const savedWindowInfo = settingsStore.get("window");
  win = new BrowserWindow({
    icon: path__default.join(process.env.VITE_PUBLIC, "icon.png"),
    //  窗口左上角的图标
    autoHideMenuBar: true,
    frame: false,
    //  无边框：标题栏由渲染进程自绘（src/components/TitleBar.tsx）
    backgroundColor: "#121B27",
    //  和主题背景色一致，避免启动时白屏闪烁
    webPreferences: {
      preload: path__default.join(__dirname, "../preload/preload.cjs"),
      // 指定preload文件
      sandbox: false
    },
    ...savedWindowInfo.bounds || { width: 1024, height: 600 }
    //  控制窗口位置,第一次打开不会有保存值，就用默认的
  });
  console.log("图标路径为：" + path__default.join(process.env.VITE_PUBLIC, "icon.png"));
  optimizer.watchWindowShortcuts(win);
  const debouncedSaveBounds = debounce(() => {
    if (!win?.isMaximized() && !win?.isFullScreen()) {
      settingsStore.set("window.bounds", win?.getBounds());
    }
  }, 500);
  win.on("maximize", () => win?.webContents.send(IpcChannel.WINDOW_MAXIMIZED_CHANGED, true));
  win.on("unmaximize", () => win?.webContents.send(IpcChannel.WINDOW_MAXIMIZED_CHANGED, false));
  win.on("resize", debouncedSaveBounds);
  win.on("move", debouncedSaveBounds);
  win.on("close", () => {
    settingsStore.set("window.isMaximized", win.isMaximized());
    app.quit();
  });
  win.webContents.on("did-finish-load", () => {
    win?.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  win.webContents.once("did-finish-load", () => {
    gpuFallback.markWindowLoaded();
    const notice = gpuFallback.getNotice();
    if (notice) setTimeout(() => logger.warn(`[GpuFallback] ${notice}`), 1500);
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("http://") || url.startsWith("https://")) {
      shell.openExternal(url);
    }
    return { action: "deny" };
  });
  if (is.dev && process.env["ELECTRON_RENDERER_URL"]) {
    console.log("Renderer URL:", process.env.ELECTRON_RENDERER_URL);
    win.loadURL(process.env["ELECTRON_RENDERER_URL"]);
  } else {
    win.loadFile(path__default.join(__dirname, "../renderer/index.html"));
  }
}
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
    win = null;
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
app.on("will-quit", async (event) => {
  if (globalHotkeyManager) {
    globalHotkeyManager.stop();
  }
  closeOverlayWindow();
  if (hexService && hexService.isRunning && tftWindowLocator) {
    event.preventDefault();
    console.log("🔄 [Main] 检测到程序正在运行，正在还原游戏窗口大小...");
    try {
      await tftWindowLocator.restoreWindowSize();
      console.log("✅ [Main] 游戏窗口大小已还原");
    } catch (error) {
      console.error("❌ [Main] 还原游戏窗口大小失败:", error);
    } finally {
      console.log("👋 [Main] 正在退出程序...");
      app.exit(0);
    }
  }
});
app.whenReady().then(async () => {
  console.log("🔍 [Main] 正在检查原生模块...");
  const nativeModuleCheck = checkNativeModules();
  if (!nativeModuleCheck.success) {
    const failedList = nativeModuleCheck.failedModules.join(", ");
    console.error(`❌ [Main] 以下原生模块加载失败: ${failedList}`);
    const result = await dialog.showMessageBox({
      type: "error",
      title: "运行环境检测失败",
      message: "程序运行所需的组件加载失败",
      detail: `以下模块无法加载: ${failedList}

这通常是因为您的电脑缺少 Microsoft Visual C++ 运行库。

解决方法:
1. 下载并安装 VC++ 运行库 (推荐)
2. 访问 Microsoft 官网下载 "Visual C++ Redistributable"

崩溃日志已保存到程序目录下的 crash-logs 文件夹`,
      buttons: ["下载 VC++ 运行库", "退出程序"],
      defaultId: 0,
      cancelId: 1
    });
    if (result.response === 0) {
      shell.openExternal("https://aka.ms/vs/17/release/vc_redist.x64.exe");
    }
    app.quit();
    return;
  }
  console.log("✅ [Main] 原生模块检查通过");
  console.log("🚀 [Main] 正在加载业务模块...");
  try {
    const ServicesModule = await import("./chunks/index-HYvXwFBe.js");
    hexService = ServicesModule.hexService;
    const TftOperatorModule = await import("./chunks/TftOperator-C_VUmaUm.js").then((n) => n.T);
    tftOperator = TftOperatorModule.tftOperator;
    const LineupModule = await import("./chunks/index-BfmADLkg.js");
    lineupLoader = LineupModule.lineupLoader;
    const GlobalHotkeyManagerModule = await import("./chunks/GlobalHotkeyManager-Cbcy0EP4.js");
    globalHotkeyManager = GlobalHotkeyManagerModule.globalHotkeyManager;
    const TftWindowCaptureModule = await import("./chunks/TftWindowCapture-D7ZDl9wx.js");
    tftWindowCapture = TftWindowCaptureModule.tftWindowCapture;
    const TftWindowLocatorModule = await import("./chunks/TftWindowLocator-BLMFn8yS.js");
    tftWindowLocator = TftWindowLocatorModule.tftWindowLocator;
    console.log("✅ [Main] 业务模块加载完成");
  } catch (error) {
    console.error("❌ [Main] 业务模块加载失败:", error);
    writeCrashLog(error, "业务模块动态加载失败");
    await dialog.showMessageBox({
      type: "error",
      title: "程序启动失败",
      message: "加载核心业务模块时发生错误",
      detail: `错误信息: ${error instanceof Error ? error.message : String(error)}

请联系开发者。`,
      buttons: ["退出程序"]
    });
    app.quit();
    return;
  }
  analyticsManager.init(is.dev);
  createWindow();
  init();
  registerHandler();
  registerOverlayCallbacks({
    create: createOverlayWindow,
    close: closeOverlayWindow,
    getWindow: () => overlayWindow
  });
  const lineupCount = await lineupLoader.loadAllLineups();
  console.log(`📦 [Main] 已加载 ${lineupCount} 个阵容配置`);
  const savedHotkey = settingsStore.get("toggleHotkeyAccelerator");
  registerToggleHotkey(savedHotkey);
  const savedStopAfterGameHotkey = settingsStore.get("stopAfterGameHotkeyAccelerator");
  registerStopAfterGameHotkey(savedStopAfterGameHotkey);
  if (is.dev && settingsStore.get("debugScreenshotHotkeyEnabled")) {
    const result = setDebugScreenshotHotkey(true);
    if (!result.success) {
      console.warn(`⚠️ [Main] TFT 窗口截图快捷键未注册: ${result.error}`);
    }
  }
});
function init() {
  GameConfigHelper.init();
  logger.init(win);
  const logMode = settingsStore.get("logMode");
  logger.setMinLevel(logMode === "DETAILED" ? "debug" : "info");
  const connector = new LCUConnector();
  connector.on("connect", (data) => {
    console.log("LOL客户端已登录！", data);
    const lcuManager = LCUManager.init(data);
    lcuManager.start();
    lcuManager.on("connect", async () => {
      win?.webContents.send(IpcChannel.LCU_CONNECT);
    });
    lcuManager.on("disconnect", () => {
      console.log("LCUManager 已断开");
      win?.webContents.send(IpcChannel.LCU_DISCONNECT);
      console.log("🔄 [Main] 重新启动 LCU 连接监听...");
      connector.start();
    });
    lcuManager.on("lcu-event", (event) => {
      console.log("收到LCU事件:", event.uri, event.eventType);
    });
  });
  connector.on("disconnect", () => {
    console.log("LOL客户端登出！");
    win?.webContents.send(IpcChannel.LCU_DISCONNECT);
  });
  connector.start();
}
function registerHandler() {
  ipcMain.handle(IpcChannel.LCU_GET_CONNECTION_STATUS, async () => {
    const lcu = LCUManager.getInstance();
    return lcu?.isConnected ?? false;
  });
  ipcMain.handle(IpcChannel.LCU_REQUEST, async (_event, method, endpoint, body) => {
    const lcu = LCUManager.getInstance();
    if (!lcu || !lcu.isConnected) {
      console.error("❌ [IPC] LCUManager 尚未连接，无法处理请求");
      return { error: "LCU is not connected yet." };
    }
    try {
      console.log(`📞 [IPC] 收到请求: ${method} ${endpoint}`);
      const data = await lcu.request(method, endpoint, body);
      return { data };
    } catch (e) {
      console.error(`❌ [IPC] 处理请求 ${method} ${endpoint} 时出错:`, e);
      return { error: e.message };
    }
  });
  ipcMain.handle(IpcChannel.CONFIG_BACKUP, async (event) => GameConfigHelper.backup());
  ipcMain.handle(IpcChannel.CONFIG_RESTORE, async (event) => GameConfigHelper.restore());
  ipcMain.handle(IpcChannel.HEX_START, async (event) => hexService.start());
  ipcMain.handle(IpcChannel.HEX_STOP, async (event) => hexService.stop());
  ipcMain.handle(IpcChannel.HEX_GET_STATUS, async (event) => hexService.isRunning);
  let debugClockwork = null;
  const getDebugMode = () => {
    if (debugClockwork === null || hexService.isRunning) return null;
    if (debugClockwork) return TFTMode.CLOCKWORK_TRAILS;
    return settingsStore.get("tftMode") === TFTMode.CLOCKWORK_TRAILS ? TFTMode.NORMAL : null;
  };
  ipcMain.handle(IpcChannel.TFT_SET_DEBUG_CLOCKWORK, async (_event, enabled) => {
    debugClockwork = enabled;
  });
  const withTftWindow = async (action) => {
    tftOperator.setDebugMode(getDebugMode());
    try {
      await tftOperator.prepareForDebug();
      try {
        return await action();
      } finally {
        if (!hexService.isRunning) {
          win?.moveTop();
          win?.focus();
        }
      }
    } finally {
      tftOperator.setDebugMode(null);
    }
  };
  ipcMain.handle(IpcChannel.TFT_BUY_AT_SLOT, async (event, slot) => withTftWindow(() => tftOperator.buyAtSlot(slot)));
  ipcMain.handle(IpcChannel.TFT_GET_SHOP_INFO, async (event) => withTftWindow(() => tftOperator.getShopInfo()));
  ipcMain.handle(IpcChannel.TFT_GET_EQUIP_INFO, async (event) => withTftWindow(() => tftOperator.getEquipInfo()));
  ipcMain.handle(IpcChannel.TFT_GET_BENCH_INFO, async (event) => withTftWindow(() => tftOperator.getBenchInfo()));
  ipcMain.handle(IpcChannel.TFT_GET_FIGHT_BOARD_INFO, async (event) => withTftWindow(() => tftOperator.getFightBoardInfo()));
  ipcMain.handle(IpcChannel.TFT_SURRENDER, async () => withTftWindow(() => tftOperator.surrender()));
  ipcMain.handle(IpcChannel.TFT_EQUIP_RANDOM_FOR_DEBUG, async () => withTftWindow(() => tftOperator.equipRandomForDebug()));
  ipcMain.handle(IpcChannel.TFT_GET_LEVEL_INFO, async (event) => withTftWindow(() => tftOperator.getLevelInfo()));
  ipcMain.handle(IpcChannel.TFT_GET_COIN_COUNT, async (event) => withTftWindow(() => tftOperator.getCoinCount()));
  ipcMain.handle(IpcChannel.TFT_GET_LOOT_ORBS, async (event) => withTftWindow(() => tftOperator.getLootOrbs()));
  ipcMain.handle(IpcChannel.TFT_GET_STAGE_INFO, async (event) => withTftWindow(() => tftOperator.getGameStage()));
  ipcMain.handle(IpcChannel.TFT_SAVE_STAGE_SNAPSHOTS, async (event) => withTftWindow(() => tftOperator.saveStageSnapshots()));
  ipcMain.handle(IpcChannel.TFT_TEST_SAVE_BENCH_SLOT_SNAPSHOT, async (event) => withTftWindow(() => tftOperator.saveBenchSlotSnapshots()));
  ipcMain.handle(IpcChannel.TFT_TEST_SAVE_FIGHT_BOARD_SLOT_SNAPSHOT, async (event) => withTftWindow(() => tftOperator.saveFightBoardSlotSnapshots()));
  ipcMain.handle(IpcChannel.TFT_TEST_SAVE_QUIT_BUTTON_SNAPSHOT, async (event) => withTftWindow(() => tftOperator.saveQuitButtonSnapshot()));
  ipcMain.handle(IpcChannel.LINEUP_GET_ALL, async (_event, season) => {
    if (season) {
      return lineupLoader.getLineupsBySeason(season);
    }
    return lineupLoader.getAllLineups();
  });
  ipcMain.handle(IpcChannel.LINEUP_GET_BY_ID, async (_event, id) => lineupLoader.getLineup(id));
  ipcMain.handle(IpcChannel.LINEUP_GET_SELECTED_IDS, async () => settingsStore.get("selectedLineupIds"));
  ipcMain.handle(IpcChannel.LINEUP_SET_SELECTED_IDS, async (_event, ids) => {
    settingsStore.set("selectedLineupIds", ids);
  });
  ipcMain.handle(IpcChannel.LINEUP_SAVE, async (_event, config) => {
    return lineupLoader.saveLineup(config);
  });
  ipcMain.handle(IpcChannel.LINEUP_DELETE, async (_event, id) => {
    return lineupLoader.deleteLineup(id);
  });
  ipcMain.handle(IpcChannel.TFT_GET_CHAMPION_CN_TO_EN_MAP, async () => {
    const cnToEnMap = {};
    for (const [cnName, unitData] of Object.entries(TFT_16_CHESS_DATA)) {
      cnToEnMap[cnName] = unitData.englishId;
    }
    return cnToEnMap;
  });
  ipcMain.handle(IpcChannel.TFT_GET_MODE, async () => settingsStore.get("tftMode"));
  ipcMain.handle(IpcChannel.TFT_SET_MODE, async (_event, mode) => {
    settingsStore.set("tftMode", mode);
  });
  ipcMain.handle(IpcChannel.LOG_GET_MODE, async () => settingsStore.get("logMode"));
  ipcMain.handle(IpcChannel.LOG_SET_MODE, async (_event, mode) => {
    settingsStore.set("logMode", mode);
    logger.setMinLevel(mode === "DETAILED" ? "debug" : "info");
  });
  ipcMain.handle(IpcChannel.LOG_GET_AUTO_CLEAN_THRESHOLD, async () => settingsStore.get("logAutoCleanThreshold"));
  ipcMain.handle(IpcChannel.LOG_SET_AUTO_CLEAN_THRESHOLD, async (_event, threshold) => {
    settingsStore.set("logAutoCleanThreshold", threshold);
  });
  ipcMain.handle(IpcChannel.LCU_KILL_GAME_PROCESS, async () => {
    const lcu = LCUManager.getInstance();
    return lcu?.killGameProcess() ?? false;
  });
  ipcMain.handle(IpcChannel.HOTKEY_GET_TOGGLE, async () => {
    return settingsStore.get("toggleHotkeyAccelerator");
  });
  ipcMain.handle(IpcChannel.HOTKEY_SET_TOGGLE, async (_event, accelerator) => {
    const success = registerToggleHotkey(accelerator);
    if (success) {
      settingsStore.set("toggleHotkeyAccelerator", accelerator);
    }
    return success;
  });
  ipcMain.handle(IpcChannel.HOTKEY_GET_STOP_AFTER_GAME, async () => {
    return settingsStore.get("stopAfterGameHotkeyAccelerator");
  });
  ipcMain.handle(IpcChannel.HOTKEY_SET_STOP_AFTER_GAME, async (_event, accelerator) => {
    const success = registerStopAfterGameHotkey(accelerator);
    if (success) {
      settingsStore.set("stopAfterGameHotkeyAccelerator", accelerator);
    }
    return success;
  });
  ipcMain.handle(IpcChannel.HEX_GET_STOP_AFTER_GAME, async () => {
    return hexService.stopAfterCurrentGame;
  });
  ipcMain.handle(IpcChannel.HEX_TOGGLE_STOP_AFTER_GAME, async () => {
    const newState = hexService.toggleStopAfterCurrentGame();
    win?.webContents.send(IpcChannel.HEX_STOP_AFTER_GAME_TRIGGERED, newState);
    return newState;
  });
  ipcMain.handle(IpcChannel.HEX_SET_SCHEDULED_STOP, async (_event, timeStr) => {
    return hexService.setScheduledStop(timeStr);
  });
  ipcMain.handle(IpcChannel.HEX_CLEAR_SCHEDULED_STOP, async () => {
    hexService.clearScheduledStop();
  });
  ipcMain.handle(IpcChannel.HEX_GET_SCHEDULED_STOP, async () => {
    return hexService.scheduledStopTime;
  });
  ipcMain.handle(IpcChannel.SETTINGS_GET, async (_event, key) => {
    return settingsStore.get(key);
  });
  ipcMain.handle(IpcChannel.SETTINGS_SET, async (_event, key, value) => {
    settingsStore.set(key, value);
  });
  ipcMain.handle(IpcChannel.STATS_GET, async () => {
    return hexService.getStatistics();
  });
  ipcMain.handle(IpcChannel.OVERLAY_SHOW, async (_event, gameWindowInfo) => {
    createOverlayWindow(gameWindowInfo);
    return true;
  });
  ipcMain.handle(IpcChannel.OVERLAY_CLOSE, async () => {
    closeOverlayWindow();
    return true;
  });
  ipcMain.handle(IpcChannel.OVERLAY_UPDATE_PLAYERS, async (_event, players) => {
    sendOverlayPlayerData(players);
    return true;
  });
  ipcMain.handle(IpcChannel.DEBUG_SCREENSHOT_GET_STATE, async () => ({
    available: is.dev,
    hotkey: DEBUG_SCREENSHOT_HOTKEY,
    hotkeyEnabled: settingsStore.get("debugScreenshotHotkeyEnabled"),
    hotkeyRegistered: currentDebugScreenshotHotkey !== null,
    saveDir: getDebugScreenshotDir()
  }));
  ipcMain.handle(IpcChannel.DEBUG_SCREENSHOT_SET_HOTKEY_ENABLED, async (_event, enabled) => {
    const result = setDebugScreenshotHotkey(enabled);
    if (result.success) {
      settingsStore.set("debugScreenshotHotkeyEnabled", enabled);
    }
    return result;
  });
  ipcMain.handle(IpcChannel.DEBUG_SCREENSHOT_CAPTURE, async () => {
    if (!is.dev) {
      return { error: "TFT 窗口截图仅在开发版可用" };
    }
    return captureTftWindow();
  });
  ipcMain.handle(IpcChannel.DEBUG_SCREENSHOT_OPEN_DIR, async () => {
    const dir = getDebugScreenshotDir();
    fs__default.mkdirSync(dir, { recursive: true });
    const error = await shell.openPath(dir);
    return error ? { error } : { data: dir };
  });
  ipcMain.handle(IpcChannel.TFT_GET_WINDOW_MODE, async () => {
    try {
      return { found: true, ...await tftWindowLocator.getWindowMode() };
    } catch (e) {
      return { found: false, error: e.message };
    }
  });
  ipcMain.handle(IpcChannel.TFT_IS_CLIENT_OPEN, async () => tftWindowLocator.isWindowOpen());
  ipcMain.handle(IpcChannel.WINDOW_MINIMIZE, async () => win?.minimize());
  ipcMain.handle(IpcChannel.WINDOW_TOGGLE_MAXIMIZE, async () => {
    if (!win) return;
    if (win.isMaximized()) {
      win.unmaximize();
    } else {
      win.maximize();
    }
  });
  ipcMain.handle(IpcChannel.WINDOW_CLOSE, async () => win?.close());
  ipcMain.handle(IpcChannel.WINDOW_IS_MAXIMIZED, async () => win?.isMaximized() ?? false);
  ipcMain.handle(IpcChannel.UTIL_IS_ELEVATED, async () => {
    return new Promise((resolve) => {
      exec$1("net session", (error) => {
        resolve(!error);
      });
    });
  });
  ipcMain.handle(IpcChannel.APP_GET_VERSION, async () => {
    return app.getVersion();
  });
  ipcMain.handle(IpcChannel.APP_CHECK_UPDATE, async () => {
    try {
      const response = await net.fetch(
        "https://api.github.com/repos/WJZ-P/TFT-Hextech-Helper/releases/latest",
        {
          headers: {
            "Accept": "application/vnd.github.v3+json",
            "User-Agent": "TFT-Hextech-Helper"
          }
        }
      );
      if (!response.ok) {
        return { error: `GitHub API 请求失败: ${response.status}` };
      }
      const data = await response.json();
      const latestVersion = data.tag_name?.replace(/^v/, "") || "";
      const currentVersion = app.getVersion();
      return {
        currentVersion,
        latestVersion,
        hasUpdate: latestVersion && latestVersion !== currentVersion,
        releaseUrl: data.html_url,
        releaseNotes: data.body || "",
        publishedAt: data.published_at
      };
    } catch (error) {
      return { error: error.message || "检查更新失败" };
    }
  });
}
export {
  showOverlay as A,
  sendOverlayPlayers as B,
  closeOverlay as C,
  GameConfigHelper as D,
  analyticsManager as E,
  AnalyticsEvent as F,
  GameStageType as G,
  ItemForgeType as I,
  LCUManager as L,
  MAIN_DIST,
  RENDERER_DIST,
  TFT_17_CHESS_DATA as T,
  UNSELLABLE_BOARD_UNITS as U,
  VITE_DEV_SERVER_URL,
  TFT_16_CHESS_DATA as a,
  TFT_4_CHESS_DATA as b,
  TFT_4_TRAIT_DATA as c,
  TFT_19_EQUIP_DATA as d,
  TFTMode as e,
  TFT_18_CHESS_DATA as f,
  TFT_19_CHESS_DATA as g,
  TFT_19_TRAIT_DATA as h,
  TFT_4_EQUIP_DATA as i,
  TFT_16_EQUIP_DATA as j,
  TFT_17_EQUIP_DATA as k,
  logger as l,
  TFT_18_EQUIP_DATA as m,
  fs as n,
  settingsStore as o,
  clockworkTrailsQuitNowButtonRegion as p,
  clockworkTrailsQuitNowButtonPoint as q,
  fightBoardSlotPoint as r,
  sleep as s,
  clampSurrenderRound as t,
  minorBlessingSlot as u,
  grandBlessingPoint as v,
  starGodSlot as w,
  IpcChannel as x,
  isStandardChessMode as y,
  LcuEventUri as z
};
