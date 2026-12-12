<script lang="ts">
    // KHC Presenter: ProPresenter-style "Library" list (all songs and presentations), shown above Playlists.
    import { activeShow, shows } from "../../stores"

    let search = ""
    $: list = Object.entries($shows || {})
        .filter(([, s]: any) => s && !s.private && (s.name || "").toLowerCase().includes(search.trim().toLowerCase()))
        .map(([id, s]: any) => ({ id, name: s.name || "Untitled" }))
        .sort((a, b) => a.name.localeCompare(b.name))

    function open(id: string) {
        activeShow.set({ id, type: "show" })
    }
</script>

<div class="khc-library">
    <div class="head">Library</div>
    <input class="search" type="text" placeholder="Search library" bind:value={search} />
    <div class="items">
        {#each list as item (item.id)}
            <button class="item" class:active={$activeShow?.id === item.id} on:click={() => open(item.id)} title={item.name}>{item.name}</button>
        {:else}
            <p class="empty">{search ? "No match" : "No songs yet"}</p>
        {/each}
    </div>
</div>

<style>
    .khc-library {
        display: flex;
        flex-direction: column;
        min-height: 0;
        flex: 1;
        border-bottom: 2px solid var(--secondary);
    }
    .head {
        padding: 0.45em 0.8em;
        font-weight: 600;
        color: var(--secondary);
        background: var(--primary-darker);
    }
    .search {
        margin: 0.4em;
        padding: 0.35em 0.6em;
        border-radius: 5px;
        border: 1px solid var(--primary-lighter);
        background: var(--primary-darkest);
        color: var(--text);
    }
    .items {
        overflow-y: auto;
        flex: 1;
    }
    .item {
        display: block;
        width: 100%;
        text-align: left;
        padding: 0.35em 0.9em;
        background: transparent;
        border: 0;
        color: var(--text);
        cursor: pointer;
        font-size: 0.95em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .item:hover {
        background: var(--hover);
    }
    .item.active {
        background: var(--secondary-opacity);
        color: var(--text);
    }
    .empty {
        opacity: 0.6;
        padding: 0.5em 0.9em;
    }
</style>
