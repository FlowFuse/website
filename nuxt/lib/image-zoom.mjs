// Content images marked `{data-zoomable}` open full size on click (ProseImg.vue).
//
// MDC hands the bare attribute to the component as `true`; `data-zoomable="false"` is an explicit opt-out.
export function isZoomable (attrs) {
    if (!attrs || !Object.hasOwn(attrs, 'data-zoomable')) return false
    const value = attrs['data-zoomable']
    return value !== false && value !== 'false' && value !== null && value !== undefined
}

// A zoomable image inside a link keeps behaving as the link.
export function shouldZoom (target) {
    return !(target && typeof target.closest === 'function' && target.closest('a'))
}
