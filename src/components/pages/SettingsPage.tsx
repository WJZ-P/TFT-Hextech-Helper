import React, { useState, useEffect, useCallback } from 'react';
import styled, { keyframes } from 'styled-components';
import {ThemeType} from "../../styles/theme.ts";
import {hextechPanel, hextechPanelSeeThrough, hextechSectionTitle, hextechButtonGhost} from "../../styles/hextech.ts";
import {usePageActive} from "../../hooks/usePageActive";
import {ToggleSwitch, ToggleSlider} from "../HextechToggle.tsx";
import {toast} from "../toast/toast-core.ts";
import { logStore, LogAutoCleanThreshold } from "../../stores/logStore.ts";
import { settingsStore } from "../../stores/settingsStore.ts"; // 全局设置状态

// -------------------------------------------------------------------
// ✨ 样式组件定义 (Styled Components Definitions) ✨
// -------------------------------------------------------------------

// 整个页面的根容器
const PageWrapper = styled.div<{ theme: ThemeType }>`
  background:
    radial-gradient(ellipse 80% 35% at 50% 0%, rgba(47, 139, 255, 0.08) 0%, transparent 70%),
    transparent;  /* 底色透明，透出全局背景图 */
  color: ${props => props.theme.colors.text};
  padding: ${props => props.theme.spacing.small} ${props => props.theme.spacing.large} ${props => props.theme.spacing.large};
  height: 100%;
  overflow-y: auto;
  text-align: left;
`;

//  设置每一组设置的标头
const SettingsHeader = styled.h2`
  ${hextechSectionTitle};
  font-size: ${props=>props.theme.fontSizes.medium};
  margin: ${props=>props.theme.spacing.large} 4px ${props=>props.theme.spacing.small};
`;

// 用来包裹设置项的卡片
const SettingsCard = styled.div`
  ${hextechPanel};
  ${hextechPanelSeeThrough};
  padding: ${props => props.theme.spacing.medium};
`;

// 单个设置项的容器
const SettingItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  // 如果不是最后一个设置项，给它加一点下边距
  &:not(:last-child) {
    margin-bottom: ${props => props.theme.spacing.medium};
    padding-bottom: ${props => props.theme.spacing.medium};
    border-bottom: 1px solid ${props => props.theme.colors.divider};
  }
`;

// 设置项左侧的图标和文字信息
const SettingInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.large};
`;

const IconWrapper = styled.div`
  color: ${props => props.theme.colors.gold};
  display: flex;
  align-items: center;
  justify-content: center;

  // 给 Material Icon 设置一下大小
  .MuiSvgIcon-root {
    font-size: 28px;
  }
`;

const SettingText = styled.div`
  h3 {
    font-size: ${props => props.theme.fontSizes.medium};
    font-weight: 600;
    color: ${props => props.theme.colors.goldBright};
    text-align: start;
  }

  p {
    font-size: ${props => props.theme.fontSizes.small};
    color: ${props => props.theme.colors.textSecondary};
    margin-top: 0.3rem;
  }
`;

// 右侧的操作按钮
const ActionButton = styled.button`
  ${hextechButtonGhost};
`;

// 下拉选择框样式
const SelectWrapper = styled.select<{ theme: ThemeType }>`
  background-color: ${props => props.theme.colors.sidebarBg};
  color: ${props => props.theme.colors.goldBright};
  border: 1px solid ${props => props.theme.colors.goldDim};
  border-radius: ${props => props.theme.borderRadius};
  padding: 0.5rem 1rem;
  font-size: ${props => props.theme.fontSizes.small};
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  min-width: 120px;

  &:hover {
    border-color: ${props => props.theme.colors.gold};
  }

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.gold};
    box-shadow: 0 0 8px ${props => props.theme.colors.gold}44;
  }

  option {
    background-color: ${props => props.theme.colors.sidebarBg};
    color: ${props => props.theme.colors.text};
  }
`;

// 快捷键输入框样式
const HotkeyInput = styled.div<{ $isRecording: boolean }>`
  background-color: ${props => props.theme.colors.sidebarBg};
  color: ${props => props.$isRecording ? props.theme.colors.accentCyan : props.theme.colors.goldBright};
  border: 1px solid ${props => props.$isRecording ? props.theme.colors.accentCyan : props.theme.colors.goldDim};
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.$isRecording ? `0 0 10px ${props.theme.colors.accentCyan}55` : 'none'};
  padding: 0.5rem 1rem;
  font-size: ${props => props.theme.fontSizes.small};
  font-weight: 600;
  letter-spacing: 1px;
  min-width: 120px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  user-select: none;

  &:hover {
    border-color: ${props => props.$isRecording ? props.theme.colors.accentCyan : props.theme.colors.gold};
  }

  &:focus {
    outline: none;
  }
`;

/** GitHub 链接按钮 - 放在设置项右侧 */
const GitHubButton = styled.a<{ theme: ThemeType }>`
  ${hextechButtonGhost};
  text-decoration: none;

  svg {
    width: 18px;
    height: 18px;
    fill: currentColor;
    flex-shrink: 0;
  }
`;

