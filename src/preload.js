const { exec } = require('child_process')
const path = require('path')
const fs = require('fs')

// ytools
const ytools = window.utools || window.ztools
// ytools end

/**
 * 判断应用是否为 Finder（访达）
 * @param {string} appName - 应用名称
 * @returns {boolean} 是否为 Finder
 */
function isFinder(appName) {
    if (!appName) return false
    return appName === 'Finder.app' || appName === '访达.app'
}

// function getVSCodePath() {
//     if (process.platform === 'darwin') {
//         // macOS 上 VSCode 可能的安装路径
//         const paths = [
//             '/usr/local/bin/code',
//             '/Applications/Visual Studio Code.app/Contents/Resources/app/bin/code',
//             '/Applications/VSCode.app/Contents/Resources/app/bin/code',
//         ]
//         for (const path of paths) {
//             if (fs.existsSync(path)) {
//                 return path
//             }
//         }
//     }
//     return process.platform === 'win32' ? 'code.cmd' : 'code'
// }

function openInVSCode(filePaths) {
    if (!Array.isArray(filePaths) || filePaths.length === 0) {
        return
    }

    const validPaths = filePaths.filter(filePath => {
        try {
            return fs.existsSync(filePath)
        } catch (err) {
            return false
        }
    })

    if (validPaths.length === 0) {
        ytools.showNotification('没有找到有效的文件路径')
        return
    }

    // const command = getVSCodePath()
    const pathsArg = validPaths.map(p => `"${p}"`).join(' ')
    const cmd = `/usr/local/bin/code ${pathsArg}`
    console.log('cmd', cmd)
    
    exec(cmd, (error) => {
        if (error) {
            console.error('error', error)
            if (process.platform === 'darwin') {
                ytools.showNotification('打开 VSCode 失败。请先在 VSCode 中安装命令行工具：打开 VSCode，按 Command+Shift+P，输入 "Install code command"')
            } else {
                ytools.showNotification('打开 VSCode 失败，请确保 VSCode 已安装并添加到系统环境变量中')
            }
        }
        ytools.hideMainWindow()
        ytools.outPlugin()
        // ytools.showNotification('文件已在 VSCode 中打开')
    })
}


function openInCursor(filePaths) {
    if (!Array.isArray(filePaths) || filePaths.length === 0) {
        return
    }

    const validPaths = filePaths.filter(filePath => {
        try {
            return fs.existsSync(filePath)
        } catch (err) {
            return false
        }
    })

    if (validPaths.length === 0) {
        ytools.showNotification('没有找到有效的文件路径')
        return
    }

    const pathsArg = validPaths.map(p => `"${p}"`).join(' ')
    const cmd = `/usr/local/bin/cursor ${pathsArg}`
    console.log('cmd', cmd)
    
    exec(cmd, (error) => {
        if (error) {
            console.error('error', error)
            if (process.platform === 'darwin') {
                ytools.showNotification('打开 VSCode 失败。请先在 VSCode 中安装命令行工具：打开 VSCode，按 Command+Shift+P，输入 "Install code command"')
            } else {
                ytools.showNotification('打开 VSCode 失败，请确保 VSCode 已安装并添加到系统环境变量中')
            }
        }
        ytools.hideMainWindow()
        ytools.outPlugin()
        // ytools.showNotification('文件已在 VSCode 中打开')
    })
}

function _openInCursor(filePath) {
    const cmd = `/usr/local/bin/cursor ${filePath}`
    console.log('cmd', cmd)
    
    exec(cmd, (error) => {
        if (error) {
            console.error('error', error)
        }
        ytools.hideMainWindow()
        ytools.outPlugin()
    })
}

function _openInVSCode(filePath) {
    const cmd = `/usr/local/bin/code ${filePath}`
    console.log('cmd', cmd)
    exec(cmd, (error) => {
        if (error) {
            console.error('error', error)
        }
        ytools.hideMainWindow()
        ytools.outPlugin()
    })
}

function openInTrae(filePaths) {
    if (!Array.isArray(filePaths) || filePaths.length === 0) {
        return
    }

    const validPaths = filePaths.filter(filePath => {
        try {
            return fs.existsSync(filePath)
        } catch (err) {
            return false
        }
    })

    if (validPaths.length === 0) {
        ytools.showNotification('没有找到有效的文件路径')
        return
    }

    const pathsArg = validPaths.map(p => `"${p}"`).join(' ')
    const cmd = `/usr/local/bin/trae ${pathsArg}`
    console.log('cmd', cmd)
    
    exec(cmd, (error) => {
        if (error) {
            console.error('error', error)
            if (process.platform === 'darwin') {
                ytools.showNotification('打开 TRAE 失败。请确保 TRAE 已安装并添加到系统环境变量中')
            } else {
                ytools.showNotification('打开 TRAE 失败，请确保 TRAE 已安装并添加到系统环境变量中')
            }
        }
        ytools.hideMainWindow()
        ytools.outPlugin()
    })
}

function _openInTrae(filePath) {
    const cmd = `/usr/local/bin/trae ${filePath}`
    console.log('cmd', cmd)
    exec(cmd, (error) => {
        if (error) {
            console.error('error', error)
        }
        ytools.hideMainWindow()
        ytools.outPlugin()
    })
}