/** 名字抖动动画 - 左右位移 + 角度旋转 */
const shakeAnimation = keyframes`
  0% { transform: translateX(0) rotate(0deg); }
  25% { transform: translateX(-3px) rotate(-3deg); }
  50% { transform: translateX(3px) rotate(3deg); }
  75% { transform: translateX(-2px) rotate(-2deg); }
  100% { transform: translateX(0) rotate(0deg); }
`;

/** 作者 Banner - 显示在页面底部的酷酷卡片 */
const AuthorBanner = styled.div<{ theme: ThemeType }>`
  ${hextechPanel};
  ${hextechPanelSeeThrough};
  text-align: center;
  padding: ${props => props.theme.spacing.large};
  margin-top: ${props => props.theme.spacing.large};
  font-size: ${props => props.theme.fontSizes.medium};
  color: ${props => props.theme.colors.text};

  a {
    background: linear-gradient(135deg, ${props => props.theme.colors.goldBright}, ${props => props.theme.colors.gold}, ${props => props.theme.colors.accentCyan});
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 900;
    font-size: 1.1em;
    text-decoration: none;
    cursor: pointer;
    display: inline-block;

    &:hover {
      animation: ${shakeAnimation} 0.8s ease-in-out infinite;
    }
  }
`;

/** 定时停止操作区域 - 包含时间输入和开关 */
const ScheduledStopRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

/** 数字输入框 - 用于排队随机间隔等场景 */
const NumberInput = styled.input<{ theme: ThemeType; disabled?: boolean }>`
  background-color: ${props => props.theme.colors.sidebarBg};
  color: ${props => props.disabled ? props.theme.colors.textDisabled : props.theme.colors.goldBright};
  border: 1px solid ${props => props.theme.colors.goldDim};
  border-radius: ${props => props.theme.borderRadius};
  padding: 0.4rem 0.6rem;
  font-size: ${props => props.theme.fontSizes.small};
  cursor: ${props => props.disabled ? 'not-allowed' : 'text'};
  opacity: ${props => props.disabled ? 0.6 : 1};
  transition: all 0.2s ease-in-out;
  width: 56px;
  text-align: center;

  &:hover:not(:disabled) {
    border-color: ${props => props.theme.colors.gold};
  }

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.gold};
    box-shadow: 0 0 8px ${props => props.theme.colors.gold}44;
  }

  /* 隐藏数字输入框的上下箭头 */
  -moz-appearance: textfield;
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`;

/** 排队随机间隔操作区域 - 包含两个数字输入和开关 */
const DelayRangeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: ${props => props.theme.fontSizes.small};
  color: ${props => props.theme.colors.textSecondary};
  flex-shrink: 0;
`;

/** 时间选择输入框 */
const TimeInput = styled.input<{ theme: ThemeType; disabled?: boolean }>`
  background-color: ${props => props.theme.colors.sidebarBg};
  color: ${props => props.disabled ? props.theme.colors.textDisabled : props.theme.colors.goldBright};
  border: 1px solid ${props => props.theme.colors.goldDim};
  border-radius: ${props => props.theme.borderRadius};
  padding: 0.5rem 0.8rem;
  font-size: ${props => props.theme.fontSizes.small};
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.disabled ? 0.6 : 1};
  transition: all 0.2s ease-in-out;
  min-width: 100px;
  text-align: center;

  &:hover:not(:disabled) {
    border-color: ${props => props.theme.colors.gold};
  }

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.gold};
    box-shadow: 0 0 8px ${props => props.theme.colors.gold}44;
  }

  /* 让时间选择器的点击区域覆盖整个输入框 */
  /* 原理：将原本只在右侧的小时钟图标通过绝对定位铺满整个 input，
     并设为透明，这样用户点击数字区域也能弹出时间选择器 */
  position: relative;
  &::-webkit-calendar-picker-indicator {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
    opacity: 0;  /* 隐藏图标本身，但保留点击区域 */
  }
`;

/** 使用提示卡片 - 现代玻璃拟态风格 */
const TipsCard = styled.div<{ theme: ThemeType }>`
  ${hextechPanel};
  ${hextechPanelSeeThrough};
  position: relative;
  padding: 16px 20px 16px 24px;
  margin: ${props => props.theme.spacing.medium} 0 ${props => props.theme.spacing.small};
  overflow: hidden;

  /* 左侧装饰条：金色到青色 */
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg,
      ${props => props.theme.colors.gold} 0%,
      ${props => props.theme.colors.accentCyan} 100%
    );
  }

  h3 {
    color: ${props => props.theme.colors.goldBright};
    font-size: ${props => props.theme.fontSizes.medium};
    font-weight: 600;
    margin: 0 0 12px 0;
    display: flex;
    align-items: center;
    gap: 8px;

    span {
      font-size: 1.1em;
    }
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;

    li {
      position: relative;
      padding-left: 20px;
      margin-bottom: 8px;
      color: ${props => props.theme.colors.textSecondary};
      font-size: ${props => props.theme.fontSizes.small};
      line-height: 1.6;

      /* 自定义列表符号：金色小菱形 */
      &::before {
        content: '';
        position: absolute;
        left: 4px;
        top: 0.6em;
        width: 6px;
        height: 6px;
        transform: rotate(45deg);
        background: ${props => props.theme.colors.gold};
      }

      &:last-child {
        margin-bottom: 0;
      }

      strong {
        color: ${props => props.theme.colors.goldBright};
      }
    }
  }
`;

// -------------------------------------------------------------------
// ✨ 工具函数 ✨
// -------------------------------------------------------------------

/**
 * 将 KeyboardEvent 转换为 Electron Accelerator 格式
 * @description Electron Accelerator 格式示例: "Ctrl+Shift+F1", "Alt+A", "F12"
 */
function keyEventToAccelerator(e: KeyboardEvent): string | null {
    const parts: string[] = [];
    
    // 添加修饰键（顺序：Ctrl -> Alt -> Shift -> Meta）
    if (e.ctrlKey) parts.push('Ctrl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');
    if (e.metaKey) parts.push('Meta');
    
    // 获取主键
    let key = e.key;
    
    // 如果只按了修饰键，不算有效快捷键
    if (['Control', 'Alt', 'Shift', 'Meta'].includes(key)) {
        return null;
    }
    
    // 转换特殊按键名称为 Electron Accelerator 格式
    const keyMap: Record<string, string> = {
        ' ': 'Space',
        'ArrowUp': 'Up',
        'ArrowDown': 'Down',
        'ArrowLeft': 'Left',
        'ArrowRight': 'Right',
        'Escape': 'Esc',
    };
    
    if (keyMap[key]) {
        key = keyMap[key];
    } else if (key.length === 1) {
        // 单个字符转大写
        key = key.toUpperCase();
    }
    
    parts.push(key);
    return parts.join('+');
}

// -------------------------------------------------------------------
// ✨ React 组件本体 ✨
// -------------------------------------------------------------------

const SettingsPage = () => {
    // 备份/恢复按钮的加载状态
    const [isBackingUp, setIsBackingUp] = useState(false);
    const [isRestoring, setIsRestoring] = useState(false);
    
    // 日志自动清理阈值设置
    const [logAutoCleanThreshold, setLogAutoCleanThreshold] = useState<LogAutoCleanThreshold>(
        logStore.getThreshold()
    );
    
    // 快捷键设置
    const [toggleHotkey, setToggleHotkey] = useState<string>('F1');
    const [isRecordingHotkey, setIsRecordingHotkey] = useState(false);
    
    // "本局结束后停止"快捷键设置
    const [stopAfterGameHotkey, setStopAfterGameHotkey] = useState<string>('F2');
    const [isRecordingStopAfterGameHotkey, setIsRecordingStopAfterGameHotkey] = useState(false);
    
    // 调试页面显示设置
    const [showDebugPage, setShowDebugPage] = useState(false);
    
    // 游戏浮窗显示设置（虚幻客户端不开 2999 端口（Live Client Data API），拿不到对局玩家信息，游戏浮窗暂时无法实现，先注释掉）
    // const [showOverlay, setShowOverlay] = useState(true);
    
    // 版本与更新
    const [currentVersion, setCurrentVersion] = useState<string>('');
    const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);
    
    // 定时停止设置
    const [scheduledStopTime, setScheduledStopTime] = useState<string>('');  // "HH:mm" 格式
    const [scheduledStopIso, setScheduledStopIso] = useState<string | null>(null);  // 已设定的目标时间 ISO

    // 排队随机间隔设置
    const [queueDelayEnabled, setQueueDelayEnabled] = useState(false);
    const [queueDelayMin, setQueueDelayMin] = useState(0);
    const [queueDelayMax, setQueueDelayMax] = useState(0);

    // 排队超时设置（普通模式下，排队超过指定分钟数自动退出房间重排）
    const [queueTimeoutEnabled, setQueueTimeoutEnabled] = useState(false);
    const [queueTimeoutMinutes, setQueueTimeoutMinutes] = useState(5);
    // 定时投降：打到指定回合就投降
    const [autoSurrenderEnabled, setAutoSurrenderEnabled] = useState(false);
    const [autoSurrenderStage, setAutoSurrenderStage] = useState(2);
    const [autoSurrenderRound, setAutoSurrenderRound] = useState(7);

    // 初始化时从后端获取设置
    useEffect(() => {
        const loadSettings = async () => {
            // 加载日志阈值
            await logStore.refreshThreshold();
            setLogAutoCleanThreshold(logStore.getThreshold());
            
            // 加载快捷键设置
            const hotkey = await window.util.getToggleHotkey();
            setToggleHotkey(hotkey);
            
            // 加载"本局结束后停止"快捷键设置
            const stopAfterGameHk = await window.util.getStopAfterGameHotkey();
            setStopAfterGameHotkey(stopAfterGameHk);
            
            // 加载调试页面显示设置（通过 settingsStore）
            await settingsStore.init();
            setShowDebugPage(settingsStore.getShowDebugPage());
            
            // 加载游戏浮窗显示设置（虚幻客户端不开 2999 端口（Live Client Data API），拿不到对局玩家信息，游戏浮窗暂时无法实现，先注释掉）
            // const overlayEnabled = await window.settings.get<boolean>('showOverlay');
            // setShowOverlay(overlayEnabled);
            
            // 加载当前版本号
            const version = await window.util.getAppVersion();
            setCurrentVersion(version);
            
            // 加载定时停止状态
            const savedScheduledStop = await window.hex.getScheduledStop();
            if (savedScheduledStop) {
                setScheduledStopIso(savedScheduledStop);
                // 从 ISO 字符串还原 "HH:mm" 显示
                const d = new Date(savedScheduledStop);
                setScheduledStopTime(
                    `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
                );
            }
            
            // 加载排队随机间隔设置
            const delayConfig = await window.settings.get<{enabled: boolean, minSeconds: number, maxSeconds: number}>('queueRandomDelay');
            if (delayConfig) {
                setQueueDelayEnabled(delayConfig.enabled);
                setQueueDelayMin(delayConfig.minSeconds);
                setQueueDelayMax(delayConfig.maxSeconds);
            }

            // 加载排队超时设置
            const timeoutConfig = await window.settings.get<{enabled: boolean, minutes: number}>('queueTimeout');
            if (timeoutConfig) {
                setQueueTimeoutEnabled(timeoutConfig.enabled);
                setQueueTimeoutMinutes(timeoutConfig.minutes);
            }

            // 加载定时投降设置
            const surrenderConfig = await window.settings.get<{enabled: boolean, stage: number, round: number}>('autoSurrender');
            if (surrenderConfig) {
                setAutoSurrenderEnabled(surrenderConfig.enabled);
                setAutoSurrenderStage(surrenderConfig.stage);
                setAutoSurrenderRound(surrenderConfig.round);
            }
        };
        loadSettings();
        
        // 订阅 settingsStore 变化（其他组件修改时同步更新）
        const unsubscribe = settingsStore.subscribe((settings) => {
            setShowDebugPage(settings.showDebugPage);
        });

        // 监听定时停止触发事件：后端定时器到点后通知前端自动关闭开关
        const cleanupScheduledStop = window.hex.onScheduledStopTriggered(() => {
            setScheduledStopIso(null);  // 关闭开关（一次性触发后自动关闭）
        });
        
        return () => {
            unsubscribe();
            cleanupScheduledStop();
        };
    }, []);
    
    // 快捷键录入处理
    const handleHotkeyKeyDown = useCallback(async (e: KeyboardEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        // ESC 键：取消绑定快捷键
        if (e.key === 'Escape') {
            const success = await window.util.setToggleHotkey('');
            if (success) {
                setToggleHotkey('');
                toast.success('快捷键已取消绑定');
            }
            setIsRecordingHotkey(false);
            return;
        }
        
        const accelerator = keyEventToAccelerator(e);
        if (!accelerator) return;  // 只按了修饰键，忽略
        
        // 如果按下的快捷键和当前一样，直接退出录入模式
        if (accelerator === toggleHotkey) {
            toast.success(`快捷键保持为 ${accelerator}`);
            setIsRecordingHotkey(false);
            return;
        }
        
        // 检查是否与"本局结束后停止"快捷键冲突
        if (accelerator === stopAfterGameHotkey) {
            toast.error(`快捷键 ${accelerator} 已被"本局结束后停止"使用`);
            setIsRecordingHotkey(false);
            return;
        }
        
        // 尝试设置新快捷键
        const success = await window.util.setToggleHotkey(accelerator);
        if (success) {
            setToggleHotkey(accelerator);
            toast.success(`快捷键已设置为 ${accelerator}`);
        } else {
            toast.error(`快捷键 ${accelerator} 设置失败，可能被其他程序占用`);
        }
        
        setIsRecordingHotkey(false);
    }, [toggleHotkey, stopAfterGameHotkey]);
    
    // "本局结束后停止"快捷键录入处理
    const handleStopAfterGameHotkeyKeyDown = useCallback(async (e: KeyboardEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        // ESC 键：取消绑定快捷键
        if (e.key === 'Escape') {
            const success = await window.util.setStopAfterGameHotkey('');
            if (success) {
                setStopAfterGameHotkey('');
                toast.success('快捷键已取消绑定');
            }
            setIsRecordingStopAfterGameHotkey(false);
            return;
        }
        
        const accelerator = keyEventToAccelerator(e);
        if (!accelerator) return;  // 只按了修饰键，忽略
        
        // 如果按下的快捷键和当前一样，直接退出录入模式
        if (accelerator === stopAfterGameHotkey) {
            toast.success(`快捷键保持为 ${accelerator}`);
            setIsRecordingStopAfterGameHotkey(false);
            return;
        }
        
        // 检查是否与"挂机开关"快捷键冲突
        if (accelerator === toggleHotkey) {
            toast.error(`快捷键 ${accelerator} 已被"挂机开关"使用`);
            setIsRecordingStopAfterGameHotkey(false);
            return;
        }
        
        // 尝试设置新快捷键
        const success = await window.util.setStopAfterGameHotkey(accelerator);
        if (success) {
            setStopAfterGameHotkey(accelerator);
            toast.success(`快捷键已设置为 ${accelerator}`);
        } else {
            toast.error(`快捷键 ${accelerator} 设置失败，可能被其他程序占用`);
        }
        
        setIsRecordingStopAfterGameHotkey(false);
    }, [toggleHotkey, stopAfterGameHotkey]);
    
    // 录入快捷键时切到别的页面，自动取消录入（页面不会卸载，不取消的话会继续拦截按键）
    const isPageActive = usePageActive();
    useEffect(() => {
        if (!isPageActive) {
            setIsRecordingHotkey(false);
            setIsRecordingStopAfterGameHotkey(false);
        }
    }, [isPageActive]);

    // 监听快捷键录入（统一处理两个快捷键的录入）
    useEffect(() => {
        if (isRecordingHotkey) {
            window.addEventListener('keydown', handleHotkeyKeyDown);
            return () => window.removeEventListener('keydown', handleHotkeyKeyDown);
        }
        if (isRecordingStopAfterGameHotkey) {
            window.addEventListener('keydown', handleStopAfterGameHotkeyKeyDown);
            return () => window.removeEventListener('keydown', handleStopAfterGameHotkeyKeyDown);
        }
    }, [isRecordingHotkey, isRecordingStopAfterGameHotkey, handleHotkeyKeyDown, handleStopAfterGameHotkeyKeyDown]);

    // 处理日志清理阈值变化
    const handleLogThresholdChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = Number(e.target.value) as LogAutoCleanThreshold;
        setLogAutoCleanThreshold(value);
        await logStore.setThreshold(value);
    };

    // 点击备份按钮的逻辑
    const handleBackup = async () => {
        console.log("开始备份游戏设置...");
        setIsBackingUp(true);
        // 执行备份
        const success = await window.config.backup() // Boolean
        if (!success) {
            toast.error("备份失败！请确认云顶之弈客户端至少启动过一次（详见日志）")
        } else {
            toast.success("设置备份成功!")
        }

        setIsBackingUp(false);
    };

    // 点击恢复按钮的逻辑
    const handleRestore = async () => {
        console.log("开始恢复游戏设置...");
        setIsRestoring(true);
        //  执行恢复
        const success = await window.config.restore() // Boolean
        if (!success) {
            toast.error("恢复失败！请先关闭云顶之弈客户端，并确认已经备份过（详见日志）")
        } else {
            toast.success("设置恢复成功!")
        }
        setIsRestoring(false);
    };
    
    // 点击快捷键输入框，开始录入（互斥：关闭另一个的录入状态）
    const handleHotkeyClick = () => {
        setIsRecordingStopAfterGameHotkey(false);
        setIsRecordingHotkey(true);
    };
    
    // 点击"本局结束后停止"快捷键输入框，开始录入（互斥：关闭另一个的录入状态）
    const handleStopAfterGameHotkeyClick = () => {
        setIsRecordingHotkey(false);
        setIsRecordingStopAfterGameHotkey(true);
    };
    
    // 切换调试页面显示
    const handleToggleDebugPage = async () => {
        const newValue = !showDebugPage;
        // 通过 settingsStore 修改，会自动通知 Sidebar 更新
        await settingsStore.setShowDebugPage(newValue);
        toast.success(newValue ? '调试页面已显示' : '调试页面已隐藏');
    };
    
    // 切换游戏浮窗显示（虚幻客户端不开 2999 端口（Live Client Data API），拿不到对局玩家信息，游戏浮窗暂时无法实现，先注释掉）
    // const handleToggleOverlay = async () => {
    //     const newValue = !showOverlay;
    //     setShowOverlay(newValue);
    //     // 通过通用 settings API 持久化到后端 SettingsStore
    //     await window.settings.set('showOverlay', newValue);
    //     toast.success(newValue ? '游戏浮窗已开启' : '游戏浮窗已关闭');
    // };
    
    /**
     * 切换定时停止开关
     * - 开启时：校验时间 → 调用后端设置定时 → 更新状态
     * - 关闭时：调用后端取消定时 → 清除状态
     */
    const handleToggleScheduledStop = async () => {
        if (scheduledStopIso) {
            // 当前已开启 → 关闭
            await window.hex.clearScheduledStop();
            setScheduledStopIso(null);
            toast.success('⏰ 定时停止已取消');
        } else {
            // 当前已关闭 → 开启
            if (!scheduledStopTime) {
                toast.error('请先选择一个时间');
                return;
            }
            try {
                const isoTime = await window.hex.setScheduledStop(scheduledStopTime);
                setScheduledStopIso(isoTime);
                
                // 计算友好的提示信息
                const target = new Date(isoTime);
                const now = new Date();
                const diffMinutes = Math.round((target.getTime() - now.getTime()) / 60000);
                const hours = Math.floor(diffMinutes / 60);
                const mins = diffMinutes % 60;
                const timeDesc = hours > 0 ? `${hours}小时${mins}分钟` : `${mins}分钟`;
                
                toast.success(`⏰ 定时停止已设置：${timeDesc}后本局结束将自动停止`);
            } catch (error: any) {
                toast.error(`设置失败: ${error.message || '未知错误'}`);
            }
        }
    };

    /**
     * 切换排队随机间隔开关
     * - 开启时：校验范围 → 持久化到后端
     * - 关闭时：关闭并持久化
     */
    const handleToggleQueueDelay = async () => {
        const newEnabled = !queueDelayEnabled;
        
        if (newEnabled) {
            // 开启前校验：最大值必须 >= 最小值
            if (queueDelayMax < queueDelayMin) {
                toast.error('最大秒数不能小于最小秒数');
                return;
            }
            if (queueDelayMax <= 0) {
                toast.error('请先填写有效的间隔范围');
                return;
            }
        }
        
        setQueueDelayEnabled(newEnabled);
        await window.settings.set('queueRandomDelay', {
            enabled: newEnabled,
            minSeconds: queueDelayMin,
            maxSeconds: queueDelayMax,
        });
        toast.success(newEnabled 
            ? `排队随机间隔已开启：${queueDelayMin}~${queueDelayMax}秒` 
            : '排队随机间隔已关闭');
    };
    
    /**
     * 修改排队随机间隔的范围值
     * 如果当前已开启，修改后自动同步到后端
     */
    const handleQueueDelayChange = async (field: 'min' | 'max', value: number) => {
        // 限制范围 0~9999，取整
        const clamped = Math.max(0, Math.min(9999, Math.floor(value) || 0));
        
        const newMin = field === 'min' ? clamped : queueDelayMin;
        const newMax = field === 'max' ? clamped : queueDelayMax;
        
        if (field === 'min') setQueueDelayMin(clamped);
        else setQueueDelayMax(clamped);
        
        // 如果已开启，实时同步到后端
        if (queueDelayEnabled) {
            await window.settings.set('queueRandomDelay', {
                enabled: true,
                minSeconds: newMin,
                maxSeconds: newMax,
            });
        }
    };

    /**
     * 切换排队超时开关
     * - 开启时：校验分钟数 → 持久化到后端
     * - 关闭时：关闭并持久化
     */
    const handleToggleQueueTimeout = async () => {
        const newEnabled = !queueTimeoutEnabled;

        if (newEnabled && queueTimeoutMinutes <= 0) {
            toast.error('请先填写有效的超时分钟数');
            return;
        }

        setQueueTimeoutEnabled(newEnabled);
        await window.settings.set('queueTimeout', {
            enabled: newEnabled,
            minutes: queueTimeoutMinutes,
        });
        toast.success(newEnabled
            ? `排队超时已开启：超过 ${queueTimeoutMinutes} 分钟未匹配将自动重排`
            : '排队超时已关闭');
    };

    /**
     * 修改排队超时的分钟数
     * 如果当前已开启，修改后自动同步到后端
     */
    const handleQueueTimeoutChange = async (value: number) => {
        // 限制范围 1~60 分钟，取整
        const clamped = Math.max(1, Math.min(60, Math.floor(value) || 1));
        setQueueTimeoutMinutes(clamped);

        // 如果已开启，实时同步到后端
        if (queueTimeoutEnabled) {
            await window.settings.set('queueTimeout', {
                enabled: true,
                minutes: clamped,
            });
        }
    };

    /**
     * 把投降回合限制在游戏允许的范围内：最早 2-7，阶段 2~7，回合 1~7
     */
    const clampSurrenderRound = (stage: number, round: number) => {
        const clampedStage = Math.max(2, Math.min(7, Math.floor(stage) || 2));
        const clampedRound = Math.max(1, Math.min(7, Math.floor(round) || 1));
        // 第 2 阶段只有 2-7 可以投降
        return { stage: clampedStage, round: clampedStage === 2 ? 7 : clampedRound };
    };

    /** 切换定时投降开关 */
    const handleToggleAutoSurrender = async () => {
        const newEnabled = !autoSurrenderEnabled;
        const { stage, round } = clampSurrenderRound(autoSurrenderStage, autoSurrenderRound);
        setAutoSurrenderEnabled(newEnabled);
        setAutoSurrenderStage(stage);
        setAutoSurrenderRound(round);
        await window.settings.set('autoSurrender', { enabled: newEnabled, stage, round });
        toast.success(newEnabled ? `定时投降已开启：打到 ${stage}-${round} 自动投降` : '定时投降已关闭');
    };

    /** 修改投降的回合，开关开着时实时保存 */
    const handleAutoSurrenderChange = async (stageValue: number, roundValue: number) => {
        const { stage, round } = clampSurrenderRound(stageValue, roundValue);
        setAutoSurrenderStage(stage);
        setAutoSurrenderRound(round);
        if (autoSurrenderEnabled) {
            await window.settings.set('autoSurrender', { enabled: true, stage, round });
        }
    };

    // 检查更新
    const handleCheckUpdate = async () => {
        setIsCheckingUpdate(true);
        try {
            const result = await window.util.checkUpdate();
            
            if (result.error) {
                toast.error(`检查更新失败: ${result.error}`);
                return;
            }
            
            if (result.hasUpdate) {
                toast.success(`发现新版本 v${result.latestVersion}！请前往 GitHub 下载更新`);
                // 自动打开 release 页面
                window.open(result.releaseUrl, '_blank');
            } else {
                toast.success('当前已是最新版本！');
            }
        } catch (error: any) {
            toast.error(`检查更新失败: ${error.message || '未知错误'}`);
        } finally {
            setIsCheckingUpdate(false);
        }
    };

    return (
        <PageWrapper>
            {/* 使用提示 */}
            <TipsCard>
                <ul>
                    <li><strong>游戏语言必须设置为中文</strong>，否则无法正确识别棋子</li>
                </ul>
            </TipsCard>

            {/* 快捷键设置 */}
            <SettingsHeader>
                快捷键
            </SettingsHeader>
            <SettingsCard>
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>挂机开关</h3>
                            <p>随时开启/关闭自动挂机功能，按ESC取消绑定</p>
                        </SettingText>
                    </SettingInfo>
                    <HotkeyInput 
                        $isRecording={isRecordingHotkey}
                        onClick={handleHotkeyClick}
                        tabIndex={0}
                    >
                        {isRecordingHotkey ? '请按下快捷键' : (toggleHotkey || '未绑定')}
                    </HotkeyInput>
                </SettingItem>
                
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>本局结束后停止</h3>
                            <p>开启后，当前对局结束将自动停止挂机，按ESC取消绑定</p>
                        </SettingText>
                    </SettingInfo>
                    <HotkeyInput 
                        $isRecording={isRecordingStopAfterGameHotkey}
                        onClick={handleStopAfterGameHotkeyClick}
                        tabIndex={0}
                    >
                        {isRecordingStopAfterGameHotkey ? '请按下快捷键' : (stopAfterGameHotkey || '未绑定')}
                    </HotkeyInput>
                </SettingItem>
            </SettingsCard>

            {/* 对局设置（虚幻客户端不开 2999 端口（Live Client Data API），拿不到对局玩家信息，游戏浮窗暂时无法实现，先注释掉）
            <SettingsHeader>
                对局
            </SettingsHeader>
            <SettingsCard>
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>显示游戏浮窗</h3>
                            <p>对局中在游戏窗口旁显示浮窗，展示真人/人机玩家信息。</p>
                        </SettingText>
                    </SettingInfo>
                    <ToggleSwitch onClick={handleToggleOverlay}>
                        <ToggleSlider $isOn={showOverlay} />
                    </ToggleSwitch>
                </SettingItem>
            </SettingsCard>
            */}

            {/* 定时停止设置 */}
            <SettingsHeader>
                智能定时
            </SettingsHeader>
            <SettingsCard>
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>定时停止挂机</h3>
                            <p>到达指定时间后，自动在本局结束时停止挂机，方便控制挂机时长。</p>
                        </SettingText>
                    </SettingInfo>
                    <ScheduledStopRow>
                        <TimeInput
                            type="time"
                            value={scheduledStopTime}
                            onChange={(e) => setScheduledStopTime(e.target.value)}
                            disabled={!!scheduledStopIso}
                        />
                        <ToggleSwitch onClick={handleToggleScheduledStop}>
                            <ToggleSlider $isOn={!!scheduledStopIso} />
                        </ToggleSwitch>
                    </ScheduledStopRow>
                </SettingItem>
                
                {/* 排队随机间隔 */}
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>排队随机间隔</h3>
                            <p>每局进入大厅后，随机等待指定范围内的秒数再开始排队，模拟真人行为。</p>
                        </SettingText>
                    </SettingInfo>
                    <DelayRangeRow>
                        <NumberInput
                            type="number"
                            min={0}
                            max={9999}
                            value={queueDelayMin}
                            onChange={(e) => handleQueueDelayChange('min', Number(e.target.value))}
                            disabled={queueDelayEnabled}
                            placeholder="0"
                        />
                        <span>~</span>
                        <NumberInput
                            type="number"
                            min={0}
                            max={9999}
                            value={queueDelayMax}
                            onChange={(e) => handleQueueDelayChange('max', Number(e.target.value))}
                            disabled={queueDelayEnabled}
                            placeholder="30"
                        />
                        <span>秒</span>
                        <ToggleSwitch onClick={handleToggleQueueDelay}>
                            <ToggleSlider $isOn={queueDelayEnabled} />
                        </ToggleSwitch>
                    </DelayRangeRow>
                </SettingItem>

                {/* 排队超时自动重排 */}
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>排队超时自动重排</h3>
                            <p>排队超过指定分钟数未匹配成功时，自动退出房间并重新排队（发条鸟模式为固定10秒）。</p>
                        </SettingText>
                    </SettingInfo>
                    <DelayRangeRow>
                        <NumberInput
                            type="number"
                            min={1}
                            max={60}
                            value={queueTimeoutMinutes}
                            onChange={(e) => handleQueueTimeoutChange(Number(e.target.value))}
                            disabled={queueTimeoutEnabled}
                            placeholder="5"
                        />
                        <span>分钟</span>
                        <ToggleSwitch onClick={handleToggleQueueTimeout}>
                            <ToggleSlider $isOn={queueTimeoutEnabled} />
                        </ToggleSwitch>
                    </DelayRangeRow>
                </SettingItem>

                {/* 定时投降 */}
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>定时投降</h3>
                            <p>匹配 / 排位打到指定回合时自动投降并开始下一局，最早 2-7（发条鸟模式不生效）。</p>
                        </SettingText>
                    </SettingInfo>
                    <DelayRangeRow>
                        <NumberInput
                            type="number"
                            min={2}
                            max={7}
                            value={autoSurrenderStage}
                            onChange={(e) => handleAutoSurrenderChange(Number(e.target.value), autoSurrenderRound)}
                        />
                        <span>-</span>
                        <NumberInput
                            type="number"
                            min={1}
                            max={7}
                            value={autoSurrenderRound}
                            onChange={(e) => handleAutoSurrenderChange(autoSurrenderStage, Number(e.target.value))}
                            disabled={autoSurrenderStage === 2}
                        />
                        <span>回合</span>
                        <ToggleSwitch onClick={handleToggleAutoSurrender}>
                            <ToggleSlider $isOn={autoSurrenderEnabled} />
                        </ToggleSwitch>
                    </DelayRangeRow>
                </SettingItem>
            </SettingsCard>
        
            {/* 日志设置 */}
            <SettingsHeader>
                日志
            </SettingsHeader>
            <SettingsCard>
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>日志自动清理</h3>
                            <p>当日志数量超过阈值时，自动删除一半的旧日志以节省内存。</p>
                        </SettingText>
                    </SettingInfo>
                    <SelectWrapper 
                        value={logAutoCleanThreshold} 
                        onChange={handleLogThresholdChange}
                    >
                        <option value={0}>从不</option>
                        <option value={100}>100 条</option>
                        <option value={200}>200 条</option>
                        <option value={500}>500 条</option>
                        <option value={1000}>1000 条</option>
                    </SelectWrapper>
                </SettingItem>
            </SettingsCard>

            {/* 备份设置 */}
            <SettingsHeader>
                备份
            </SettingsHeader>
            <SettingsCard>
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>备份游戏设置</h3>
                            <p>将云顶之弈客户端的设置（画面、窗口、音量、键位等）备份到本地。</p>
                        </SettingText>
                    </SettingInfo>
                    <ActionButton onClick={handleBackup} disabled={isBackingUp || isRestoring}>
                        {isBackingUp ? '备份中...' : '立即备份'}
                    </ActionButton>
                </SettingItem>

                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>恢复游戏设置</h3>
                            <p>使用之前备份的设置覆盖当前设置。需要先关闭云顶之弈客户端，否则客户端退出时会把恢复的设置覆盖掉。</p>
                        </SettingText>
                    </SettingInfo>
                    <ActionButton onClick={handleRestore} disabled={isBackingUp || isRestoring}>
                        {isRestoring ? '恢复中...' : '恢复备份'}
                    </ActionButton>
                </SettingItem>
            </SettingsCard>

            {/* 开发者选项 */}
            <SettingsHeader>
                开发者选项
            </SettingsHeader>
            <SettingsCard>
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>显示调试页面</h3>
                            <p>在侧边栏显示调试页面入口，用于开发调试。</p>
                        </SettingText>
                    </SettingInfo>
                    <ToggleSwitch onClick={handleToggleDebugPage}>
                        <ToggleSlider $isOn={showDebugPage} />
                    </ToggleSwitch>
                </SettingItem>
            </SettingsCard>

            {/* 关于 */}
            <SettingsHeader>
                关于
            </SettingsHeader>
            <SettingsCard>
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>项目地址</h3>
                            <p>请你给我点个 Star⭐吧！</p>
                        </SettingText>
                    </SettingInfo>
                    <GitHubButton 
                        href="https://github.com/WJZ-P/TFT-Hextech-Helper" 
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                        </svg>
                        GitHub ⭐
                    </GitHubButton>
                </SettingItem>
                <SettingItem>
                    <SettingInfo>
                        <SettingText>
                            <h3>检查更新</h3>
                            <p>当前版本：v{currentVersion || '加载中...'}</p>
                        </SettingText>
                    </SettingInfo>
                    <ActionButton onClick={handleCheckUpdate} disabled={isCheckingUpdate}>
                        {isCheckingUpdate ? '检查中...' : '检查更新'}
                    </ActionButton>
                </SettingItem>
                
            </SettingsCard>

            {/* 作者署名 */}
            <AuthorBanner>
                本软件由神奇的 <a href="https://github.com/WJZ-P" target="_blank" rel="noopener noreferrer">WJZ_P</a> 倾力打造 ( •̀ ω •́ )✧ ✨
            </AuthorBanner>
        </PageWrapper>
    );
};

export default SettingsPage;