function openInAntigravity(filePaths) {
    if (!Array.isArray(filePaths) || filePaths.length === 0) {
        return
    }

    const validPaths = filePaths.filter(filePath => {
        try {
            return fs.existsSync(filePath)
        } catch (err) {
            return false
        }
    })

    if (validPaths.length === 0) {
        ytools.showNotification('没有找到有效的文件路径')
        return
    }

    const pathsArg = validPaths.map(p => `"${p}"`).join(' ')
    const cmd = `open -a "/Applications/Antigravity.app" ${pathsArg}`
    console.log('cmd', cmd)
    
    exec(cmd, (error) => {
        if (error) {
            console.error('error', error)
            if (process.platform === 'darwin') {
                ytools.showNotification('打开 Antigravity 失败。请确保 Antigravity 已安装并添加到系统环境变量中')
            } else {
                ytools.showNotification('打开 Antigravity 失败，请确保 Antigravity 已安装并添加到系统环境变量中')
            }
        }
        ytools.hideMainWindow()
        ytools.outPlugin()
    })
}

function _openInAntigravity(filePath) {
    const cmd = `open -a "/Applications/Antigravity.app" "${filePath}"`
    console.log('cmd', cmd)
    exec(cmd, (error) => {
        if (error) {
            console.error('error', error)
        }
        ytools.hideMainWindow()
        ytools.outPlugin()
    })
}

function getFinderPath(callback) {
    if (process.platform !== 'darwin') {
        ytools.showNotification('此功能仅支持 macOS')
        return callback(null)
    }

    const script = 'tell application "Finder" to if (count of windows) > 0 then get POSIX path of (target of front window as text)'
    
    exec(`osascript -e '${script}'`, (error, stdout, stderr) => {
        if (error) {
            console.error('获取 Finder 路径出错:', error)
            return callback(null)
        }
        
        const path = stdout.trim()
        if (!path) {
            return callback(null)
        }
        
        callback(path)
    })
}

ytools.onPluginEnter((action) => {
    const { code, type, payload, optional } = action
    console.log('enter', code, type, payload)
    
    switch (code) {
        case 'vscode-open':
            if (type === 'files') {
                const filePaths = payload.map(file => file.path)
                openInVSCode(filePaths)
            } else {
                const clipboardText = ytools.copyText()
                if (clipboardText) {
                    openInVSCode([clipboardText])
                }
            }
            break
            
        case 'cursor-open':
            if (type === 'files') {
                const filePaths = payload.map(file => file.path)
                openInCursor(filePaths)
            } else {
                const clipboardText = ytools.copyText()
                if (clipboardText) {
                    openInCursor([clipboardText])
                }
            }
            break
            
        case 'cursor-open-window':
            console.log('payload', JSON.stringify(payload))
            if (payload && isFinder(payload.app)) {
                getFinderPath((path) => {
                    console.log('path', path)
                    if (path) {
                        _openInCursor(path)
                    } else {
                        ytools.showNotification('无法获取 Finder 当前路径')
                    }
                })
            } else if (process.platform === 'win32' && payload && payload.app === 'explorer.exe') {
                ytools.showNotification('Windows 下获取资源管理器路径功能暂未实现')
            } else {
                ytools.showNotification('不支持的应用程序')
            }
            break
            
        case 'vscode-open-window':
            console.log('payload/v2', JSON.stringify(payload))
            console.log('payload/v2', payload.app, isFinder(payload.app))
            if (payload && isFinder(payload.app)) {
                getFinderPath((path) => {
                    console.log('path', path)
                    if (path) {
                        _openInVSCode(path)
                    } else {
                        ytools.showNotification('无法获取 Finder 当前路径')
                    }
                })
            } else if (process.platform === 'win32' && payload && payload.app === 'explorer.exe') {
                ytools.showNotification('Windows 下获取资源管理器路径功能暂未实现')
            } else {
                ytools.showNotification('不支持的应用程序')
            }
            break
            
        case 'trae-open':
            if (type === 'files') {
                const filePaths = payload.map(file => file.path)
                openInTrae(filePaths)
            } else {
                const clipboardText = ytools.copyText()
                if (clipboardText) {
                    openInTrae([clipboardText])
                }
            }
            break
            
        case 'trae-open-window':
            console.log('payload', JSON.stringify(payload))
            if (payload && isFinder(payload.app)) {
                getFinderPath((path) => {
                    console.log('path', path)
                    if (path) {
                        _openInTrae(path)
                    } else {
                        ytools.showNotification('无法获取 Finder 当前路径')
                    }
                })
            } else if (process.platform === 'win32' && payload && payload.app === 'explorer.exe') {
                ytools.showNotification('Windows 下获取资源管理器路径功能暂未实现')
            } else {
                ytools.showNotification('不支持的应用程序')
            }
            break
            
        case 'antigravity-open':
            if (type === 'files') {
                const filePaths = payload.map(file => file.path)
                openInAntigravity(filePaths)
            } else {
                const clipboardText = ytools.copyText()
                if (clipboardText) {
                    openInAntigravity([clipboardText])
                }
            }
            break
            
        case 'antigravity-open-window':
            console.log('payload', JSON.stringify(payload))
            if (payload && isFinder(payload.app)) {
                getFinderPath((path) => {
                    console.log('path', path)
                    if (path) {
                        _openInAntigravity(path)
                    } else {
                        ytools.showNotification('无法获取 Finder 当前路径')
                    }
                })
            } else if (process.platform === 'win32' && payload && payload.app === 'explorer.exe') {
                ytools.showNotification('Windows 下获取资源管理器路径功能暂未实现')
            } else {
                ytools.showNotification('不支持的应用程序')
            }
            break
            
        default:
            console.warn('Unknown code:', code)
            break
    }
})
